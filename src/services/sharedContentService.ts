import type { SupabaseClient } from '@supabase/supabase-js';
import type {
  DialogueScenario,
  MockExam,
  RoleplayScenario,
  SharedContentBundle,
  SharedContentType,
  SrsState,
  VocabWord,
} from '../types';
import { createInitialSrsState } from './srsService';
import { deduplicateById, deduplicateVocabularies, getHskLevelRank } from './storageService';

export interface SharedContentMeta {
  count: number;
  latestUpdatedAt: string | null;
}

export async function fetchSharedContentMeta(
  client: SupabaseClient
): Promise<SharedContentMeta> {
  const { data, error, count } = await client
    .from('shared_content')
    .select('updated_at', { count: 'exact' })
    .order('updated_at', { ascending: false })
    .limit(1);
  if (error) {
    throw new Error(error.message);
  }
  const latestRow = (data ?? [])[0] as { updated_at?: string } | undefined;
  return {
    count: typeof count === 'number' ? count : 0,
    latestUpdatedAt: latestRow?.updated_at ?? null,
  };
}

interface SharedContentRow {
  id: string;
  content_type: SharedContentType;
  payload: Record<string, unknown>;
  updated_at: string;
}

export async function checkIsAdmin(
  client: SupabaseClient,
  userId: string
): Promise<boolean> {
  const { data, error } = await client
    .from('admin_users')
    .select('user_id')
    .eq('user_id', userId)
    .maybeSingle();
  if (error) {
    throw new Error(error.message);
  }
  return Boolean(data);
}

function isValidVocabPayload(payload: Record<string, unknown>): payload is Record<string, unknown> & {
  hanzi: string;
  meaning: string;
} {
  return (
    typeof payload.hanzi === 'string' &&
    payload.hanzi.trim().length > 0 &&
    typeof payload.meaning === 'string'
  );
}

function isValidDialoguePayload(payload: Record<string, unknown>): boolean {
  return typeof payload.title === 'string' && Array.isArray(payload.lines);
}

function isValidRoleplayPayload(payload: Record<string, unknown>): boolean {
  return typeof payload.title === 'string' && Array.isArray(payload.turns);
}

function isValidExamPayload(payload: Record<string, unknown>): boolean {
  return typeof payload.title === 'string' && Array.isArray(payload.questions);
}

