import React from 'react';
import { Flame, Check, Sparkles, Gamepad2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

function getLastSevenDays(): { dateKey: string; dayLabel: string }[] {
  const days: { dateKey: string; dayLabel: string }[] = [];
  const labels = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const today = new Date();
  for (let offset = 6; offset >= 0; offset -= 1) {
    const d = new Date(today);
    d.setDate(today.getDate() - offset);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    days.push({
      dateKey: `${year}-${month}-${day}`,
      dayLabel: labels[d.getDay()],
    });
  }
  return days;
}

export const DailyCheckInModal: React.FC = () => {
  const { checkInModal, dismissCheckInModal, progress, openConversation, isAdmin } = useApp();

  const hasSeenTutorial = (() => {
    try {
      return window.localStorage.getItem('hanziquest_tutorial_seen_v1') === '1';
    } catch {
      return true;
    }
  })();

  if (!checkInModal || isAdmin || (!hasSeenTutorial && checkInModal.streakDays <= 1)) {
    return null;
  }

  const lastSevenDays = getLastSevenDays();
  const historySet = new Set(progress.checkInHistory);
  const todayKey = lastSevenDays[lastSevenDays.length - 1]?.dateKey;

  const handlePlayTodayRoleplay = () => {
    openConversation('roleplay');
    dismissCheckInModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
      <div className="w-full max-w-md bg-white rounded-3xl border-2 border-slate-200 shadow-2xl overflow-hidden">
        <div className="bg-gradient-to-br from-amber-400 via-orange-400 to-rose-500 p-6 text-center text-white relative">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-extrabold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Điểm danh hằng ngày
          </div>

          <div className="w-20 h-20 mx-auto rounded-3xl bg-white/20 border-2 border-white/40 flex items-center justify-center mb-3 shadow-inner">
            <Flame className="w-12 h-12 fill-amber-200 text-white" />
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight">
            {checkInModal.streakDays} ngày liên tiếp!
          </h2>
          <p className="text-sm font-semibold text-amber-50 mt-1">
            Tuyệt vời! Duy trì thói quen học tiếng Trung mỗi ngày nhé.
          </p>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400 text-center mb-3">
              Chuỗi 7 ngày gần nhất
            </p>
            <div className="grid grid-cols-7 gap-2">
              {lastSevenDays.map((day) => {
                const isChecked = historySet.has(day.dateKey) || day.dateKey === todayKey;
                const isToday = day.dateKey === todayKey;
                return (
                  <div key={day.dateKey} className="flex flex-col items-center gap-1.5">
                    <span
                      className={`text-xs font-bold ${
                        isToday ? 'text-emerald-600' : 'text-slate-400'
                      }`}
                    >
                      {day.dayLabel}
                    </span>
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center border-2 transition-all ${
                        isChecked
                          ? 'bg-emerald-500 border-emerald-600 text-white shadow-xs'
                          : 'bg-slate-100 border-slate-200 text-slate-300'
                      } ${isToday ? 'ring-2 ring-amber-400 ring-offset-1' : ''}`}
                    >
                      {isChecked ? <Check className="w-4 h-4 stroke-[3]" /> : null}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={handlePlayTodayRoleplay}
              className="btn-gamified w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-fuchsia-500 hover:bg-fuchsia-600 text-white font-extrabold text-base border-b-4 border-fuchsia-700 cursor-pointer"
            >
              <Gamepad2 className="w-5 h-5" />
              <span>Chơi nhập vai hôm nay</span>
            </button>

            <button
              type="button"
              onClick={dismissCheckInModal}
              className="btn-gamified w-full py-3.5 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-base border-b-4 border-emerald-700 cursor-pointer"
            >
              Bắt đầu học ngay!
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
