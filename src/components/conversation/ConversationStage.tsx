import React, { useState } from 'react';
import { ChevronDown, ChevronUp, MapPin, Mic2 } from 'lucide-react';
import type { SceneVisualConfig } from '../../data/sceneVisuals';

interface ConversationStageProps {
  visuals: SceneVisualConfig;
  settingText: string;
  partnerName: string;
  partnerRole: string;
  learnerName?: string;
  learnerRole: string;
  activeSpeaker: 'partner' | 'learner' | null;
  statusHint?: string;
}

export const ConversationStage: React.FC<ConversationStageProps> = ({
  visuals,
  settingText,
  partnerName,
  partnerRole,
  learnerName = 'Bạn',
  learnerRole,
  activeSpeaker,
  statusHint,
}) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="rounded-3xl overflow-hidden border-2 border-slate-200 bg-slate-900 shadow-sm relative">
      <div
        className={`relative w-full transition-all duration-300 ${
          collapsed ? 'h-14' : 'h-44 sm:h-56'
        }`}
      >
        <img
              loading="lazy"
              decoding="async"
          src={visuals.sceneImage}
          alt={visuals.sceneLabel}
          className="w-full h-full object-cover object-center"
        />
        <div
          className={`absolute inset-0 bg-gradient-to-t ${visuals.accentGradient}`}
        />
        <div className="absolute inset-0 bg-slate-950/20" />

        <div className="absolute top-3 inset-x-3 flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1 min-w-0">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/70 backdrop-blur-sm text-white text-[11px] font-extrabold w-fit max-w-full">
              <MapPin className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span className="truncate">{visuals.sceneLabel}</span>
            </span>
            {!collapsed && settingText ? (
              <p className="text-[11px] sm:text-xs font-semibold text-white/95 drop-shadow-sm line-clamp-1 max-w-md pl-1">
                {settingText}
              </p>
            ) : null}
          </div>

          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/90 hover:bg-white text-slate-800 text-[11px] font-extrabold shadow-sm cursor-pointer shrink-0 transition-colors"
            title={collapsed ? 'Mở khung cảnh' : 'Thu gọn khung cảnh'}
          >
            {collapsed ? (
              <>
                <ChevronDown className="w-3.5 h-3.5" />
                <span>Hiện cảnh</span>
              </>
            ) : (
              <>
                <ChevronUp className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Thu gọn</span>
              </>
            )}
          </button>
        </div>

        {!collapsed && (
          <div className="absolute bottom-3 inset-x-3 sm:inset-x-5 flex items-end justify-between gap-3">
            <div
              className={`flex items-center gap-2.5 px-2.5 py-2 sm:px-3 rounded-2xl backdrop-blur-md transition-all duration-300 max-w-[46%] ${
                activeSpeaker === 'partner'
                  ? 'bg-white/95 ring-4 ring-amber-400 scale-[1.03] shadow-lg'
                  : 'bg-white/80 opacity-90'
              }`}
            >
              <div className="relative shrink-0">
                <img
              loading="lazy"
              decoding="async"
                  src={visuals.partnerAvatar}
                  alt={partnerName}
                  className="w-11 h-11 sm:w-14 sm:h-14 rounded-2xl object-cover border-2 border-white shadow-sm"
                />
                {activeSpeaker === 'partner' && (
                  <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-amber-400 text-slate-900 flex items-center justify-center shadow animate-pulse">
                    <Mic2 className="w-3 h-3" />
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-extrabold text-slate-900 truncate">
                  {partnerName}
                </p>
                <p className="text-[10px] sm:text-xs font-bold text-slate-500 truncate">
                  {partnerRole}
                </p>
              </div>
            </div>

            {statusHint ? (
              <div className="hidden md:flex items-center px-3 py-1 rounded-full bg-slate-900/70 backdrop-blur-sm text-white text-xs font-bold mb-1">
                {statusHint}
              </div>
            ) : null}

            <div
              className={`flex items-center flex-row-reverse text-right gap-2.5 px-2.5 py-2 sm:px-3 rounded-2xl backdrop-blur-md transition-all duration-300 max-w-[46%] ${
                activeSpeaker === 'learner'
                  ? 'bg-white/95 ring-4 ring-emerald-400 scale-[1.03] shadow-lg'
                  : 'bg-white/80 opacity-90'
              }`}
            >
              <div className="relative shrink-0">
                <img
              loading="lazy"
              decoding="async"
                  src={visuals.learnerAvatar}
                  alt={learnerName}
                  className="w-11 h-11 sm:w-14 sm:h-14 rounded-2xl object-cover border-2 border-white shadow-sm"
                />
                {activeSpeaker === 'learner' && (
                  <span className="absolute -bottom-1 -left-1 w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow animate-pulse">
                    <Mic2 className="w-3 h-3" />
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-extrabold text-slate-900 truncate">
                  {learnerName}
                </p>
                <p className="text-[10px] sm:text-xs font-bold text-slate-500 truncate">
                  {learnerRole}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