export async function fetchSharedContent(
  client: SupabaseClient
): Promise<SharedContentBundle> {
  const PAGE_SIZE = 500;
  const MAX_PAGES = 50;
  const rowMap = new Map<string, SharedContentRow>();
  let lastId: string | null = null;
  let reachedEnd = false;

  for (let page = 0; page < MAX_PAGES; page += 1) {
    const query =
      page === 0
        ? client
            .from('shared_content')
            .select('id, content_type, payload, updated_at')
            .order('id', { ascending: true })
            .limit(PAGE_SIZE)
        : client
            .from('shared_content')
            .select('id, content_type, payload, updated_at')
            .order('id', { ascending: true })
            .gt('id', lastId!)
            .limit(PAGE_SIZE);

    const { data, error } = await query;
    if (error) {
      throw new Error(error.message);
    }

    const batch = (data ?? []) as SharedContentRow[];
    if (batch.length === 0) {
      reachedEnd = true;
      break;
    }

    for (const row of batch) {
      if (row && row.id) {
        rowMap.set(row.id, row);
      }
    }

    const nextLastId = batch[batch.length - 1]?.id ?? null;
    if (!nextLastId || nextLastId === lastId) {
      reachedEnd = true;
      break;
    }
    lastId = nextLastId;

    if (batch.length < PAGE_SIZE) {
      reachedEnd = true;
      break;
    }
  }

  if (!reachedEnd) {
    throw new Error('Dữ liệu kho nội dung quá lớn hoặc tải chưa hoàn tất.');
  }

  const isComplete = reachedEnd;

  const rows = Array.from(rowMap.values()).sort((a, b) => {
    if (a.updated_at !== b.updated_at) {
      return a.updated_at < b.updated_at ? 1 : -1;
    }
    return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
  });

  const vocabularies: VocabWord[] = [];
  const dialogues: DialogueScenario[] = [];
  const roleplays: RoleplayScenario[] = [];
  const exams: MockExam[] = [];
  const publishedIds: string[] = [];
  let latestUpdatedAt: string | null = null;

  for (const row of rows) {
    if (!row || !row.id || !row.payload || typeof row.payload !== 'object') {
      continue;
    }
    publishedIds.push(row.id);
    if (!latestUpdatedAt || row.updated_at > latestUpdatedAt) {
      latestUpdatedAt = row.updated_at;
    }

    if (row.content_type === 'vocab' && isValidVocabPayload(row.payload)) {
      const parsed = row.payload as unknown as VocabWord;
      vocabularies.push({
        ...parsed,
        id: row.id,
        adminContentId: row.id,
        isAdminPublished: true,
        srs: createInitialSrsState(),
      });
    } else if (row.content_type === 'dialogue' && isValidDialoguePayload(row.payload)) {
      const parsed = row.payload as unknown as DialogueScenario;
      dialogues.push({
        ...parsed,
        id: row.id,
        isAdminPublished: true,
      });
    } else if (row.content_type === 'roleplay' && isValidRoleplayPayload(row.payload)) {
      const parsed = row.payload as unknown as RoleplayScenario;
      roleplays.push({
        ...parsed,
        id: row.id,
        isAdminPublished: true,
      });
    } else if (row.content_type === 'exam' && isValidExamPayload(row.payload)) {
      const parsed = row.payload as unknown as MockExam;
      exams.push({
        ...parsed,
        id: row.id,
        isAdminPublished: true,
      });
    }
  }

  return {
    vocabularies,
    dialogues,
    roleplays,
    exams,
    publishedIds,
    latestUpdatedAt,
    isComplete,
  };
}

function sanitizePayload(
  contentType: SharedContentType,
  id: string,
  payload: VocabWord | DialogueScenario | RoleplayScenario | MockExam
): Record<string, unknown> {
  if (contentType === 'vocab') {
    const word = payload as VocabWord;
    return {
      ...word,
      id,
      adminContentId: id,
      isAdminPublished: true,
      srs: createInitialSrsState(),
    } as unknown as Record<string, unknown>;
  }
  return {
    ...payload,
    id,
    isAdminPublished: true,
  } as unknown as Record<string, unknown>;
}

export async function publishSharedContentItem(
  client: SupabaseClient,
  userId: string,
  contentType: SharedContentType,
  id: string,
  payload: VocabWord | DialogueScenario | RoleplayScenario | MockExam
): Promise<string> {
  const updatedAt = new Date().toISOString();
  const cleanPayload = sanitizePayload(contentType, id, payload);
  const { error } = await client.from('shared_content').upsert(
    {
      id,
      content_type: contentType,
      payload: cleanPayload,
      updated_by: userId,
      updated_at: updatedAt,
    },
    { onConflict: 'id' }
  );

  if (error) {
    throw new Error(error.message);
  }

  return updatedAt;
}

export async function publishSharedContentBatch(
  client: SupabaseClient,
  userId: string,
  items: Array<{
    contentType: SharedContentType;
    id: string;
    payload: VocabWord | DialogueScenario | RoleplayScenario | MockExam;
  }>
): Promise<string> {
  const updatedAt = new Date().toISOString();
  if (items.length === 0) {
    return updatedAt;
  }

  const rows = items.map((item) => ({
    id: item.id,
    content_type: item.contentType,
    payload: sanitizePayload(item.contentType, item.id, item.payload),
    updated_by: userId,
    updated_at: updatedAt,
  }));

  const chunkSize = 50;
  for (let i = 0; i < rows.length; i += chunkSize) {
    const chunk = rows.slice(i, i + chunkSize);
    const { error } = await client
      .from('shared_content')
      .upsert(chunk, { onConflict: 'id' });
    if (error) {
      throw new Error(error.message);
    }
  }

  return updatedAt;
}

