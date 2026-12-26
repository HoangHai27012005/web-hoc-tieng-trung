import React, { useMemo, useState } from 'react';
import {
  Search,
  CheckCircle2,
  BookOpen,
  MessageSquare,
  Sparkles,
  ArrowRight,
  SlidersHorizontal,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { resolveScenarioVisuals } from '../../data/sceneVisuals';
import { ScenarioIcon } from '../common/ScenarioIcon';
import type { HskLevel } from '../../types';

type DifficultyFilter = 'ALL' | HskLevel;

const LEVEL_SECTIONS: { level: HskLevel; title: string; subtitle: string; badgeClass: string }[] = [
  {
    level: 'HSK1',
    title: 'Cấp độ HSK 1 — Sơ cấp nhập môn',
    subtitle: 'Giao tiếp cơ bản, chào hỏi, gọi đồ uống và các mẫu câu nền tảng',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  },
  {
    level: 'HSK2',
    title: 'Cấp độ HSK 2 — Giao tiếp hàng ngày',
    subtitle: 'Mua sắm, gọi món nhà hàng và xử lý tình huống sinh hoạt phổ biến',
    badgeClass: 'bg-sky-100 text-sky-800 border-sky-200',
  },
  {
    level: 'HSK3',
    title: 'Cấp độ HSK 3 — Trung cấp thực tế',
    subtitle: 'Di chuyển, hỏi đường, tàu điện ngầm và hội thoại mở rộng',
    badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
  },
  {
    level: 'HSK4',
    title: 'Cấp độ HSK 4 — Giao tiếp nâng cao',
    subtitle: 'Chủ đề công việc, học thuật và diễn đạt tự nhiên',
    badgeClass: 'bg-violet-100 text-violet-800 border-violet-200',
  },
  {
    level: 'HSK5',
    title: 'Cấp độ HSK 5 — Trung cao cấp',
    subtitle: 'Thảo luận chuyên sâu, tin tức và bối cảnh xã hội phong phú',
    badgeClass: 'bg-fuchsia-100 text-fuchsia-800 border-fuchsia-200',
  },
  {
    level: 'HSK6',
    title: 'Cấp độ HSK 6 — Cao cấp',
    subtitle: 'Diễn đạt học thuật, phản biện và sắc thái ngôn ngữ tinh tế',
    badgeClass: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  },
  {
    level: 'Custom',
    title: 'Bài hội thoại tự tạo (Custom)',
    subtitle: 'Các tình huống do chính bạn biên soạn hoặc nhập từ tài liệu',
    badgeClass: 'bg-rose-100 text-rose-800 border-rose-200',
  },
];

const DIFFICULTY_FILTERS: { value: DifficultyFilter; label: string }[] = [
  { value: 'ALL', label: 'Tất cả' },
  { value: 'HSK1', label: 'HSK 1' },
  { value: 'HSK2', label: 'HSK 2' },
  { value: 'HSK3', label: 'HSK 3' },
  { value: 'HSK4', label: 'HSK 4' },
  { value: 'HSK5', label: 'HSK 5' },
  { value: 'HSK6', label: 'HSK 6' },
  { value: 'Custom', label: 'Tự tạo' },
];

const LEVEL_BADGE_STYLES: Record<HskLevel, string> = {
  HSK1: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  HSK2: 'bg-sky-100 text-sky-800 border-sky-200',
  HSK3: 'bg-amber-100 text-amber-800 border-amber-200',
  HSK4: 'bg-violet-100 text-violet-800 border-violet-200',
  HSK5: 'bg-fuchsia-100 text-fuchsia-800 border-fuchsia-200',
  HSK6: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  Custom: 'bg-rose-100 text-rose-800 border-rose-200',
};

const ACCENT_CARD_STYLES: Record<string, { header: string; iconBg: string; border: string }> = {
  emerald: {
    header: 'from-emerald-500 to-teal-500',
    iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    border: 'hover:border-emerald-400',
  },
  sky: {
    header: 'from-sky-500 to-blue-500',
    iconBg: 'bg-sky-50 text-sky-600 border-sky-200',
    border: 'hover:border-sky-400',
  },
  amber: {
    header: 'from-amber-500 to-orange-500',
    iconBg: 'bg-amber-50 text-amber-600 border-amber-200',
    border: 'hover:border-amber-400',
  },
  violet: {
    header: 'from-violet-500 to-purple-500',
    iconBg: 'bg-violet-50 text-violet-600 border-violet-200',
    border: 'hover:border-violet-400',
  },
  rose: {
    header: 'from-rose-500 to-pink-500',
    iconBg: 'bg-rose-50 text-rose-600 border-rose-200',
    border: 'hover:border-rose-400',
  },
};

function getAccentStyle(accentColor: string) {
  const normalized = accentColor.toLowerCase();
  for (const key of Object.keys(ACCENT_CARD_STYLES)) {
    if (normalized.includes(key)) {
      return ACCENT_CARD_STYLES[key];
    }
  }
  return ACCENT_CARD_STYLES.emerald;
}

export const DialogueListView: React.FC = () => {
  const { dialogues, progress, setSelectedScenarioId } = useApp();
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyFilter>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDialogues = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return dialogues.filter((scenario) => {
      const matchesDifficulty =
        selectedDifficulty === 'ALL' || scenario.difficulty === selectedDifficulty;
      if (!matchesDifficulty) {
        return false;
      }
      if (!query) {
        return true;
      }
      const inMeta =
        scenario.title.toLowerCase().includes(query) ||
        scenario.subtitle.toLowerCase().includes(query) ||
        scenario.description.toLowerCase().includes(query) ||
        scenario.category.toLowerCase().includes(query);
      if (inMeta) {
        return true;
      }
      return scenario.lines.some(
        (line) =>
          line.hanzi.toLowerCase().includes(query) ||
          line.pinyin.toLowerCase().includes(query) ||
          line.translation.toLowerCase().includes(query),
      );
    });
  }, [dialogues, selectedDifficulty, searchQuery]);

  const countByDifficulty = useMemo(() => {
    const counts: Record<DifficultyFilter, number> = {
      ALL: dialogues.length,
      HSK1: 0,
      HSK2: 0,
      HSK3: 0,
      HSK4: 0,
      HSK5: 0,
      HSK6: 0,
      Custom: 0,
    };
    for (const scenario of dialogues) {
      counts[scenario.difficulty] = (counts[scenario.difficulty] ?? 0) + 1;
    }
    return counts;
  }, [dialogues]);

  const groupedByLevel = useMemo(() => {
    return LEVEL_SECTIONS.map((section) => ({
      ...section,
      items: filteredDialogues.filter((scenario) => scenario.difficulty === section.level),
    })).filter((group) => group.items.length > 0);
  }, [filteredDialogues]);

  const completedCount = useMemo(
    () =>
      dialogues.filter((scenario) => progress.completedDialogueIds.includes(scenario.id)).length,
    [dialogues, progress.completedDialogueIds],
  );

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-500 rounded-2xl p-6 text-white shadow-md border-b-4 border-emerald-700">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-xs px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider mb-2">
              <Sparkles size={14} />
              <span>Học qua ngữ cảnh thực tế</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black tracking-tight">
              Thư viện Hội thoại Giao tiếp
            </h1>
            <p className="text-emerald-50 text-sm md:text-base mt-1 font-medium">
              Nhấn vào từng từ được gạch chân trong bài để tra nghĩa, nghe phát âm và học sâu với AI.
            </p>
          </div>
          <div className="bg-white/15 backdrop-blur-xs rounded-2xl px-5 py-3 border border-white/25 shrink-0">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-100">
              Tiến độ hoàn thành
            </div>
            <div className="text-2xl font-black mt-0.5">
              {completedCount} / {dialogues.length} bài
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-4 border-2 border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row gap-3 md:items-center">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Tìm kiếm tình huống, chủ đề, chữ Hán hoặc Pinyin..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none text-sm font-semibold text-slate-700 bg-slate-50 focus:bg-white transition-colors"
            />
          </div>
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500 shrink-0">
            <SlidersHorizontal size={15} />
            <span>Hiển thị {filteredDialogues.length} tình huống</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {DIFFICULTY_FILTERS.map((filter) => {
            const isActive = selectedDifficulty === filter.value;
            const count = countByDifficulty[filter.value];
            return (
              <button
                key={filter.value}
                type="button"
                onClick={() => setSelectedDifficulty(filter.value)}
                className={`btn-gamified inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-sm font-extrabold border-2 cursor-pointer ${
                  isActive
                    ? 'bg-emerald-500 text-white border-emerald-600 border-b-4 shadow-xs'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <span>{filter.label}</span>
                <span
                  className={`text-xs px-1.5 py-0.5 rounded-md ${
                    isActive ? 'bg-white/25 text-white' : 'bg-slate-200/80 text-slate-600'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {filteredDialogues.length === 0 ? (
        <div className="bg-white rounded-2xl border-2 border-dashed border-slate-300 p-10 text-center space-y-3">
          <div className="text-4xl">🔍</div>
          <h3 className="text-lg font-extrabold text-slate-800">
            Không tìm thấy bài hội thoại phù hợp
          </h3>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Thử đổi bộ lọc cấp độ HSK hoặc xóa từ khóa tìm kiếm để xem toàn bộ kho tình huống.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedDifficulty('ALL');
              setSearchQuery('');
            }}
            className="btn-gamified inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-extrabold text-sm border-b-4 border-emerald-700 cursor-pointer"
          >
            Đặt lại bộ lọc
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {groupedByLevel.map((group) => {
            const groupDone = group.items.filter((s) =>
              progress.completedDialogueIds.includes(s.id),
            ).length;
            return (
              <section key={group.level} className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b-2 border-slate-200">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`px-2.5 py-0.5 rounded-lg text-xs font-black border ${group.badgeClass}`}
                      >
                        {group.level}
                      </span>
                      <h2 className="text-lg font-black text-slate-800">{group.title}</h2>
                    </div>
                    <p className="text-xs font-semibold text-slate-500 mt-0.5">{group.subtitle}</p>
                  </div>
                  <span className="text-xs font-extrabold px-3 py-1 rounded-xl bg-slate-100 text-slate-600">
                    Hoàn thành {groupDone}/{group.items.length} bài
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {group.items.map((scenario) => {
                    const isCompleted = progress.completedDialogueIds.includes(scenario.id);
                    const accent = getAccentStyle(scenario.accentColor);
                    const levelClass = LEVEL_BADGE_STYLES[scenario.difficulty];
                    const visuals = resolveScenarioVisuals({
                      id: scenario.id,
                      title: scenario.title,
                      category: scenario.category,
                    });

                    return (
                      <button
                        key={scenario.id}
                        type="button"
                        onClick={() => setSelectedScenarioId(scenario.id)}
                        className={`group text-left bg-white rounded-2xl border-2 border-slate-200 border-b-4 ${accent.border} overflow-hidden shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col`}
                      >
                        <div className="relative h-32 w-full overflow-hidden bg-slate-100">
                          <img
              loading="lazy"
              decoding="async"
                            src={visuals.sceneImage}
                            alt={visuals.sceneLabel}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className={`absolute inset-0 bg-gradient-to-t ${visuals.accentGradient}`} />
                          <div className="absolute top-2.5 right-2.5 flex flex-wrap items-center justify-end gap-1.5">
                            <span
                              className={`px-2.5 py-0.5 rounded-lg text-xs font-extrabold border shadow-xs backdrop-blur-sm ${levelClass}`}
                            >
                              {scenario.difficulty}
                            </span>
                            {isCompleted && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-xs font-extrabold bg-emerald-500 text-white shadow-xs">
                                <CheckCircle2 size={13} />
                                <span>Đã xong</span>
                              </span>
                            )}
                          </div>
                          <div className="absolute bottom-2 left-3 flex items-center gap-2">
                            <img
              loading="lazy"
              decoding="async"
                              src={visuals.partnerAvatar}
                              alt={scenario.title}
                              className="w-9 h-9 rounded-xl object-cover border-2 border-white shadow-sm"
                            />
                            <span className="text-[11px] font-extrabold text-white drop-shadow-sm">
                              {visuals.sceneLabel}
                            </span>
                          </div>
                        </div>
                        <div className="p-5 flex-1 flex flex-col">
                          <div className="flex items-center gap-2 mb-2">
                            <div
                              className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 ${accent.iconBg}`}
                            >
                              <ScenarioIcon icon={scenario.icon} className="w-4 h-4" />
                            </div>
                            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400 truncate">
                              {scenario.category}
                            </span>
                          </div>
                          <h3 className="text-lg font-black text-slate-800 group-hover:text-emerald-700 transition-colors leading-snug">
                            {scenario.title}
                          </h3>
                          <p className="font-hanzi text-sm font-bold text-emerald-600 mt-0.5">
                            {scenario.subtitle}
                          </p>
                          <p className="text-sm text-slate-500 mt-2 line-clamp-2 flex-1">
                            {scenario.description}
                          </p>

                          <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-500">
                            <div className="flex items-center gap-3">
                              <span className="inline-flex items-center gap-1">
                                <MessageSquare size={14} className="text-sky-500" />
                                <span>{scenario.lines.length} câu</span>
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <BookOpen size={14} className="text-amber-500" />
                                <span>{scenario.vocabularyIds.length} từ vựng</span>
                              </span>
                            </div>
                            <span className="inline-flex items-center gap-1 text-emerald-600 font-extrabold group-hover:translate-x-0.5 transition-transform">
                              <span>{isCompleted ? 'Ôn lại' : 'Bắt đầu'}</span>
                              <ArrowRight size={14} />
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};
