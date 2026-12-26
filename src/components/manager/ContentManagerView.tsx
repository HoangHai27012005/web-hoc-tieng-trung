import React, { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import {
  FolderKanban,
  BookOpen,
  MessageSquareText,
  Search,
  Plus,
  Pencil,
  Trash2,
  X,
  Save,
  Volume2,
  ShieldCheck,
  RefreshCw,
  UploadCloud,
  Gamepad2,
  GraduationCap,
  AlertCircle,
  ChevronsLeft,
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
} from 'lucide-react';
import type { DialogueLine, DialogueScenario, HskLevel, VocabWord } from '../../types';
import { useApp } from '../../context/AppContext';
import { AudioButton } from '../common/AudioButton';
import { ScenarioIcon } from '../common/ScenarioIcon';
import {
  getDefaultWordAudioPath,
  getDefaultDialogueAudioPath,
} from '../../services/audioService';

type ManagerTab = 'vocab' | 'dialogues' | 'roleplays' | 'exams';

const HSK_OPTIONS: HskLevel[] = ['HSK1', 'HSK2', 'HSK3', 'HSK4', 'HSK5', 'HSK6', 'Custom'];

const VOCAB_PAGE_SIZE = 24;

function buildPageNumbers(current: number, total: number): Array<number | 'ellipsis'> {
  if (total <= 7) {
    return Array.from({ length: total }, (_, idx) => idx + 1);
  }
  const pages = new Set<number>([1, total, current - 1, current, current + 1]);
  const sorted = Array.from(pages)
    .filter((page) => page >= 1 && page <= total)
    .sort((a, b) => a - b);
  const result: Array<number | 'ellipsis'> = [];
  for (let i = 0; i < sorted.length; i += 1) {
    if (i > 0 && sorted[i] - sorted[i - 1] > 1) {
      result.push('ellipsis');
    }
    result.push(sorted[i]);
  }
  return result;
}

interface VocabFormState {
  hanzi: string;
  pinyin: string;
  meaning: string;
  partOfSpeech: string;
  hskLevel: HskLevel;
  category: string;
  audioPath: string;
  exampleSentence: string;
  examplePinyin: string;
  exampleMeaning: string;
  contextNotes: string;
}

const EMPTY_VOCAB_FORM: VocabFormState = {
  hanzi: '',
  pinyin: '',
  meaning: '',
  partOfSpeech: '',
  hskLevel: 'Custom',
  category: 'Giao tiếp',
  audioPath: '',
  exampleSentence: '',
  examplePinyin: '',
  exampleMeaning: '',
  contextNotes: '',
};

interface DialogueFormState {
  title: string;
  subtitle: string;
  category: string;
  difficulty: HskLevel;
  icon: string;
  accentColor: string;
  description: string;
  lines: DialogueLine[];
}

function createEmptyLine(index: number): DialogueLine {
  return {
    id: `line-${Date.now()}-${index}`,
    speaker: index % 2 === 0 ? 'Tiểu Minh' : 'Tiểu Hoa',
    speakerRole: index % 2 === 0 ? 'Người nói A' : 'Người nói B',
    hanzi: '',
    pinyin: '',
    translation: '',
    audioPath: '',
    focusWordIds: [],
    contextTip: '',
  };
}

export const ContentManagerView: React.FC = () => {
  const {
    vocabularies,
    dialogues,
    roleplays,
    exams,
    isAdmin,
    publishedContentIds,
    sharedSyncStatus,
    lastSharedSyncAt,
    refreshSharedContent,
    publishVocabulariesToServer,
    publishDialogueToServer,
    publishRoleplaysToServer,
    publishExamsToServer,
    unpublishContentFromServer,
    publishAllCustomToServer,
    openConversation,
    setActiveTab,
    addVocabulary,
    updateVocabulary,
    deleteVocabulary,
    addDialogue,
    updateDialogue,
    deleteDialogue,
    deleteRoleplay,
    deleteExam,
    showNotice,
  } = useApp();

  const [activeSubTab, setActiveSubTab] = useState<ManagerTab>('vocab');
  const [searchQuery, setSearchQuery] = useState('');
  const deferredSearchQuery = useDeferredValue(searchQuery);
  const [levelFilter, setLevelFilter] = useState<'ALL' | HskLevel>('ALL');
  const [currentVocabPage, setCurrentVocabPage] = useState(1);
  const vocabListTopRef = useRef<HTMLDivElement | null>(null);
  const [busyPublishId, setBusyPublishId] = useState<string | null>(null);
  const [busyDeleteId, setBusyDeleteId] = useState<string | null>(null);
  const [isBulkPublishing, setIsBulkPublishing] = useState(false);

  const [isVocabModalOpen, setIsVocabModalOpen] = useState(false);
  const [editingWord, setEditingWord] = useState<VocabWord | null>(null);
  const [vocabForm, setVocabForm] = useState<VocabFormState>(EMPTY_VOCAB_FORM);
  const [vocabFormError, setVocabFormError] = useState<string | null>(null);
  const [isSavingVocab, setIsSavingVocab] = useState(false);
  const [publishVocabOnSave, setPublishVocabOnSave] = useState(true);

  const [isDialogueModalOpen, setIsDialogueModalOpen] = useState(false);
  const [editingDialogue, setEditingDialogue] = useState<DialogueScenario | null>(null);
  const [publishDialogueOnSave, setPublishDialogueOnSave] = useState(true);
  const [dialogueFormError, setDialogueFormError] = useState<string | null>(null);
  const [isSavingDialogue, setIsSavingDialogue] = useState(false);
  const [focusWordQueries, setFocusWordQueries] = useState<Record<string, string>>({});
  const [dialogueForm, setDialogueForm] = useState<DialogueFormState>({
    title: '',
    subtitle: '',
    category: 'Đời sống',
    difficulty: 'HSK1',
    icon: '💬',
    accentColor: '#10b981',
    description: '',
    lines: [createEmptyLine(0), createEmptyLine(1)],
  });

  const publishedIdSet = useMemo(() => new Set(publishedContentIds), [publishedContentIds]);

  const publishedCounts = useMemo(() => {
    return {
      vocab: vocabularies.filter(
        (w) => w.isAdminPublished || publishedIdSet.has(w.adminContentId ?? w.id),
      ).length,
      dialogues: dialogues.filter((d) => d.isAdminPublished || publishedIdSet.has(d.id)).length,
      roleplays: roleplays.filter((r) => r.isAdminPublished || publishedIdSet.has(r.id)).length,
      exams: exams.filter((e) => e.isAdminPublished || publishedIdSet.has(e.id)).length,
    };
  }, [vocabularies, dialogues, roleplays, exams, publishedIdSet]);

  const handleBulkPublish = async () => {
    setIsBulkPublishing(true);
    try {
      await publishAllCustomToServer();
    } catch (err) {
      showNotice(err instanceof Error ? err.message : 'Không thể phát hành hàng loạt.');
    } finally {
      setIsBulkPublishing(false);
    }
  };

  const runPublishAction = async (id: string, action: () => Promise<void>) => {
    setBusyPublishId(id);
    try {
      await action();
    } catch (err) {
      showNotice(err instanceof Error ? err.message : 'Thao tác máy chủ thất bại.');
    } finally {
      setBusyPublishId(null);
    }
  };

  useEffect(() => {
    setCurrentVocabPage(1);
  }, [deferredSearchQuery, levelFilter, activeSubTab]);

  const filteredVocabularies = useMemo(() => {
    const query = deferredSearchQuery.trim().toLowerCase();
    return vocabularies.filter((word) => {
      const matchesLevel = levelFilter === 'ALL' || word.hskLevel === levelFilter;
      if (!matchesLevel) {
        return false;
      }
      if (!query) {
        return true;
      }
      return (
        word.hanzi.toLowerCase().includes(query) ||
        word.pinyin.toLowerCase().includes(query) ||
        word.meaning.toLowerCase().includes(query) ||
        word.category.toLowerCase().includes(query)
      );
    });
  }, [vocabularies, deferredSearchQuery, levelFilter]);

  const totalVocabPages = Math.max(1, Math.ceil(filteredVocabularies.length / VOCAB_PAGE_SIZE));
  const safeVocabPage = Math.min(Math.max(1, currentVocabPage), totalVocabPages);
  const vocabStartIndex =
    filteredVocabularies.length === 0 ? 0 : (safeVocabPage - 1) * VOCAB_PAGE_SIZE + 1;
  const vocabEndIndex = Math.min(safeVocabPage * VOCAB_PAGE_SIZE, filteredVocabularies.length);

  const visibleVocabularies = useMemo(
    () =>
      filteredVocabularies.slice(
        (safeVocabPage - 1) * VOCAB_PAGE_SIZE,
        safeVocabPage * VOCAB_PAGE_SIZE,
      ),
    [filteredVocabularies, safeVocabPage],
  );

  const vocabPageNumbers = useMemo(
    () => buildPageNumbers(safeVocabPage, totalVocabPages),
    [safeVocabPage, totalVocabPages],
  );

  const handleChangeVocabPage = (page: number) => {
    const nextPage = Math.min(Math.max(1, page), totalVocabPages);
    setCurrentVocabPage(nextPage);
    vocabListTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const vocabById = useMemo(() => {
    const map = new Map<string, VocabWord>();
    for (const word of vocabularies) {
      map.set(word.id, word);
    }
    return map;
  }, [vocabularies]);

  const defaultDialogueSuggestions = useMemo(
    () => vocabularies.slice(0, 120),
    [vocabularies],
  );

  const openAddVocabModal = () => {
    setEditingWord(null);
    setVocabForm(EMPTY_VOCAB_FORM);
    setVocabFormError(null);
    setPublishVocabOnSave(true);
    setIsVocabModalOpen(true);
  };

  const openEditVocabModal = (word: VocabWord) => {
    setEditingWord(word);
    setVocabFormError(null);
    setPublishVocabOnSave(
      Boolean(word.isAdminPublished || publishedIdSet.has(word.adminContentId ?? word.id)),
    );
    setVocabForm({
      hanzi: word.hanzi,
      pinyin: word.pinyin,
      meaning: word.meaning,
      partOfSpeech: word.partOfSpeech ?? '',
      hskLevel: word.hskLevel,
      category: word.category,
      audioPath: word.audioPath ?? '',
      exampleSentence: word.exampleSentence ?? '',
      examplePinyin: word.examplePinyin ?? '',
      exampleMeaning: word.exampleMeaning ?? '',
      contextNotes: word.contextNotes ?? '',
    });
    setIsVocabModalOpen(true);
  };

  const closeVocabModal = () => {
    if (isSavingVocab) {
      return;
    }
    setVocabFormError(null);
    setIsVocabModalOpen(false);
  };

  const handleSaveVocab = async (event: React.FormEvent) => {
    event.preventDefault();
    if (isSavingVocab) {
      return;
    }

    const trimmedHanzi = vocabForm.hanzi.trim();
    const trimmedPinyin = vocabForm.pinyin.trim();
    const trimmedMeaning = vocabForm.meaning.trim();

    if (!trimmedHanzi) {
      setVocabFormError('Vui lòng nhập chữ Hán trước khi lưu.');
      return;
    }
    if (!trimmedPinyin) {
      setVocabFormError('Vui lòng nhập phiên âm Pinyin trước khi lưu.');
      return;
    }
    if (!trimmedMeaning) {
      setVocabFormError('Vui lòng nhập nghĩa tiếng Việt trước khi lưu.');
      return;
    }

    const duplicateWord = vocabularies.find(
      (item) =>
        item.hanzi.trim() === trimmedHanzi &&
        (!editingWord || item.id !== editingWord.id),
    );
    if (duplicateWord) {
      setVocabFormError(
        `Từ "${trimmedHanzi}" đã tồn tại trong kho. Hãy tìm và chỉnh sửa từ hiện có.`,
      );
      return;
    }

    const payload = {
      hanzi: trimmedHanzi,
      pinyin: trimmedPinyin,
      meaning: trimmedMeaning,
      partOfSpeech: vocabForm.partOfSpeech.trim() || undefined,
      hskLevel: vocabForm.hskLevel,
      category: vocabForm.category.trim() || 'Chung',
      audioPath: vocabForm.audioPath.trim() || undefined,
      exampleSentence: vocabForm.exampleSentence.trim() || undefined,
      examplePinyin: vocabForm.examplePinyin.trim() || undefined,
      exampleMeaning: vocabForm.exampleMeaning.trim() || undefined,
      contextNotes: vocabForm.contextNotes.trim() || undefined,
    };

    setVocabFormError(null);
    setIsSavingVocab(true);
    try {
      if (editingWord) {
        const contentId = editingWord.adminContentId ?? editingWord.id;
        const wasPublished = Boolean(
          editingWord.isAdminPublished || publishedIdSet.has(contentId),
        );
        const updatedWord: VocabWord = {
          ...editingWord,
          ...payload,
        };
        if (isAdmin && publishVocabOnSave) {
          await publishVocabulariesToServer([updatedWord]);
        } else if (isAdmin && wasPublished && !publishVocabOnSave) {
          await unpublishContentFromServer('vocab', contentId);
          await updateVocabulary(
            {
              ...updatedWord,
              isAdminPublished: false,
              adminContentId: undefined,
            },
            { syncToServer: false },
          );
        } else {
          await updateVocabulary(updatedWord, { syncToServer: false });
        }
      } else {
        const createdWord = await addVocabulary(payload);
        if (isAdmin && publishVocabOnSave) {
          try {
            await publishVocabulariesToServer([createdWord]);
          } catch (publishErr) {
            setEditingWord(createdWord);
            setVocabFormError(
              publishErr instanceof Error
                ? `Đã lưu vào máy nhưng chưa phát hành lên máy chủ: ${publishErr.message}`
                : 'Đã lưu vào máy nhưng chưa phát hành lên máy chủ. Vui lòng thử lưu lại.',
            );
            return;
          }
        }
      }
      setIsVocabModalOpen(false);
    } catch (err) {
      setVocabFormError(
        err instanceof Error
          ? err.message
          : 'Không thể lưu hoặc đồng bộ từ vựng lên máy chủ.',
      );
    } finally {
      setIsSavingVocab(false);
    }
  };

  const handleDeleteVocab = async (word: VocabWord) => {
    if (busyDeleteId) {
      return;
    }
    const confirmed = window.confirm(`Bạn có chắc muốn xóa từ "${word.hanzi}" không?`);
    if (!confirmed) {
      return;
    }
    setBusyDeleteId(word.id);
    try {
      await deleteVocabulary(word.id);
    } catch (err) {
      showNotice(
        err instanceof Error ? err.message : 'Không thể xóa từ vựng này.',
      );
    } finally {
      setBusyDeleteId(null);
    }
  };

  const openAddDialogueModal = () => {
    setEditingDialogue(null);
    setPublishDialogueOnSave(true);
    setDialogueFormError(null);
    setFocusWordQueries({});
    setDialogueForm({
      title: '',
      subtitle: '',
      category: 'Đời sống',
      difficulty: 'HSK1',
      icon: '💬',
      accentColor: '#10b981',
      description: '',
      lines: [createEmptyLine(0), createEmptyLine(1)],
    });
    setIsDialogueModalOpen(true);
  };

  const openEditDialogueModal = (scenario: DialogueScenario) => {
    setEditingDialogue(scenario);
    setPublishDialogueOnSave(
      Boolean(scenario.isAdminPublished || publishedIdSet.has(scenario.id)),
    );
    setDialogueFormError(null);
    setFocusWordQueries({});
    setDialogueForm({
      title: scenario.title,
      subtitle: scenario.subtitle,
      category: scenario.category,
      difficulty: scenario.difficulty,
      icon: scenario.icon,
      accentColor: scenario.accentColor,
      description: scenario.description,
      lines: scenario.lines.map((line) => ({
        ...line,
        focusWordIds: [...line.focusWordIds],
      })),
    });
    setIsDialogueModalOpen(true);
  };

  const closeDialogueModal = () => {
    if (isSavingDialogue) {
      return;
    }
    setDialogueFormError(null);
    setIsDialogueModalOpen(false);
  };

  const handleAddDialogueLine = () => {
    setDialogueForm((prev) => ({
      ...prev,
      lines: [...prev.lines, createEmptyLine(prev.lines.length)],
    }));
  };

  const handleRemoveDialogueLine = (lineId: string) => {
    setDialogueForm((prev) => ({
      ...prev,
      lines: prev.lines.filter((line) => line.id !== lineId),
    }));
    setFocusWordQueries((prev) => {
      if (!(lineId in prev)) {
        return prev;
      }
      const next = { ...prev };
      delete next[lineId];
      return next;
    });
  };

  const handleUpdateDialogueLine = <K extends keyof DialogueLine>(
    lineId: string,
    field: K,
    value: DialogueLine[K]
  ) => {
    setDialogueForm((prev) => ({
      ...prev,
      lines: prev.lines.map((line) =>
        line.id === lineId ? { ...line, [field]: value } : line
      ),
    }));
  };

  const handleToggleLineFocusWord = (lineId: string, wordId: string) => {
    setDialogueForm((prev) => ({
      ...prev,
      lines: prev.lines.map((line) => {
        if (line.id !== lineId) {
          return line;
        }
        const exists = line.focusWordIds.includes(wordId);
        return {
          ...line,
          focusWordIds: exists
            ? line.focusWordIds.filter((id) => id !== wordId)
            : [...line.focusWordIds, wordId],
        };
      }),
    }));
  };

  const handleSaveDialogue = async (event: React.FormEvent) => {
    event.preventDefault();
    if (isSavingDialogue) {
      return;
    }

    const trimmedTitle = dialogueForm.title.trim();
    if (!trimmedTitle) {
      setDialogueFormError('Vui lòng nhập tiêu đề hội thoại trước khi lưu.');
      return;
    }

    const validLines = dialogueForm.lines.filter((l) => l.hanzi.trim().length > 0);
    if (validLines.length === 0) {
      setDialogueFormError('Vui lòng nhập ít nhất 1 câu thoại có chữ Hán.');
      return;
    }

    const vocabularyIds = Array.from(
      new Set(validLines.flatMap((line) => line.focusWordIds))
    );

    const payload = {
      title: trimmedTitle,
      subtitle: dialogueForm.subtitle.trim() || 'Hội thoại tùy chỉnh',
      category: dialogueForm.category.trim() || 'Tùy chỉnh',
      difficulty: dialogueForm.difficulty,
      icon: dialogueForm.icon.trim() || '💬',
      accentColor: dialogueForm.accentColor || '#10b981',
      description: dialogueForm.description.trim() || 'Bài hội thoại do người dùng tạo.',
      lines: validLines.map((line) => ({
        ...line,
        speaker: line.speaker.trim() || 'Người nói',
        speakerRole: line.speakerRole.trim() || 'Nhân vật',
        hanzi: line.hanzi.trim(),
        pinyin: line.pinyin.trim(),
        translation: line.translation.trim(),
        audioPath: line.audioPath?.trim() || undefined,
        contextTip: line.contextTip?.trim() || undefined,
      })),
      vocabularyIds,
      isCustom: editingDialogue ? editingDialogue.isCustom : true,
    };

    setDialogueFormError(null);
    setIsSavingDialogue(true);
    try {
      if (editingDialogue) {
        const wasPublished = Boolean(
          editingDialogue.isAdminPublished || publishedIdSet.has(editingDialogue.id),
        );
        const updatedScenario: DialogueScenario = {
          ...editingDialogue,
          ...payload,
        };
        if (isAdmin && publishDialogueOnSave) {
          await publishDialogueToServer(updatedScenario);
        } else if (isAdmin && wasPublished && !publishDialogueOnSave) {
          await unpublishContentFromServer('dialogue', editingDialogue.id);
          await updateDialogue(
            {
              ...updatedScenario,
              isAdminPublished: false,
            },
            { syncToServer: false },
          );
        } else {
          await updateDialogue(updatedScenario, { syncToServer: false });
        }
      } else {
        const createdScenario = await addDialogue(payload);
        if (isAdmin && publishDialogueOnSave) {
          try {
            await publishDialogueToServer(createdScenario);
          } catch (publishErr) {
            setEditingDialogue(createdScenario);
            setDialogueFormError(
              publishErr instanceof Error
                ? `Đã lưu vào máy nhưng chưa phát hành lên máy chủ: ${publishErr.message}`
                : 'Đã lưu vào máy nhưng chưa phát hành lên máy chủ. Vui lòng thử lưu lại.',
            );
            return;
          }
        }
      }
      setIsDialogueModalOpen(false);
    } catch (err) {
      setDialogueFormError(
        err instanceof Error
          ? err.message
          : 'Không thể lưu hoặc đồng bộ hội thoại lên máy chủ.',
      );
    } finally {
      setIsSavingDialogue(false);
    }
  };

  const handleDeleteDialogue = async (scenario: DialogueScenario) => {
    if (busyDeleteId) {
      return;
    }
    const confirmed = window.confirm(
      `Bạn có chắc muốn xóa hội thoại "${scenario.title}" không?`
    );
    if (!confirmed) {
      return;
    }
    setBusyDeleteId(scenario.id);
    try {
      await deleteDialogue(scenario.id);
    } catch (err) {
      showNotice(
        err instanceof Error ? err.message : 'Không thể xóa hội thoại này.',
      );
    } finally {
      setBusyDeleteId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
            <FolderKanban className="w-7 h-7 text-indigo-600" />
            Quản lý nội dung học tập
          </h2>
          <p className="text-sm font-semibold text-slate-500 mt-1">
            Thêm, chỉnh sửa từ vựng, hội thoại, kịch bản nhập vai và đề thi HSK
          </p>
        </div>

        {isAdmin && (
          <div className="rounded-2xl border-2 border-indigo-200 bg-gradient-to-br from-indigo-50 via-white to-sky-50 p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-indigo-950">
                    Kho nội dung chung (Admin)
                  </h3>
                  <p className="text-xs font-semibold text-indigo-700">
                    Mọi mục bạn phát hành sẽ tự động hiển thị cho tất cả người dùng (kể cả chưa đăng nhập).
                    {lastSharedSyncAt
                      ? ` Cập nhật lúc ${new Date(lastSharedSyncAt).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}.`
                      : ''}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={sharedSyncStatus === 'syncing'}
                  onClick={() => void refreshSharedContent(false)}
                  className="btn-gamified inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-indigo-50 text-indigo-700 font-extrabold text-xs border-2 border-indigo-200 cursor-pointer disabled:opacity-60"
                >
                  <RefreshCw
                    className={`w-3.5 h-3.5 ${sharedSyncStatus === 'syncing' ? 'animate-spin' : ''}`}
                  />
                  Tải lại từ máy chủ
                </button>
                <button
                  type="button"
                  disabled={isBulkPublishing}
                  onClick={() => void handleBulkPublish()}
                  className="btn-gamified inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs border-b-4 border-indigo-800 cursor-pointer disabled:opacity-60"
                >
                  <UploadCloud className="w-4 h-4" />
                  {isBulkPublishing ? 'Đang phát hành...' : 'Đăng tất cả mục tự tạo'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-extrabold">
              <div className="rounded-xl bg-white border border-indigo-100 px-3 py-2 text-indigo-900">
                Từ vựng phát hành: <span className="text-emerald-600">{publishedCounts.vocab}</span>
              </div>
              <div className="rounded-xl bg-white border border-indigo-100 px-3 py-2 text-indigo-900">
                Hội thoại phát hành: <span className="text-sky-600">{publishedCounts.dialogues}</span>
              </div>
              <div className="rounded-xl bg-white border border-indigo-100 px-3 py-2 text-indigo-900">
                Nhập vai phát hành: <span className="text-fuchsia-600">{publishedCounts.roleplays}</span>
              </div>
              <div className="rounded-xl bg-white border border-indigo-100 px-3 py-2 text-indigo-900">
                Đề thi phát hành: <span className="text-rose-600">{publishedCounts.exams}</span>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2 bg-white p-1.5 rounded-2xl border-2 border-slate-200">
          <button
            type="button"
            onClick={() => setActiveSubTab('vocab')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-extrabold text-sm transition-all cursor-pointer ${
              activeSubTab === 'vocab'
                ? 'bg-emerald-500 text-white border-b-2 border-emerald-700'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Từ vựng ({vocabularies.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveSubTab('dialogues')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-extrabold text-sm transition-all cursor-pointer ${
              activeSubTab === 'dialogues'
                ? 'bg-sky-500 text-white border-b-2 border-sky-700'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <MessageSquareText className="w-4 h-4" />
            Hội thoại ({dialogues.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveSubTab('roleplays')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-extrabold text-sm transition-all cursor-pointer ${
              activeSubTab === 'roleplays'
                ? 'bg-fuchsia-500 text-white border-b-2 border-fuchsia-700'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Gamepad2 className="w-4 h-4" />
            Nhập vai ({roleplays.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveSubTab('exams')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-extrabold text-sm transition-all cursor-pointer ${
              activeSubTab === 'exams'
                ? 'bg-rose-500 text-white border-b-2 border-rose-700'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            Đề thi HSK ({exams.length})
          </button>
        </div>
      </div>

      {activeSubTab === 'vocab' && (
        <div ref={vocabListTopRef} className="space-y-4 scroll-mt-32">
          <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
            <div className="flex flex-1 flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm theo chữ Hán, Pinyin, nghĩa hoặc chủ đề..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none text-sm font-semibold"
                />
              </div>
              <select
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value as 'ALL' | HskLevel)}
                className="px-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none text-sm font-extrabold bg-white"
              >
                <option value="ALL">Tất cả cấp độ</option>
                {HSK_OPTIONS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={openAddVocabModal}
              className="btn-gamified inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-sm border-b-4 border-emerald-700 cursor-pointer shrink-0"
            >
              <Plus className="w-4 h-4" />
              Thêm từ mới
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {visibleVocabularies.map((word) => {
              const contentId = word.adminContentId ?? word.id;
              const isPublished = Boolean(word.isAdminPublished || publishedIdSet.has(contentId));
              const canDeleteVocab =
                isAdmin ||
                (!isPublished &&
                  (word.id.startsWith('w-custom-') || word.id.startsWith('w-import-')));
              return (
                <div
                  key={word.id}
                  className="bg-white rounded-2xl border-2 border-slate-200 p-4 flex flex-col justify-between gap-3 hover:border-emerald-300 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1.5 min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-hanzi text-2xl font-bold text-slate-900">
                          {word.hanzi}
                        </span>
                        <span className="text-sm font-bold text-emerald-600">
                          {word.pinyin}
                        </span>
                        <span className="px-2 py-0.5 rounded-lg bg-sky-50 border border-sky-200 text-sky-700 text-[11px] font-extrabold">
                          {word.hskLevel}
                        </span>
                        {isPublished && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-700 text-[11px] font-extrabold">
                            <ShieldCheck className="w-3 h-3" />
                            {isAdmin ? 'Đang phát hành' : 'Từ Admin'}
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-bold text-slate-700">{word.meaning}</p>
                      <div className="flex items-center gap-2 flex-wrap text-xs font-semibold text-slate-400">
                        <span>Chủ đề: {word.category}</span>
                        <span>•</span>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                          <Volume2 className="w-3 h-3" />
                          {word.audioPath || getDefaultWordAudioPath(word.id)}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <AudioButton
                        text={word.hanzi}
                        audioPath={word.audioPath || getDefaultWordAudioPath(word.id)}
                        size="sm"
                      />
                      <button
                        type="button"
                        onClick={() => openEditVocabModal(word)}
                        className="p-2 rounded-xl bg-slate-100 hover:bg-amber-100 text-slate-600 hover:text-amber-700 cursor-pointer"
                        title="Chỉnh sửa"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      {canDeleteVocab && (
                        <button
                          type="button"
                          disabled={busyDeleteId === word.id}
                          onClick={() => handleDeleteVocab(word)}
                          className="p-2 rounded-xl bg-slate-100 hover:bg-rose-100 text-slate-600 hover:text-rose-600 cursor-pointer disabled:opacity-50"
                          title="Xóa từ"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  {isAdmin && (
                    <div className="pt-2 border-t border-slate-100 flex justify-end">
                      {isPublished ? (
                        <button
                          type="button"
                          disabled={busyPublishId === contentId}
                          onClick={() =>
                            void runPublishAction(contentId, () =>
                              unpublishContentFromServer('vocab', contentId),
                            )
                          }
                          className="px-3 py-1 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 text-xs font-extrabold cursor-pointer disabled:opacity-50"
                        >
                          Gỡ khỏi máy chủ
                        </button>
                      ) : (
                        <button
                          type="button"
                          disabled={busyPublishId === contentId}
                          onClick={() =>
                            void runPublishAction(contentId, () =>
                              publishVocabulariesToServer([word]),
                            )
                          }
                          className="inline-flex items-center gap-1 px-3 py-1 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-extrabold cursor-pointer disabled:opacity-50"
                        >
                          <UploadCloud className="w-3.5 h-3.5" />
                          Đăng cho mọi người
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {filteredVocabularies.length > 0 && (
            <div className="flex flex-col items-center gap-3 pt-2">
              <p className="text-xs sm:text-sm font-bold text-slate-500 text-center">
                Trang <span className="text-slate-900 font-extrabold">{safeVocabPage}</span> /{' '}
                {totalVocabPages} · Hiển thị{' '}
                <span className="text-slate-900 font-extrabold">
                  {vocabStartIndex}–{vocabEndIndex}
                </span>{' '}
                / {filteredVocabularies.length} từ
              </p>

              {totalVocabPages > 1 && (
                <nav
                  aria-label="Phân trang từ vựng"
                  className="flex flex-wrap items-center justify-center gap-1.5 max-w-full"
                >
                  <button
                    type="button"
                    disabled={safeVocabPage <= 1}
                    onClick={() => handleChangeVocabPage(1)}
                    aria-label="Trang đầu"
                    title="Trang đầu"
                    className="btn-gamified inline-flex items-center justify-center min-w-[38px] h-9 px-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border-2 border-slate-200 border-b-4 text-xs font-extrabold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white"
                  >
                    <ChevronsLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    disabled={safeVocabPage <= 1}
                    onClick={() => handleChangeVocabPage(safeVocabPage - 1)}
                    aria-label="Trang trước"
                    title="Trang trước"
                    className="btn-gamified inline-flex items-center justify-center min-w-[38px] h-9 px-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border-2 border-slate-200 border-b-4 text-xs font-extrabold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  {vocabPageNumbers.map((entry, idx) =>
                    entry === 'ellipsis' ? (
                      <span
                        key={`ellipsis-${idx}`}
                        className="inline-flex items-center justify-center min-w-[28px] h-9 text-sm font-extrabold text-slate-400 select-none"
                        aria-hidden="true"
                      >
                        …
                      </span>
                    ) : (
                      <button
                        key={entry}
                        type="button"
                        onClick={() => handleChangeVocabPage(entry)}
                        aria-current={entry === safeVocabPage ? 'page' : undefined}
                        aria-label={`Trang ${entry}`}
                        className={`btn-gamified inline-flex items-center justify-center min-w-[38px] h-9 px-2.5 rounded-xl border-2 border-b-4 text-xs sm:text-sm font-extrabold cursor-pointer transition-colors ${
                          entry === safeVocabPage
                            ? 'bg-emerald-500 text-white border-emerald-700'
                            : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-300'
                        }`}
                      >
                        {entry}
                      </button>
                    ),
                  )}

                  <button
                    type="button"
                    disabled={safeVocabPage >= totalVocabPages}
                    onClick={() => handleChangeVocabPage(safeVocabPage + 1)}
                    aria-label="Trang sau"
                    title="Trang sau"
                    className="btn-gamified inline-flex items-center justify-center min-w-[38px] h-9 px-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border-2 border-slate-200 border-b-4 text-xs font-extrabold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    disabled={safeVocabPage >= totalVocabPages}
                    onClick={() => handleChangeVocabPage(totalVocabPages)}
                    aria-label="Trang cuối"
                    title="Trang cuối"
                    className="btn-gamified inline-flex items-center justify-center min-w-[38px] h-9 px-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border-2 border-slate-200 border-b-4 text-xs font-extrabold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white"
                  >
                    <ChevronsRight className="w-4 h-4" />
                  </button>
                </nav>
              )}
            </div>
          )}

          {filteredVocabularies.length === 0 && (
            <div className="text-center py-12 bg-white rounded-2xl border-2 border-slate-200">
              <p className="text-sm font-bold text-slate-500">
                Không tìm thấy từ vựng phù hợp với bộ lọc hiện tại.
              </p>
            </div>
          )}
        </div>
      )}

      {activeSubTab === 'dialogues' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={openAddDialogueModal}
              className="btn-gamified inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-extrabold text-sm border-b-4 border-sky-700 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Tạo hội thoại mới
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {dialogues.map((scenario) => {
              const isPublished = Boolean(
                scenario.isAdminPublished || publishedIdSet.has(scenario.id),
              );
              return (
                <div
                  key={scenario.id}
                  className="bg-white rounded-2xl border-2 border-slate-200 p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-700 shrink-0 text-2xl">
                          <ScenarioIcon icon={scenario.icon} className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="font-extrabold text-slate-900">
                            {scenario.title}
                          </h3>
                          <p className="text-xs font-bold text-slate-500">
                            {scenario.subtitle}
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center justify-end gap-1.5">
                        <span className="px-2 py-0.5 rounded-lg bg-sky-50 border border-sky-200 text-sky-700 text-xs font-extrabold">
                          {scenario.difficulty}
                        </span>
                        {isPublished ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-extrabold">
                            <ShieldCheck className="w-3 h-3" />
                            {isAdmin ? 'Đang phát hành' : 'Từ Admin'}
                          </span>
                        ) : (
                          scenario.isCustom && (
                            <span className="px-2 py-0.5 rounded-lg bg-violet-50 border border-violet-200 text-violet-700 text-xs font-extrabold">
                              Tùy chỉnh
                            </span>
                          )
                        )}
                      </div>
                    </div>
                    <p className="text-xs font-semibold text-slate-600">
                      {scenario.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100">
                    <span className="text-xs font-bold text-slate-500">
                      {scenario.lines.length} câu thoại • {scenario.vocabularyIds.length} từ trọng tâm
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      {isAdmin &&
                        (isPublished ? (
                          <button
                            type="button"
                            disabled={busyPublishId === scenario.id}
                            onClick={() =>
                              void runPublishAction(scenario.id, () =>
                                unpublishContentFromServer('dialogue', scenario.id),
                              )
                            }
                            className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 text-xs font-extrabold cursor-pointer disabled:opacity-50"
                          >
                            Gỡ
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled={busyPublishId === scenario.id}
                            onClick={() =>
                              void runPublishAction(scenario.id, () =>
                                publishDialogueToServer(scenario),
                              )
                            }
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-extrabold cursor-pointer disabled:opacity-50"
                          >
                            <UploadCloud className="w-3.5 h-3.5" />
                            Đăng
                          </button>
                        ))}
                      <button
                        type="button"
                        onClick={() => openEditDialogueModal(scenario)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-amber-100 text-slate-700 hover:text-amber-700 text-xs font-extrabold cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        Sửa
                      </button>
                      {(scenario.isCustom || (isAdmin && isPublished)) && (
                        <button
                          type="button"
                          disabled={busyDeleteId === scenario.id}
                          onClick={() => handleDeleteDialogue(scenario)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-extrabold cursor-pointer disabled:opacity-50"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Xóa
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeSubTab === 'roleplays' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                if (isAdmin) {
                  showNotice('Đang chuyển sang chế độ xem thử học viên để chỉnh sửa...');
                }
                openConversation('roleplay');
              }}
              className="btn-gamified inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-fuchsia-500 hover:bg-fuchsia-600 text-white font-extrabold text-sm border-b-4 border-fuchsia-700 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Mở / Tạo kịch bản nhập vai
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {roleplays.map((scenario) => {
              const isPublished = Boolean(
                scenario.isAdminPublished || publishedIdSet.has(scenario.id),
              );
              return (
                <div
                  key={scenario.id}
                  className="bg-white rounded-2xl border-2 border-slate-200 p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-extrabold text-slate-900">{scenario.title}</h3>
                        <p className="text-xs font-bold text-slate-500">{scenario.subtitle}</p>
                      </div>
                      <div className="flex flex-wrap items-center justify-end gap-1.5">
                        <span className="px-2 py-0.5 rounded-lg bg-fuchsia-50 border border-fuchsia-200 text-fuchsia-700 text-xs font-extrabold">
                          {scenario.difficulty}
                        </span>
                        {isPublished ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-extrabold">
                            <ShieldCheck className="w-3 h-3" />
                            {isAdmin ? 'Đang phát hành' : 'Từ Admin'}
                          </span>
                        ) : (
                          scenario.isCustom && (
                            <span className="px-2 py-0.5 rounded-lg bg-violet-50 border border-violet-200 text-violet-700 text-xs font-extrabold">
                              Tự tạo
                            </span>
                          )
                        )}
                      </div>
                    </div>
                    <p className="text-xs font-semibold text-slate-600">
                      {scenario.userRole} ↔ {scenario.partnerRole} ({scenario.partnerName})
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100">
                    <span className="text-xs font-bold text-slate-500">
                      {scenario.turns.length} lượt thoại
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      {isAdmin &&
                        (isPublished ? (
                          <button
                            type="button"
                            disabled={busyPublishId === scenario.id}
                            onClick={() =>
                              void runPublishAction(scenario.id, () =>
                                unpublishContentFromServer('roleplay', scenario.id),
                              )
                            }
                            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 text-xs font-extrabold cursor-pointer disabled:opacity-50"
                          >
                            Gỡ khỏi máy chủ
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled={busyPublishId === scenario.id}
                            onClick={() =>
                              void runPublishAction(scenario.id, () =>
                                publishRoleplaysToServer([scenario]),
                              )
                            }
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-extrabold cursor-pointer disabled:opacity-50"
                          >
                            <UploadCloud className="w-3.5 h-3.5" />
                            Đăng cho mọi người
                          </button>
                        ))}
                      {(scenario.isCustom || (isAdmin && isPublished)) && (
                        <button
                          type="button"
                          disabled={busyDeleteId === scenario.id}
                          onClick={() => {
                            if (busyDeleteId) {
                              return;
                            }
                            if (window.confirm(`Bạn có chắc muốn xóa kịch bản "${scenario.title}"?`)) {
                              setBusyDeleteId(scenario.id);
                              void deleteRoleplay(scenario.id)
                                .catch((err) => {
                                  showNotice(
                                    err instanceof Error
                                      ? err.message
                                      : 'Không thể xóa kịch bản nhập vai.',
                                  );
                                })
                                .finally(() => setBusyDeleteId(null));
                            }
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-extrabold cursor-pointer disabled:opacity-50"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Xóa
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeSubTab === 'exams' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                if (isAdmin) {
                  showNotice('Đang chuyển sang chế độ xem thử học viên để chỉnh sửa...');
                }
                setActiveTab('exam');
              }}
              className="btn-gamified inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-extrabold text-sm border-b-4 border-rose-700 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Mở / Tạo đề thi HSK
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {exams.map((exam) => {
              const isPublished = Boolean(
                exam.isAdminPublished || publishedIdSet.has(exam.id),
              );
              return (
                <div
                  key={exam.id}
                  className="bg-white rounded-2xl border-2 border-slate-200 p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-extrabold text-slate-900">{exam.title}</h3>
                        <p className="text-xs font-semibold text-slate-500 mt-0.5">
                          {exam.description}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center justify-end gap-1.5 shrink-0">
                        <span className="px-2 py-0.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs font-extrabold">
                          {exam.difficulty}
                        </span>
                        {isPublished ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-extrabold">
                            <ShieldCheck className="w-3 h-3" />
                            {isAdmin ? 'Đang phát hành' : 'Từ Admin'}
                          </span>
                        ) : (
                          exam.isCustom && (
                            <span className="px-2 py-0.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-extrabold">
                              Tự thêm
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100">
                    <span className="text-xs font-bold text-slate-500">
                      {exam.questions.length} câu • {exam.durationMinutes} phút •{' '}
                      {exam.track === 'speaking' ? 'Thi Nói HSKK' : 'Thi Viết'}
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      {isAdmin &&
                        (isPublished ? (
                          <button
                            type="button"
                            disabled={busyPublishId === exam.id}
                            onClick={() =>
                              void runPublishAction(exam.id, () =>
                                unpublishContentFromServer('exam', exam.id),
                              )
                            }
                            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 text-xs font-extrabold cursor-pointer disabled:opacity-50"
                          >
                            Gỡ khỏi máy chủ
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled={busyPublishId === exam.id}
                            onClick={() =>
                              void runPublishAction(exam.id, () => publishExamsToServer([exam]))
                            }
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-extrabold cursor-pointer disabled:opacity-50"
                          >
                            <UploadCloud className="w-3.5 h-3.5" />
                            Đăng cho mọi người
                          </button>
                        ))}
                      {(exam.isCustom || (isAdmin && isPublished)) && (
                        <button
                          type="button"
                          disabled={busyDeleteId === exam.id}
                          onClick={() => {
                            if (busyDeleteId) {
                              return;
                            }
                            if (window.confirm(`Bạn có chắc muốn xóa đề thi "${exam.title}"?`)) {
                              setBusyDeleteId(exam.id);
                              void deleteExam(exam.id)
                                .catch((err) => {
                                  showNotice(
                                    err instanceof Error
                                      ? err.message
                                      : 'Không thể xóa đề thi này.',
                                  );
                                })
                                .finally(() => setBusyDeleteId(null));
                            }
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-extrabold cursor-pointer disabled:opacity-50"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Xóa
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {isVocabModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl border-2 border-slate-200 w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="sticky top-0 bg-white px-6 py-4 border-b-2 border-slate-100 flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-slate-900">
                {editingWord ? 'Chỉnh sửa từ vựng' : 'Thêm từ vựng mới'}
              </h3>
              <button
                type="button"
                disabled={isSavingVocab}
                onClick={closeVocabModal}
                className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-500 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveVocab} noValidate className="p-6 space-y-4">
              {vocabFormError && (
                <div className="flex items-start gap-2 p-3 rounded-xl bg-rose-50 border-2 border-rose-200 text-rose-700 text-xs font-bold">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{vocabFormError}</span>
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-extrabold text-slate-600 mb-1">
                    Chữ Hán *
                  </label>
                  <input
                    type="text"
                    required
                    value={vocabForm.hanzi}
                    onChange={(e) =>
                      setVocabForm((prev) => ({ ...prev, hanzi: e.target.value }))
                    }
                    placeholder="你好"
                    className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none font-hanzi text-lg font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-600 mb-1">
                    Pinyin *
                  </label>
                  <input
                    type="text"
                    value={vocabForm.pinyin}
                    onChange={(e) =>
                      setVocabForm((prev) => ({ ...prev, pinyin: e.target.value }))
                    }
                    placeholder="nǐ hǎo"
                    className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none text-sm font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-600 mb-1">
                  Nghĩa tiếng Việt *
                </label>
                <input
                  type="text"
                  required
                  value={vocabForm.meaning}
                  onChange={(e) =>
                    setVocabForm((prev) => ({ ...prev, meaning: e.target.value }))
                  }
                  placeholder="Xin chào"
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none text-sm font-bold"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-extrabold text-slate-600 mb-1">
                    Cấp độ HSK
                  </label>
                  <select
                    value={vocabForm.hskLevel}
                    onChange={(e) =>
                      setVocabForm((prev) => ({
                        ...prev,
                        hskLevel: e.target.value as HskLevel,
                      }))
                    }
                    className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none text-sm font-extrabold bg-white"
                  >
                    {HSK_OPTIONS.map((lvl) => (
                      <option key={lvl} value={lvl}>
                        {lvl}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-600 mb-1">
                    Chủ đề
                  </label>
                  <input
                    type="text"
                    value={vocabForm.category}
                    onChange={(e) =>
                      setVocabForm((prev) => ({ ...prev, category: e.target.value }))
                    }
                    placeholder="Giao tiếp"
                    className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-600 mb-1">
                    Từ loại
                  </label>
                  <input
                    type="text"
                    value={vocabForm.partOfSpeech}
                    onChange={(e) =>
                      setVocabForm((prev) => ({ ...prev, partOfSpeech: e.target.value }))
                    }
                    placeholder="Danh từ / Động từ"
                    className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none text-sm font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-600 mb-1">
                  Đường dẫn tệp âm thanh (.mp3)
                </label>
                <input
                  type="text"
                  value={vocabForm.audioPath}
                  onChange={(e) =>
                    setVocabForm((prev) => ({ ...prev, audioPath: e.target.value }))
                  }
                  placeholder={
                    editingWord
                      ? getDefaultWordAudioPath(editingWord.id)
                      : 'words/<id>.mp3'
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none font-mono text-xs font-semibold"
                />
                <p className="text-[11px] font-semibold text-slate-400 mt-1">
                  Quy ước mặc định: words/&lt;id&gt;.mp3. Nếu chưa có tệp .mp3, hệ thống tự động đọc bằng giọng zh-CN.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-extrabold text-slate-600 mb-1">
                    Câu ví dụ (Chữ Hán)
                  </label>
                  <input
                    type="text"
                    value={vocabForm.exampleSentence}
                    onChange={(e) =>
                      setVocabForm((prev) => ({
                        ...prev,
                        exampleSentence: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none font-hanzi text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-600 mb-1">
                    Pinyin câu ví dụ
                  </label>
                  <input
                    type="text"
                    value={vocabForm.examplePinyin}
                    onChange={(e) =>
                      setVocabForm((prev) => ({
                        ...prev,
                        examplePinyin: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-600 mb-1">
                    Nghĩa câu ví dụ
                  </label>
                  <input
                    type="text"
                    value={vocabForm.exampleMeaning}
                    onChange={(e) =>
                      setVocabForm((prev) => ({
                        ...prev,
                        exampleMeaning: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-600 mb-1">
                  Ghi chú ngữ cảnh
                </label>
                <textarea
                  rows={2}
                  value={vocabForm.contextNotes}
                  onChange={(e) =>
                    setVocabForm((prev) => ({ ...prev, contextNotes: e.target.value }))
                  }
                  placeholder="Cách dùng tự nhiên trong đời sống..."
                  className="w-full px-3.5 py-2 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none text-sm"
                />
              </div>

              {isAdmin && (
                <label className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-indigo-50 border-2 border-indigo-200 text-indigo-800 text-xs font-extrabold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={publishVocabOnSave}
                    onChange={(e) => setPublishVocabOnSave(e.target.checked)}
                    className="accent-indigo-600 w-4 h-4"
                  />
                  <ShieldCheck className="w-4 h-4 text-indigo-600" />
                  <span>Phát hành từ này cho tất cả mọi người (Admin)</span>
                </label>
              )}

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  disabled={isSavingVocab}
                  onClick={closeVocabModal}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={isSavingVocab}
                  className="btn-gamified inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-60 text-white font-extrabold text-sm border-b-4 border-emerald-700 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  {isSavingVocab ? 'Đang lưu...' : 'Lưu từ vựng'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isDialogueModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl border-2 border-slate-200 w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="sticky top-0 z-10 bg-white px-6 py-4 border-b-2 border-slate-100 flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-slate-900">
                {editingDialogue ? 'Chỉnh sửa hội thoại' : 'Tạo hội thoại tùy chỉnh mới'}
              </h3>
              <button
                type="button"
                disabled={isSavingDialogue}
                onClick={closeDialogueModal}
                className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-500 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveDialogue} noValidate className="p-6 space-y-5">
              {dialogueFormError && (
                <div className="flex items-start gap-2 p-3 rounded-xl bg-rose-50 border-2 border-rose-200 text-rose-700 text-xs font-bold">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{dialogueFormError}</span>
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-extrabold text-slate-600 mb-1">
                    Biểu tượng
                  </label>
                  <input
                    type="text"
                    value={dialogueForm.icon}
                    onChange={(e) =>
                      setDialogueForm((prev) => ({ ...prev, icon: e.target.value }))
                    }
                    className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-200 text-center text-xl"
                  />
                </div>
                <div className="sm:col-span-6">
                  <label className="block text-xs font-extrabold text-slate-600 mb-1">
                    Tiêu đề hội thoại *
                  </label>
                  <input
                    type="text"
                    required
                    value={dialogueForm.title}
                    onChange={(e) =>
                      setDialogueForm((prev) => ({ ...prev, title: e.target.value }))
                    }
                    placeholder="Ví dụ: Gọi món tại quán lẩu"
                    className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-sky-500 focus:outline-none text-sm font-bold"
                  />
                </div>
                <div className="sm:col-span-4">
                  <label className="block text-xs font-extrabold text-slate-600 mb-1">
                    Cấp độ
                  </label>
                  <select
                    value={dialogueForm.difficulty}
                    onChange={(e) =>
                      setDialogueForm((prev) => ({
                        ...prev,
                        difficulty: e.target.value as HskLevel,
                      }))
                    }
                    className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-200 text-sm font-extrabold bg-white"
                  >
                    {HSK_OPTIONS.map((lvl) => (
                      <option key={lvl} value={lvl}>
                        {lvl}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-extrabold text-slate-600 mb-1">
                    Phụ đề (Tiếng Trung / Tiếng Việt)
                  </label>
                  <input
                    type="text"
                    value={dialogueForm.subtitle}
                    onChange={(e) =>
                      setDialogueForm((prev) => ({ ...prev, subtitle: e.target.value }))
                    }
                    placeholder="在火锅店点菜"
                    className="w-full px-3.5 py-2 rounded-xl border-2 border-slate-200 font-hanzi text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-600 mb-1">
                    Mô tả ngắn
                  </label>
                  <input
                    type="text"
                    value={dialogueForm.description}
                    onChange={(e) =>
                      setDialogueForm((prev) => ({ ...prev, description: e.target.value }))
                    }
                    placeholder="Luyện gọi nước lẩu, đồ nhúng và thanh toán"
                    className="w-full px-3.5 py-2 rounded-xl border-2 border-slate-200 text-sm font-semibold"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-extrabold text-slate-800">
                    Các câu thoại ({dialogueForm.lines.length})
                  </h4>
                  <button
                    type="button"
                    onClick={handleAddDialogueLine}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 font-extrabold text-xs border border-sky-200 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Thêm câu thoại
                  </button>
                </div>

                {dialogueForm.lines.map((line, index) => (
                  <div
                    key={line.id}
                    className="rounded-2xl border-2 border-slate-200 bg-slate-50/70 p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-sky-700 uppercase">
                        Câu #{index + 1}
                      </span>
                      {dialogueForm.lines.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveDialogueLine(line.id)}
                          className="text-xs font-bold text-rose-500 hover:text-rose-700 inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Xóa câu
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        value={line.speaker}
                        onChange={(e) =>
                          handleUpdateDialogueLine(line.id, 'speaker', e.target.value)
                        }
                        placeholder="Tên nhân vật (VD: Phục vụ)"
                        className="px-3 py-2 rounded-xl border-2 border-slate-200 bg-white text-xs font-bold"
                      />
                      <input
                        type="text"
                        value={line.audioPath ?? ''}
                        onChange={(e) =>
                          handleUpdateDialogueLine(line.id, 'audioPath', e.target.value)
                        }
                        placeholder={getDefaultDialogueAudioPath(
                          editingDialogue?.id ?? 'custom',
                          line.id
                        )}
                        className="px-3 py-2 rounded-xl border-2 border-slate-200 bg-white font-mono text-xs"
                      />
                    </div>

                    <input
                      type="text"
                      required
                      value={line.hanzi}
                      onChange={(e) =>
                        handleUpdateDialogueLine(line.id, 'hanzi', e.target.value)
                      }
                      placeholder="Câu chữ Hán *"
                      className="w-full px-3 py-2 rounded-xl border-2 border-slate-200 bg-white font-hanzi text-base font-bold"
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        value={line.pinyin}
                        onChange={(e) =>
                          handleUpdateDialogueLine(line.id, 'pinyin', e.target.value)
                        }
                        placeholder="Pinyin"
                        className="px-3 py-2 rounded-xl border-2 border-slate-200 bg-white text-xs font-semibold"
                      />
                      <input
                        type="text"
                        value={line.translation}
                        onChange={(e) =>
                          handleUpdateDialogueLine(line.id, 'translation', e.target.value)
                        }
                        placeholder="Dịch tiếng Việt"
                        className="px-3 py-2 rounded-xl border-2 border-slate-200 bg-white text-xs font-semibold"
                      />
                    </div>

                    <input
                      type="text"
                      value={line.contextTip ?? ''}
                      onChange={(e) =>
                        handleUpdateDialogueLine(line.id, 'contextTip', e.target.value)
                      }
                      placeholder="Mẹo ngữ cảnh / lưu ý giao tiếp (tùy chọn)"
                      className="w-full px-3 py-2 rounded-xl border-2 border-slate-200 bg-white text-xs"
                    />

                    <div className="space-y-1.5">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                        <p className="text-[11px] font-extrabold text-slate-500">
                          Từ vựng trọng tâm trong câu (bấm để chọn):
                        </p>
                        <div className="relative sm:w-56">
                          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            value={focusWordQueries[line.id] ?? ''}
                            onChange={(e) =>
                              setFocusWordQueries((prev) => ({
                                ...prev,
                                [line.id]: e.target.value,
                              }))
                            }
                            placeholder="Tìm chữ Hán, Pinyin, nghĩa..."
                            className="w-full pl-8 pr-2.5 py-1 rounded-lg border border-slate-200 bg-white focus:border-emerald-500 focus:outline-none text-[11px] font-semibold"
                          />
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto p-2 rounded-xl bg-white border border-slate-200">
                        {(() => {
                          const lineQuery = (focusWordQueries[line.id] ?? '').trim().toLowerCase();
                          const selectedIds = new Set(line.focusWordIds);
                          const selectedWords: VocabWord[] = [];
                          for (const id of line.focusWordIds) {
                            const found = vocabById.get(id);
                            if (found) {
                              selectedWords.push(found);
                            }
                          }
                          const matchingUnselected: VocabWord[] = [];
                          let totalMatchingUnselected = 0;
                          if (lineQuery) {
                            for (const word of vocabularies) {
                              if (selectedIds.has(word.id)) {
                                continue;
                              }
                              if (
                                word.hanzi.toLowerCase().includes(lineQuery) ||
                                word.pinyin.toLowerCase().includes(lineQuery) ||
                                word.meaning.toLowerCase().includes(lineQuery) ||
                                word.category.toLowerCase().includes(lineQuery)
                              ) {
                                totalMatchingUnselected += 1;
                                if (matchingUnselected.length < 100) {
                                  matchingUnselected.push(word);
                                }
                              }
                            }
                          } else {
                            for (const word of defaultDialogueSuggestions) {
                              if (!selectedIds.has(word.id) && matchingUnselected.length < 100) {
                                matchingUnselected.push(word);
                              }
                            }
                            totalMatchingUnselected = Math.max(
                              matchingUnselected.length,
                              vocabularies.length - selectedWords.length,
                            );
                          }
                          const visibleWords = [...selectedWords, ...matchingUnselected];
                          const hiddenCount = Math.max(
                            0,
                            totalMatchingUnselected - matchingUnselected.length,
                          );
                          if (visibleWords.length === 0) {
                            return (
                              <span className="text-[11px] font-semibold text-slate-400 px-1">
                                Không tìm thấy từ vựng phù hợp.
                              </span>
                            );
                          }
                          return (
                            <>
                              {visibleWords.map((word) => {
                                const selected = selectedIds.has(word.id);
                                return (
                                  <button
                                    key={word.id}
                                    type="button"
                                    title={`${word.pinyin} — ${word.meaning}`}
                                    onClick={() => handleToggleLineFocusWord(line.id, word.id)}
                                    className={`px-2 py-0.5 rounded-lg text-xs font-hanzi font-bold border transition-colors cursor-pointer ${
                                      selected
                                        ? 'bg-emerald-500 text-white border-emerald-600'
                                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-emerald-50'
                                    }`}
                                  >
                                    {word.hanzi}
                                  </button>
                                );
                              })}
                              {hiddenCount > 0 && (
                                <span className="self-center text-[10px] font-semibold text-slate-400 px-1">
                                  +{hiddenCount} từ khác (gõ từ khóa để lọc)
                                </span>
                              )}
                            </>
                          );
                        })()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {isAdmin && (
                <label className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-indigo-50 border-2 border-indigo-200 text-indigo-800 text-xs font-extrabold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={publishDialogueOnSave}
                    onChange={(e) => setPublishDialogueOnSave(e.target.checked)}
                    className="accent-indigo-600 w-4 h-4"
                  />
                  <ShieldCheck className="w-4 h-4 text-indigo-600" />
                  <span>Phát hành hội thoại này cho tất cả mọi người (Admin)</span>
                </label>
              )}

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  disabled={isSavingDialogue}
                  onClick={closeDialogueModal}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={isSavingDialogue}
                  className="btn-gamified inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 disabled:opacity-60 text-white font-extrabold text-sm border-b-4 border-sky-700 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  {isSavingDialogue ? 'Đang lưu...' : 'Lưu hội thoại'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