export async function unpublishSharedContentItem(
  client: SupabaseClient,
  id: string
): Promise<void> {
  const { error } = await client.from('shared_content').delete().eq('id', id);
  if (error) {
    throw new Error(error.message);
  }
}

function pickMoreProgressedSrs(a: SrsState, b: SrsState): SrsState {
  const aReviewed = a.lastReviewedAt ? Date.parse(a.lastReviewedAt) : 0;
  const bReviewed = b.lastReviewedAt ? Date.parse(b.lastReviewedAt) : 0;
  if (bReviewed !== aReviewed) {
    return bReviewed > aReviewed ? b : a;
  }
  if (b.repetitions !== a.repetitions) {
    return b.repetitions > a.repetitions ? b : a;
  }
  return b.intervalDays >= a.intervalDays ? b : a;
}

export function mergeSharedVocabularies(
  local: VocabWord[],
  remote: VocabWord[],
  seedVocabById: Map<string, VocabWord>,
  allowPruneMissing = true
): VocabWord[] {
  const remoteIds = new Set(remote.map((item) => item.id));
  const keptLocal: VocabWord[] = [];
  const prunedSrsByHanzi = new Map<string, SrsState>();

  for (const item of local) {
    const trackedId = item.adminContentId ?? item.id;
    if (allowPruneMissing && item.isAdminPublished && !remoteIds.has(trackedId)) {
      const hanziKey = item.hanzi.trim();
      if (hanziKey && (item.srs.repetitions > 0 || item.srs.lapses > 0 || Boolean(item.srs.lastReviewedAt))) {
        const prevSrs = prunedSrsByHanzi.get(hanziKey);
        prunedSrsByHanzi.set(hanziKey, prevSrs ? pickMoreProgressedSrs(prevSrs, item.srs) : item.srs);
      }
      const seedVersion = seedVocabById.get(item.id);
      if (seedVersion) {
        keptLocal.push({
          ...seedVersion,
          isAdminPublished: false,
          adminContentId: undefined,
          srs: item.srs,
        });
        continue;
      }
      if (item.adminContentId && item.adminContentId !== item.id) {
        keptLocal.push({
          ...item,
          isAdminPublished: false,
          adminContentId: undefined,
        });
        continue;
      }
      continue;
    }
    keptLocal.push(item);
  }

  const byId = new Map<string, number>();
  const byAdminId = new Map<string, number>();
  const byHanzi = new Map<string, number>();

  keptLocal.forEach((item, index) => {
    byId.set(item.id, index);
    if (item.adminContentId) {
      byAdminId.set(item.adminContentId, index);
    }
    const key = item.hanzi.trim();
    if (key) {
      byHanzi.set(key, index);
    }
  });

  const seenRemoteHanzi = new Map<string, VocabWord>();
  const additions: VocabWord[] = [];
  const nextLocal = [...keptLocal];

  for (const remoteWord of remote) {
    const hanziKey = remoteWord.hanzi.trim();
    if (!hanziKey) {
      continue;
    }
    const priorRemote = seenRemoteHanzi.get(hanziKey);
    if (priorRemote) {
      const priorRank = getHskLevelRank(priorRemote.hskLevel);
      const nextRank = getHskLevelRank(remoteWord.hskLevel);
      if (nextRank >= priorRank) {
        continue;
      }
    }
    seenRemoteHanzi.set(hanziKey, remoteWord);

    const matchIndex =
      byId.get(remoteWord.id) ??
      byAdminId.get(remoteWord.id) ??
      byHanzi.get(hanziKey);

    if (matchIndex !== undefined) {
      const existing = nextLocal[matchIndex];
      const existingIsAdmin = Boolean(existing.isAdminPublished);
      const keepExistingMeta =
        existingIsAdmin &&
        getHskLevelRank(existing.hskLevel) < getHskLevelRank(remoteWord.hskLevel) &&
        remoteIds.has(existing.adminContentId ?? existing.id);

      const prunedSrs = prunedSrsByHanzi.get(hanziKey);
      nextLocal[matchIndex] = {
        ...existing,
        hanzi: hanziKey || existing.hanzi,
        pinyin: keepExistingMeta ? existing.pinyin || remoteWord.pinyin : remoteWord.pinyin || existing.pinyin,
        meaning: keepExistingMeta ? existing.meaning || remoteWord.meaning : remoteWord.meaning || existing.meaning,
        partOfSpeech: keepExistingMeta
          ? existing.partOfSpeech ?? remoteWord.partOfSpeech
          : remoteWord.partOfSpeech ?? existing.partOfSpeech,
        hskLevel: keepExistingMeta ? existing.hskLevel : remoteWord.hskLevel || existing.hskLevel,
        category: keepExistingMeta ? existing.category : remoteWord.category || existing.category,
        audioPath: keepExistingMeta
          ? existing.audioPath ?? remoteWord.audioPath
          : remoteWord.audioPath ?? existing.audioPath,
        exampleSentence: keepExistingMeta
          ? existing.exampleSentence ?? remoteWord.exampleSentence
          : remoteWord.exampleSentence ?? existing.exampleSentence,
        examplePinyin: keepExistingMeta
          ? existing.examplePinyin ?? remoteWord.examplePinyin
          : remoteWord.examplePinyin ?? existing.examplePinyin,
        exampleMeaning: keepExistingMeta
          ? existing.exampleMeaning ?? remoteWord.exampleMeaning
          : remoteWord.exampleMeaning ?? existing.exampleMeaning,
        contextNotes: keepExistingMeta
          ? existing.contextNotes ?? remoteWord.contextNotes
          : remoteWord.contextNotes ?? existing.contextNotes,
        isAdminPublished: true,
        adminContentId: keepExistingMeta ? existing.adminContentId ?? existing.id : remoteWord.id,
        id: existing.id,
        srs: prunedSrs ? pickMoreProgressedSrs(existing.srs, prunedSrs) : existing.srs,
      };
    } else {
      const prunedSrs = prunedSrsByHanzi.get(hanziKey);
      additions.push({
        ...remoteWord,
        hanzi: hanziKey,
        isAdminPublished: true,
        adminContentId: remoteWord.id,
        srs: prunedSrs ?? createInitialSrsState(),
      });
    }
  }

  return deduplicateVocabularies([...additions, ...nextLocal]);
}

export function mergeSharedCollection<
  T extends { id: string; isAdminPublished?: boolean },
>(
  local: T[],
  remote: T[],
  seedById: Map<string, T>,
  allowPruneMissing = true
): T[] {
  const remoteById = new Map(remote.map((item) => [item.id, item]));
  const result: T[] = [];
  const seen = new Set<string>();

  for (const item of local) {
    const remoteVersion = remoteById.get(item.id);
    if (remoteVersion) {
      result.push({
        ...remoteVersion,
        isAdminPublished: true,
      });
      seen.add(item.id);
      continue;
    }

    if (allowPruneMissing && item.isAdminPublished) {
      const seedVersion = seedById.get(item.id);
      if (seedVersion) {
        result.push(seedVersion);
        seen.add(item.id);
      }
      continue;
    }

    result.push(item);
    seen.add(item.id);
  }

  const additions: T[] = [];
  for (const remoteItem of remote) {
    if (!seen.has(remoteItem.id)) {
      additions.push({
        ...remoteItem,
        isAdminPublished: true,
      });
      seen.add(remoteItem.id);
    }
  }

  return deduplicateById([...additions, ...result]);
}
