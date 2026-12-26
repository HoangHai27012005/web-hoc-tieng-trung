import React, { useEffect, useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Puzzle, Sparkles } from 'lucide-react';
import {
  findWordsSharingRadical,
  getCharacterRadicalInsights,
} from '../../data/radicalBreakdown';
import { AudioButton } from './AudioButton';
import type { VocabWord } from '../../types';

interface RadicalInsightPanelProps {
  hanzi: string;
  vocabularies: VocabWord[];
  defaultExpanded?: boolean;
  compact?: boolean;
  stopPropagation?: boolean;
}

export const RadicalInsightPanel: React.FC<RadicalInsightPanelProps> = ({
  hanzi,
  vocabularies,
  defaultExpanded = false,
  compact = false,
  stopPropagation = false,
}) => {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [selectedRadical, setSelectedRadical] = useState<string | null>(null);

  const insights = useMemo(() => getCharacterRadicalInsights(hanzi), [hanzi]);

  useEffect(() => {
    setSelectedRadical(null);
  }, [hanzi]);

  const activeInsight = useMemo(
    () =>
      selectedRadical
        ? insights.find((item) => item.radicalSymbol === selectedRadical) ?? null
        : null,
    [insights, selectedRadical],
  );

  const relatedWords = useMemo(() => {
    if (!selectedRadical || !expanded) {
      return [];
    }
    return findWordsSharingRadical(selectedRadical, vocabularies, hanzi, 6);
  }, [selectedRadical, expanded, vocabularies, hanzi]);

  if (insights.length === 0) {
    return null;
  }

  const guardClick = (event: React.MouseEvent<HTMLElement>) => {
    if (stopPropagation) {
      event.stopPropagation();
    }
  };

  const guardKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (stopPropagation) {
      event.stopPropagation();
    }
  };

  const handleTogglePanel = (event: React.MouseEvent<HTMLButtonElement>) => {
    guardClick(event);
    setExpanded((prev) => !prev);
  };

  const handleSelectRadical = (
    event: React.MouseEvent<HTMLButtonElement>,
    radicalSymbol: string,
  ) => {
    guardClick(event);
    setSelectedRadical((prev) => (prev === radicalSymbol ? null : radicalSymbol));
  };

  return (
    <div
      onClick={guardClick}
      onKeyDown={guardKeyDown}
      className={`rounded-2xl border-2 border-slate-200 bg-slate-50/90 text-left overflow-hidden ${
        compact ? 'text-xs' : 'text-sm'
      }`}
    >
      <button
        type="button"
        onClick={handleTogglePanel}
        className={`w-full flex items-center justify-between gap-2 cursor-pointer transition-colors hover:bg-slate-100 ${
          compact ? 'px-3 py-2' : 'px-4 py-3'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`inline-flex items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 border border-emerald-200 shrink-0 ${
              compact ? 'w-6 h-6' : 'w-7 h-7'
            }`}
          >
            <Puzzle size={compact ? 13 : 15} />
          </span>
          <span className="font-extrabold text-slate-800 truncate">
            Chiết tự &amp; Bộ thủ
          </span>
          <span className="px-2 py-0.5 rounded-full bg-white border border-slate-200 text-[11px] font-bold text-slate-500 shrink-0">
            {insights.length} chữ
          </span>
        </div>
        <span className="text-slate-400 shrink-0">
          {expanded ? <ChevronUp size={compact ? 16 : 18} /> : <ChevronDown size={compact ? 16 : 18} />}
        </span>
      </button>

      {expanded && (
        <div
          className={`border-t border-slate-200 bg-white space-y-3 ${
            compact ? 'p-3' : 'p-4'
          }`}
        >
          <div className="space-y-2.5">
            {insights.map((item) => {
              const isSelected = selectedRadical === item.radicalSymbol;
              const radicalDisplayName = item.radicalInfo
                ? `${item.radicalInfo.symbol} · ${item.radicalInfo.viName}`
                : `Bộ ${item.radicalSymbol}`;

              return (
                <div
                  key={item.char}
                  className={`rounded-xl border border-slate-200 bg-slate-50 space-y-1.5 ${
                    compact ? 'p-2.5' : 'p-3'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`font-hanzi font-black text-slate-900 ${
                          compact ? 'text-lg' : 'text-2xl'
                        }`}
                      >
                        {item.char}
                      </span>
                      <span className="text-slate-400 font-bold">=</span>
                      {item.parts.map((part, idx) => (
                        <React.Fragment key={`${item.char}-${part}-${idx}`}>
                          {idx > 0 && (
                            <span className="text-slate-400 font-bold">+</span>
                          )}
                          <span className="font-hanzi font-bold px-1.5 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700">
                            {part}
                          </span>
                        </React.Fragment>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={(event) => handleSelectRadical(event, item.radicalSymbol)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-extrabold transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-emerald-500 text-white border-emerald-600'
                          : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                      }`}
                    >
                      <span className="font-hanzi">{radicalDisplayName}</span>
                    </button>
                  </div>

                  <p className="text-slate-600 font-semibold leading-relaxed">
                    {item.mnemonicVi}
                  </p>
                </div>
              );
            })}
          </div>

          {selectedRadical && (
            <div className="rounded-xl border-2 border-emerald-200 bg-emerald-50/70 p-3 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-0.5">
                  <div className="inline-flex items-center gap-1.5 font-extrabold text-emerald-800">
                    <Sparkles size={13} />
                    <span>
                      Từ cùng bộ{' '}
                      <span className="font-hanzi">{selectedRadical}</span>
                      {activeInsight?.radicalInfo
                        ? ` (${activeInsight.radicalInfo.viName})`
                        : ''}
                    </span>
                  </div>
                  {activeInsight?.radicalInfo && (
                    <p className="text-[11px] font-semibold text-emerald-700">
                      Ý nghĩa gốc: {activeInsight.radicalInfo.originMeaning}
                    </p>
                  )}
                </div>
              </div>

              {relatedWords.length === 0 ? (
                <p className="text-[11px] font-semibold text-slate-500">
                  Chưa tìm thấy thêm từ cùng bộ thủ trong kho hiện tại.
                </p>
              ) : (
                <div
                  className={`grid gap-2 ${
                    compact ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                  }`}
                >
                  {relatedWords.map((word) => (
                    <div
                      key={word.id}
                      onClick={guardClick}
                      className="flex items-center justify-between gap-2 rounded-lg bg-white border border-emerald-200 px-2.5 py-2"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline gap-1.5">
                          <span className="font-hanzi font-black text-slate-900 text-sm">
                            {word.hanzi}
                          </span>
                          <span className="text-[11px] font-bold text-sky-600 truncate">
                            {word.pinyin}
                          </span>
                        </div>
                        <p className="text-[11px] font-semibold text-slate-500 truncate">
                          {word.meaning}
                        </p>
                      </div>
                      <AudioButton
                        text={word.hanzi}
                        audioPath={word.audioPath}
                        size="sm"
                        variant="subtle"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {!selectedRadical && (
            <p className="text-[11px] font-semibold text-slate-400 text-center">
              Chạm vào nhãn bộ thủ màu xanh để xem các từ cùng bộ trong kho.
            </p>
          )}
        </div>
      )}
    </div>
  );
};
