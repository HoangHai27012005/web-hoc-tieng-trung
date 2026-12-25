import type { SupabaseClient } from '@supabase/supabase-js';
import type {
  DialogueScenario,
  MockExam,
  RoleplayScenario,
  SharedContentBundle,
  SharedContentType,
  VocabWord,
} from '../types';
import { createInitialSrsState } from './srsService';
import { deduplicateById, deduplicateVocabularies } from './storageService';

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
  const { data, error } = await client
    .from('shared_content')
    .select('id, content_type, payload, updated_at')
    .order('updated_at', { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  const rows = (data ?? []) as SharedContentRow[];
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

export function mergeSharedVocabularies(
  local: VocabWord[],
  remote: VocabWord[],
  seedVocabById: Map<string, VocabWord>
): VocabWord[] {
  const remoteIds = new Set(remote.map((item) => item.id));
  const keptLocal: VocabWord[] = [];

  for (const item of local) {
    const trackedId = item.adminContentId ?? item.id;
    if (item.isAdminPublished && !remoteIds.has(trackedId)) {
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

  const additions: VocabWord[] = [];
  const nextLocal = [...keptLocal];

  for (const remoteWord of remote) {
    const hanziKey = remoteWord.hanzi.trim();
    const matchIndex =
      byId.get(remoteWord.id) ??
      byAdminId.get(remoteWord.id) ??
      byHanzi.get(hanziKey);

    if (matchIndex !== undefined) {
      const existing = nextLocal[matchIndex];
      nextLocal[matchIndex] = {
        ...existing,
        hanzi: hanziKey || existing.hanzi,
        pinyin: remoteWord.pinyin || existing.pinyin,
        meaning: remoteWord.meaning || existing.meaning,
        partOfSpeech: remoteWord.partOfSpeech ?? existing.partOfSpeech,
        hskLevel: remoteWord.hskLevel || existing.hskLevel,
        category: remoteWord.category || existing.category,
        audioPath: remoteWord.audioPath ?? existing.audioPath,
        exampleSentence: remoteWord.exampleSentence ?? existing.exampleSentence,
        examplePinyin: remoteWord.examplePinyin ?? existing.examplePinyin,
        exampleMeaning: remoteWord.exampleMeaning ?? existing.exampleMeaning,
        contextNotes: remoteWord.contextNotes ?? existing.contextNotes,
        isAdminPublished: true,
        adminContentId: remoteWord.id,
        id: existing.id,
        srs: existing.srs,
      };
    } else {
      additions.push({
        ...remoteWord,
        hanzi: hanziKey,
        isAdminPublished: true,
        adminContentId: remoteWord.id,
        srs: createInitialSrsState(),
      });
    }
  }

  return deduplicateVocabularies([...additions, ...nextLocal]);
}

export function mergeSharedCollection<
  T extends { id: string; isAdminPublished?: boolean },
>(local: T[], remote: T[], seedById: Map<string, T>): T[] {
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

    if (item.isAdminPublished) {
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
