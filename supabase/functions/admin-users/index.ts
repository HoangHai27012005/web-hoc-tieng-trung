import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const ALLOWED_ORIGINS = new Set([
  "https://web-hoc-tieng-trung-three.vercel.app",
  "https://web-hoc-tieng-trung-hoang-thanh-hai.vercel.app",
  "https://web-hoc-tieng-trung-git-main-hoang-thanh-hai.vercel.app",
]);

const PREVIEW_ORIGIN_PATTERN =
  /^https:\/\/web-hoc-tieng-trung-[a-z0-9-]+-hoang-thanh-hai\.vercel\.app$/;
const LOCAL_ORIGIN_PATTERN = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;

const TAG_NAME_PATTERN = /^[a-z0-9_]{3,24}$/;
const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function isOriginAllowed(origin: string | null): boolean {
  if (!origin) {
    return false;
  }
  return (
    ALLOWED_ORIGINS.has(origin) ||
    PREVIEW_ORIGIN_PATTERN.test(origin) ||
    LOCAL_ORIGIN_PATTERN.test(origin)
  );
}

function buildCorsHeaders(req: Request): Record<string, string> {
  const origin = req.headers.get("origin");
  const headers: Record<string, string> = {
    "Access-Control-Allow-Headers":
      "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    Vary: "Origin",
  };
  if (origin && isOriginAllowed(origin)) {
    headers["Access-Control-Allow-Origin"] = origin;
  }
  return headers;
}

function jsonResponse(
  req: Request,
  status: number,
  body: Record<string, unknown>,
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...buildCorsHeaders(req),
      "Content-Type": "application/json",
    },
  });
}

function normalizeTagName(raw: string): string {
  return raw.trim().replace(/^#+/, "").toLowerCase().replace(/\s+/g, "");
}

function generateFriendCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(4);
  crypto.getRandomValues(bytes);
  let suffix = "";
  for (let i = 0; i < bytes.length; i += 1) {
    suffix += chars[bytes[i] % chars.length];
  }
  return `#HZ-${suffix}`;
}

function isUserCurrentlyBanned(bannedUntil: string | null | undefined): boolean {
  if (!bannedUntil) {
    return false;
  }
  const timestamp = Date.parse(bannedUntil);
  return Number.isFinite(timestamp) && timestamp > Date.now();
}

interface ProfileRow {
  id: string;
  display_name: string;
  friend_code: string;
  tag_name: string | null;
  streak_days: number | null;
  longest_streak: number | null;
  last_check_in_date: string | null;
  mastered_count: number | null;
  roleplay_count: number | null;
  updated_at: string | null;
}

interface AdminRow {
  user_id: string;
  created_at: string;
}

interface BackupRow {
  user_id: string;
  updated_at: string;
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin");
  if (origin && !isOriginAllowed(origin)) {
    return jsonResponse(req, 403, {
      error: "Nguồn truy cập không được phép.",
    });
  }

  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: buildCorsHeaders(req) });
  }

  if (req.method !== "POST") {
    return jsonResponse(req, 405, {
      error: "Chỉ hỗ trợ phương thức POST.",
    });
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!supabaseUrl || !serviceRoleKey) {
    return jsonResponse(req, 500, {
      error: "Máy chủ chưa được cấu hình khóa quản trị.",
    });
  }

  const authHeader = req.headers.get("authorization") ?? "";
  if (!authHeader.startsWith("Bearer ")) {
    return jsonResponse(req, 401, {
      error: "Bạn cần đăng nhập bằng tài khoản Admin.",
    });
  }
  const token = authHeader.slice(7).trim();
  if (!token) {
    return jsonResponse(req, 401, {
      error: "Phiên đăng nhập không hợp lệ.",
    });
  }

  const adminClient = createClient(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const { data: callerData, error: callerError } =
    await adminClient.auth.getUser(token);
  if (callerError || !callerData.user) {
    return jsonResponse(req, 401, {
      error: "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.",
    });
  }

  const caller = callerData.user;
  if (
    isUserCurrentlyBanned(
      (caller as { banned_until?: string | null }).banned_until,
    )
  ) {
    return jsonResponse(req, 403, {
      error: "Tài khoản quản trị này đang bị khóa.",
    });
  }
  const { data: callerAdminRow, error: adminCheckError } = await adminClient
    .from("admin_users")
    .select("user_id")
    .eq("user_id", caller.id)
    .maybeSingle();

  if (adminCheckError) {
    return jsonResponse(req, 500, {
      error: "Không thể xác minh quyền quản trị viên.",
    });
  }

  if (!callerAdminRow) {
    return jsonResponse(req, 403, {
      error: "Bạn không có quyền quản trị viên.",
    });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return jsonResponse(req, 400, {
      error: "Dữ liệu gửi lên không đúng định dạng JSON.",
    });
  }

  const action = typeof body.action === "string" ? body.action : "";

  if (action === "list") {
    const authUsers = [];
    const maxPages = 25;
    const perPage = 200;
    let truncated = false;
    for (let page = 1; page <= maxPages; page += 1) {
      const { data: pageData, error: listError } =
        await adminClient.auth.admin.listUsers({ page, perPage });
      if (listError) {
        return jsonResponse(req, 500, {
          error: "Không thể tải danh sách tài khoản.",
        });
      }
      const batch = pageData.users ?? [];
      authUsers.push(...batch);
      if (batch.length < perPage) {
        break;
      }
      if (page === maxPages) {
        truncated = true;
      }
    }

    const profileRows: ProfileRow[] = [];
    const adminRows: AdminRow[] = [];
    const backupRows: BackupRow[] = [];
    const userIds = authUsers.map((u) => u.id);
    const idChunkSize = 200;

    for (let i = 0; i < userIds.length; i += idChunkSize) {
      const chunk = userIds.slice(i, i + idChunkSize);
      const [profilesRes, adminsRes, backupsRes] = await Promise.all([
        adminClient
          .from("profiles")
          .select(
            "id, display_name, friend_code, tag_name, streak_days, longest_streak, last_check_in_date, mastered_count, roleplay_count, updated_at",
          )
          .in("id", chunk),
        adminClient
          .from("admin_users")
          .select("user_id, created_at")
          .in("user_id", chunk),
        adminClient
          .from("user_cloud_backups")
          .select("user_id, updated_at")
          .in("user_id", chunk),
      ]);

      if (profilesRes.error || adminsRes.error || backupsRes.error) {
        return jsonResponse(req, 500, {
          error: "Không thể tổng hợp dữ liệu hồ sơ người dùng.",
        });
      }

      profileRows.push(...((profilesRes.data ?? []) as ProfileRow[]));
      adminRows.push(...((adminsRes.data ?? []) as AdminRow[]));
      backupRows.push(...((backupsRes.data ?? []) as BackupRow[]));
    }

    const profileMap = new Map<string, ProfileRow>(
      profileRows.map((row) => [row.id, row]),
    );
    const adminSet = new Set<string>(
      adminRows.map((row) => row.user_id),
    );
    const backupMap = new Map<string, string>(
      backupRows.map((row) => [row.user_id, row.updated_at]),
    );

    const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    let adminCount = 0;
    let bannedCount = 0;
    let activeLast7DaysCount = 0;

    const users = authUsers
      .map((user) => {
        const profile = profileMap.get(user.id);
        const meta = (user.user_metadata ?? {}) as {
          display_name?: unknown;
          tag_name?: unknown;
        };
        const fallbackName = (user.email ?? "Học viên").split("@")[0];
        const metaName =
          typeof meta.display_name === "string" && meta.display_name.trim()
            ? meta.display_name.trim()
            : null;
        const rawMetaTag =
          typeof meta.tag_name === "string" && meta.tag_name.trim()
            ? normalizeTagName(meta.tag_name)
            : null;
        const metaTag =
          rawMetaTag && TAG_NAME_PATTERN.test(rawMetaTag) ? rawMetaTag : null;

        const isAdmin = adminSet.has(user.id);
        const isBanned = isUserCurrentlyBanned(
          (user as { banned_until?: string | null }).banned_until,
        );
        const lastSignInAt = user.last_sign_in_at ?? null;
        if (isAdmin) {
          adminCount += 1;
        }
        if (isBanned) {
          bannedCount += 1;
        }
        if (lastSignInAt && Date.parse(lastSignInAt) >= sevenDaysAgo) {
          activeLast7DaysCount += 1;
        }

        return {
          id: user.id,
          email: user.email ?? "",
          displayName: profile?.display_name || metaName || fallbackName,
          tagName: profile?.tag_name || metaTag || null,
          friendCode: profile?.friend_code || null,
          isAdmin,
          isBanned,
          bannedUntil:
            (user as { banned_until?: string | null }).banned_until ?? null,
          emailConfirmed: Boolean(user.email_confirmed_at),
          createdAt: user.created_at,
          lastSignInAt,
          lastSyncAt: backupMap.get(user.id) ?? null,
          streakDays: profile?.streak_days ?? 0,
          longestStreak: profile?.longest_streak ?? 0,
          masteredCount: profile?.mastered_count ?? 0,
          roleplayCount: profile?.roleplay_count ?? 0,
        };
      })
      .sort((a, b) => {
        if (a.isAdmin !== b.isAdmin) {
          return a.isAdmin ? -1 : 1;
        }
        return Date.parse(b.createdAt) - Date.parse(a.createdAt);
      });

    return jsonResponse(req, 200, {
      users,
      stats: {
        totalUsers: users.length,
        adminCount,
        bannedCount,
        activeLast7DaysCount,
      },
      truncated,
    });
  }

  const targetUserId = typeof body.userId === "string" ? body.userId.trim() : "";
  if (!UUID_PATTERN.test(targetUserId)) {
    return jsonResponse(req, 400, {
      error: "Mã tài khoản không hợp lệ.",
    });
  }

  if (action === "set_ban") {
    const banned = Boolean(body.banned);
    if (targetUserId === caller.id && banned) {
      return jsonResponse(req, 400, {
        error: "Không thể tự khóa tài khoản Admin đang đăng nhập.",
      });
    }

    const { data: targetAdminRow, error: targetAdminError } = await adminClient
      .from("admin_users")
      .select("user_id")
      .eq("user_id", targetUserId)
      .maybeSingle();

    if (targetAdminError) {
      return jsonResponse(req, 500, {
        error: "Không thể kiểm tra quyền quản trị của tài khoản này.",
      });
    }

    if (banned && targetAdminRow) {
      return jsonResponse(req, 400, {
        error: "Hãy gỡ quyền Admin của tài khoản này trước khi khóa.",
      });
    }

    const { error: updateError } = await adminClient.auth.admin.updateUserById(
      targetUserId,
      {
        ban_duration: banned ? "876000h" : "none",
      },
    );

    if (updateError) {
      return jsonResponse(req, 400, {
        error: "Không thể cập nhật trạng thái khóa tài khoản.",
      });
    }

    if (banned) {
      try {
        await adminClient.auth.admin.signOut(targetUserId, "global");
      } catch {
        void 0;
      }
    }

    return jsonResponse(req, 200, { ok: true, banned });
  }

  if (action === "update_profile") {
    const displayName =
      typeof body.displayName === "string" ? body.displayName.trim() : "";
    const normalizedTag =
      typeof body.tagName === "string" ? normalizeTagName(body.tagName) : "";

    if (!displayName || displayName.length > 40) {
      return jsonResponse(req, 400, {
        error: "Tên hiển thị phải từ 1 đến 40 ký tự.",
      });
    }

    if (!TAG_NAME_PATTERN.test(normalizedTag)) {
      return jsonResponse(req, 400, {
        error: "Tag name chỉ gồm 3–24 ký tự chữ thường a-z, số 0-9 hoặc dấu gạch dưới _.",
      });
    }

    const { data: targetUserRes, error: targetUserError } =
      await adminClient.auth.admin.getUserById(targetUserId);
    if (targetUserError) {
      return jsonResponse(req, 500, {
        error: "Không thể tải thông tin tài khoản người dùng.",
      });
    }
    if (!targetUserRes.user) {
      return jsonResponse(req, 404, {
        error: "Không tìm thấy tài khoản.",
      });
    }

    const { data: existingTag, error: existingTagError } = await adminClient
      .from("profiles")
      .select("id")
      .eq("tag_name", normalizedTag)
      .neq("id", targetUserId)
      .maybeSingle();

    if (existingTagError) {
      return jsonResponse(req, 500, {
        error: "Không thể kiểm tra trùng lặp tag name.",
      });
    }

    if (existingTag) {
      return jsonResponse(req, 409, {
        error: `Tag #${normalizedTag} đã được tài khoản khác sử dụng.`,
      });
    }

    const { data: existingProfile, error: existingProfileError } =
      await adminClient
        .from("profiles")
        .select("id, friend_code, display_name, tag_name, updated_at")
        .eq("id", targetUserId)
        .maybeSingle();

    if (existingProfileError) {
      return jsonResponse(req, 500, {
        error: "Không thể tải hồ sơ người dùng.",
      });
    }

    const previousProfile = existingProfile as {
      id: string;
      friend_code: string | null;
      display_name: string;
      tag_name: string | null;
      updated_at: string | null;
    } | null;
    const nowIso = new Date().toISOString();
    let resultFriendCode: string | null = previousProfile?.friend_code ?? null;
    let insertedNewProfile = false;

    if (existingProfile) {
      const { error: profileError } = await adminClient
        .from("profiles")
        .update({
          display_name: displayName,
          tag_name: normalizedTag,
          updated_at: nowIso,
        })
        .eq("id", targetUserId);
      if (profileError) {
        if ((profileError as { code?: string }).code === "23505") {
          return jsonResponse(req, 409, {
            error: `Tag #${normalizedTag} đã được tài khoản khác sử dụng.`,
          });
        }
        return jsonResponse(req, 500, {
          error: "Không thể cập nhật hồ sơ người dùng.",
        });
      }
    } else {
      let inserted = false;
      for (let attempt = 0; attempt < 5; attempt += 1) {
        const friendCode = generateFriendCode();
        const { error: insertError } = await adminClient
          .from("profiles")
          .insert({
            id: targetUserId,
            display_name: displayName,
            friend_code: friendCode,
            tag_name: normalizedTag,
            updated_at: nowIso,
          });
        if (!insertError) {
          inserted = true;
          insertedNewProfile = true;
          resultFriendCode = friendCode;
          break;
        }
        const errorCode = (insertError as { code?: string }).code;
        const conflictText =
          `${insertError.message ?? ""} ${(insertError as { details?: string }).details ?? ""}`.toLowerCase();
        if (errorCode === "23505") {
          if (conflictText.includes("tag_name")) {
            return jsonResponse(req, 409, {
              error: `Tag #${normalizedTag} đã được tài khoản khác sử dụng.`,
            });
          }
          if (conflictText.includes("friend_code")) {
            continue;
          }
          return jsonResponse(req, 409, {
            error: "Hồ sơ tài khoản vừa được tạo đồng thời. Vui lòng thử lại.",
          });
        }
        return jsonResponse(req, 500, {
          error: "Không thể tạo hồ sơ cho tài khoản.",
        });
      }
      if (!inserted) {
        return jsonResponse(req, 500, {
          error: "Không thể tạo mã kết bạn duy nhất.",
        });
      }
    }

    const existingMeta = (targetUserRes.user.user_metadata ?? {}) as Record<
      string,
      unknown
    >;

    const { error: metaError } = await adminClient.auth.admin.updateUserById(
      targetUserId,
      {
        user_metadata: {
          ...existingMeta,
          display_name: displayName,
          tag_name: normalizedTag,
        },
      },
    );

    if (metaError) {
      let rollbackFailed = false;
      if (previousProfile) {
        const { error: rollbackError } = await adminClient
          .from("profiles")
          .update({
            display_name: previousProfile.display_name,
            tag_name: previousProfile.tag_name,
            updated_at: previousProfile.updated_at,
          })
          .eq("id", targetUserId);
        rollbackFailed = Boolean(rollbackError);
      } else if (insertedNewProfile) {
        const { error: rollbackError } = await adminClient
          .from("profiles")
          .delete()
          .eq("id", targetUserId);
        rollbackFailed = Boolean(rollbackError);
      }
      return jsonResponse(req, 500, {
        error: rollbackFailed
          ? "Không thể đồng bộ thông tin tài khoản và chưa hoàn tác được hồ sơ."
          : "Không thể đồng bộ thông tin tài khoản.",
      });
    }

    return jsonResponse(req, 200, {
      ok: true,
      displayName,
      tagName: normalizedTag,
      friendCode: resultFriendCode,
    });
  }

  if (action === "set_admin") {
    const nextIsAdmin = Boolean(body.isAdmin);
    if (targetUserId === caller.id && !nextIsAdmin) {
      return jsonResponse(req, 400, {
        error: "Không thể tự gỡ quyền Admin của chính bạn.",
      });
    }

    if (nextIsAdmin) {
      const { data: targetUserRes, error: fetchError } =
        await adminClient.auth.admin.getUserById(targetUserId);
      if (fetchError || !targetUserRes.user) {
        return jsonResponse(req, 404, {
          error: "Không tìm thấy tài khoản.",
        });
      }
      if (
        isUserCurrentlyBanned(
          (targetUserRes.user as { banned_until?: string | null }).banned_until,
        )
      ) {
        return jsonResponse(req, 400, {
          error: "Hãy mở khóa tài khoản trước khi cấp quyền Admin.",
        });
      }

      const { error: upsertError } = await adminClient
        .from("admin_users")
        .upsert({ user_id: targetUserId }, { onConflict: "user_id" });
      if (upsertError) {
        return jsonResponse(req, 500, {
          error: "Không thể cấp quyền Admin.",
        });
      }
    } else {
      const { error: deleteError } = await adminClient
        .from("admin_users")
        .delete()
        .eq("user_id", targetUserId);
      if (deleteError) {
        return jsonResponse(req, 500, {
          error: "Không thể gỡ quyền Admin.",
        });
      }
    }

    return jsonResponse(req, 200, { ok: true, isAdmin: nextIsAdmin });
  }

  if (action === "delete_user") {
    if (targetUserId === caller.id) {
      return jsonResponse(req, 400, {
        error: "Không thể tự xóa tài khoản Admin đang đăng nhập.",
      });
    }

    const { data: targetAdminRow, error: targetAdminError } = await adminClient
      .from("admin_users")
      .select("user_id")
      .eq("user_id", targetUserId)
      .maybeSingle();

    if (targetAdminError) {
      return jsonResponse(req, 500, {
        error: "Không thể kiểm tra quyền quản trị của tài khoản này.",
      });
    }

    if (targetAdminRow) {
      return jsonResponse(req, 400, {
        error: "Hãy gỡ quyền Admin của tài khoản này trước khi xóa.",
      });
    }

    const { error: deleteError } =
      await adminClient.auth.admin.deleteUser(targetUserId);
    if (deleteError) {
      return jsonResponse(req, 400, {
        error: "Không thể xóa tài khoản.",
      });
    }

    return jsonResponse(req, 200, { ok: true });
  }

  return jsonResponse(req, 400, {
    error: "Hành động không được hỗ trợ.",
  });
});
