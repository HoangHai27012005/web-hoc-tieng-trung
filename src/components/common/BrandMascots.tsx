import React, { useEffect, useId, useRef, useState } from 'react';

export interface CatMascotLogoProps {
  size?: number;
  mood?: 'happy' | 'study' | 'celebrate';
  className?: string;
}

export const CatMascotLogo: React.FC<CatMascotLogoProps> = ({
  size = 40,
  mood = 'happy',
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const furGradId = `cat-fur-${uid}`;
  const earGradId = `cat-ear-${uid}`;
  const collarGradId = `cat-collar-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Mascot mèo Tiểu meo meo"
    >
      <defs>
        <linearGradient id={furGradId} x1="12" y1="8" x2="52" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fffdf9" />
          <stop offset="100%" stopColor="#fef3c7" />
        </linearGradient>
        <linearGradient id={earGradId} x1="16" y1="10" x2="26" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fda4af" />
          <stop offset="100%" stopColor="#fb7185" />
        </linearGradient>
        <linearGradient id={collarGradId} x1="18" y1="50" x2="46" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#0d9488" />
        </linearGradient>
      </defs>

      {mood === 'celebrate' && (
        <g>
          <path
            d="M8 15L9.5 11.5L11 15L14.5 16.5L11 18L9.5 21.5L8 18L4.5 16.5L8 15Z"
            fill="#fbbf24"
          />
          <path
            d="M55 11L56.2 8.2L57.4 11L60.2 12.2L57.4 13.4L56.2 16.2L55 13.4L52.2 12.2L55 11Z"
            fill="#f472b6"
          />
        </g>
      )}

      <path
        d="M14 28L12.5 11.5C12.3 9.2 14.8 7.7 16.8 8.9L28 15.8L14 28Z"
        fill={`url(#${furGradId})`}
        stroke="#334155"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M16.4 23.4L15.6 13.8L23.5 18.4L16.4 23.4Z"
        fill={`url(#${earGradId})`}
      />

      <path
        d="M50 28L51.5 11.5C51.7 9.2 49.2 7.7 47.2 8.9L36 15.8L50 28Z"
        fill={`url(#${furGradId})`}
        stroke="#334155"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M47.6 23.4L48.4 13.8L40.5 18.4L47.6 23.4Z"
        fill={`url(#${earGradId})`}
      />

      <ellipse
        cx="32"
        cy="35"
        rx="21.5"
        ry="19"
        fill={`url(#${furGradId})`}
        stroke="#334155"
        strokeWidth="2.4"
      />

      <path
        d="M32 16.5V22.5M26.5 17.5L28 22.5M37.5 17.5L36 22.5"
        stroke="#f59e0b"
        strokeWidth="2.3"
        strokeLinecap="round"
      />

      <ellipse cx="18.5" cy="39.5" rx="4.2" ry="2.6" fill="#fda4af" fillOpacity="0.72" />
      <ellipse cx="45.5" cy="39.5" rx="4.2" ry="2.6" fill="#fda4af" fillOpacity="0.72" />

      {mood === 'celebrate' ? (
        <g stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" fill="none">
          <path d="M19.5 34.5C21 31.5 24.5 31.5 26 34.5" />
          <path d="M38 34.5C39.5 31.5 43 31.5 44.5 34.5" />
        </g>
      ) : (
        <g>
          <circle cx="22.8" cy="33.8" r="3.4" fill="#1e293b" />
          <circle cx="21.7" cy="32.5" r="1.25" fill="#ffffff" />
          <circle cx="24" cy="35" r="0.65" fill="#ffffff" />

          <circle cx="41.2" cy="33.8" r="3.4" fill="#1e293b" />
          <circle cx="40.1" cy="32.5" r="1.25" fill="#ffffff" />
          <circle cx="42.4" cy="35" r="0.65" fill="#ffffff" />
        </g>
      )}

      {mood === 'study' && (
        <g>
          <circle
            cx="22.8"
            cy="33.8"
            r="6.2"
            fill="#bae6fd"
            fillOpacity="0.22"
            stroke="#0f766e"
            strokeWidth="2"
          />
          <circle
            cx="41.2"
            cy="33.8"
            r="6.2"
            fill="#bae6fd"
            fillOpacity="0.22"
            stroke="#0f766e"
            strokeWidth="2"
          />
          <path d="M29 33.8H35" stroke="#0f766e" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      <path
        d="M30 37.2C30 36.4 30.8 35.9 32 35.9C33.2 35.9 34 36.4 34 37.2C34 38.1 32.8 39 32 39C31.2 39 30 38.1 30 37.2Z"
        fill="#fb7185"
      />
      <path
        d="M27.2 41.2C28.4 43 30.6 42.9 32 41.2C33.4 42.9 35.6 43 36.8 41.2"
        stroke="#334155"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <g stroke="#475569" strokeWidth="1.7" strokeLinecap="round">
        <path d="M9.5 34.5L16.5 35.8" />
        <path d="M8.5 39L16 39" />
        <path d="M10.5 43.2L16.8 41.8" />

        <path d="M54.5 34.5L47.5 35.8" />
        <path d="M55.5 39L48 39" />
        <path d="M53.5 43.2L47.2 41.8" />
      </g>

      <path
        d="M20.5 51.8C24.2 54.4 39.8 54.4 43.5 51.8"
        stroke={`url(#${collarGradId})`}
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <circle cx="32" cy="54.2" r="3.4" fill="#fbbf24" stroke="#b45309" strokeWidth="1.4" />
      <circle cx="32" cy="54.8" r="0.9" fill="#b45309" />
    </svg>
  );
};

export const CatPawAccent: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 48 48"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <ellipse cx="14" cy="18" rx="4" ry="5.5" transform="rotate(-18 14 18)" />
    <ellipse cx="24" cy="13.5" rx="4.2" ry="5.8" />
    <ellipse cx="34" cy="18" rx="4" ry="5.5" transform="rotate(18 34 18)" />
    <path d="M14 31C14 25.5 18.6 22 24 22C29.4 22 34 25.5 34 31C34 35.2 30.6 37.5 27.2 37.5C25.7 37.5 24.8 36.8 24 36.8C23.2 36.8 22.3 37.5 20.8 37.5C17.4 37.5 14 35.2 14 31Z" />
  </svg>
);

const CRAB_CHEERS = [
  'Cua nhỏ cổ vũ bạn! Ôn thêm 5 phút nhé!',
  'Meo meo & Cua đỏ chúc bạn giữ chuỗi thật dài!',
  'Kẹp chặt từ vựng hôm nay, đừng để tuột nhé!',
  'Mỗi ngày một chút, HSK nằm gọn trong tầm tay!',
  'Bạn chăm chỉ quá! Cua nhỏ thả tim nè!',
];

export const CrabCornerLogo: React.FC = () => {
  const uid = useId().replace(/:/g, '');
  const shellGradId = `crab-shell-${uid}`;
  const [cheerIndex, setCheerIndex] = useState(0);
  const [showBubble, setShowBubble] = useState(false);
  const [isPopping, setIsPopping] = useState(false);
  const hideTimerRef = useRef<number | null>(null);
  const popTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
      }
      if (popTimerRef.current !== null) {
        window.clearTimeout(popTimerRef.current);
      }
    };
  }, []);

  const handleClick = () => {
    setCheerIndex((prev) => (prev + 1) % CRAB_CHEERS.length);
    setShowBubble(true);
    setIsPopping(true);

    if (popTimerRef.current !== null) {
      window.clearTimeout(popTimerRef.current);
    }
    popTimerRef.current = window.setTimeout(() => {
      setIsPopping(false);
    }, 450);

    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
    }
    hideTimerRef.current = window.setTimeout(() => {
      setShowBubble(false);
    }, 3000);
  };

  return (
    <div className="fixed right-3 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] lg:right-4 lg:bottom-4 z-30 flex items-end justify-end pointer-events-none">
      {showBubble && (
        <div
          role="status"
          aria-live="polite"
          className="crab-bubble pointer-events-auto mr-2.5 mb-1 max-w-[210px] sm:max-w-[240px] px-3 py-2 rounded-2xl rounded-br-sm bg-white border-2 border-rose-200 text-slate-800 text-xs font-extrabold leading-snug shadow-lg"
        >
          {CRAB_CHEERS[cheerIndex]}
        </div>
      )}

      <button
        type="button"
        onClick={handleClick}
        aria-label="Logo con cua cổ vũ học tập"
        title="Bấm vào cua nhỏ để nhận lời cổ vũ"
        className={`crab-corner-btn pointer-events-auto w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/95 hover:bg-rose-50 border-2 border-rose-200 hover:border-rose-300 shadow-lg flex items-center justify-center cursor-pointer transition-transform ${
          isPopping ? 'crab-wiggle-active' : ''
        }`}
      >
        <svg
          width={34}
          height={34}
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={shellGradId} x1="16" y1="24" x2="48" y2="50" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#fb7185" />
              <stop offset="55%" stopColor="#f43f5e" />
              <stop offset="100%" stopColor="#e11d48" />
            </linearGradient>
          </defs>

          <g stroke="#e11d48" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 38C10 38.5 7 41.5 6 45" />
            <path d="M17 43C11.5 44.5 9 47.5 8.5 51.5" />
            <path d="M20 47.5C15.5 49.5 14 52.5 14.5 56" />

            <path d="M48 38C54 38.5 57 41.5 58 45" />
            <path d="M47 43C52.5 44.5 55 47.5 55.5 51.5" />
            <path d="M44 47.5C48.5 49.5 50 52.5 49.5 56" />
          </g>

          <path
            d="M19 32C14 29 11 25 12 20"
            stroke="#e11d48"
            strokeWidth="3.8"
            strokeLinecap="round"
          />
          <path
            d="M45 32C50 29 53 25 52 20"
            stroke="#e11d48"
            strokeWidth="3.8"
            strokeLinecap="round"
          />

          <path
            d="M12.5 22C7 20.5 5.5 14 9 10.5C11.5 8 15 9.5 14.2 13.2L11.8 14.8L15.4 15.6C17.8 16.4 17.5 21.8 12.5 22Z"
            fill="#f43f5e"
            stroke="#be123c"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M51.5 22C57 20.5 58.5 14 55 10.5C52.5 8 49 9.5 49.8 13.2L52.2 14.8L48.6 15.6C46.2 16.4 46.5 21.8 51.5 22Z"
            fill="#f43f5e"
            stroke="#be123c"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />

          <path d="M25 27L23.5 21" stroke="#e11d48" strokeWidth="3" strokeLinecap="round" />
          <path d="M39 27L40.5 21" stroke="#e11d48" strokeWidth="3" strokeLinecap="round" />

          <circle cx="23.2" cy="19.2" r="4.6" fill="#ffffff" stroke="#be123c" strokeWidth="1.8" />
          <circle cx="24" cy="19.2" r="2.2" fill="#0f172a" />
          <circle cx="23.2" cy="18.2" r="0.85" fill="#ffffff" />

          <circle cx="40.8" cy="19.2" r="4.6" fill="#ffffff" stroke="#be123c" strokeWidth="1.8" />
          <circle cx="40" cy="19.2" r="2.2" fill="#0f172a" />
          <circle cx="39.2" cy="18.2" r="0.85" fill="#ffffff" />

          <ellipse
            cx="32"
            cy="38.5"
            rx="17.5"
            ry="13"
            fill={`url(#${shellGradId})`}
            stroke="#be123c"
            strokeWidth="2"
          />
          <ellipse cx="26.5" cy="31.5" rx="5.5" ry="2.4" fill="#fecdd3" fillOpacity="0.45" />

          <ellipse cx="22.5" cy="40.5" rx="3" ry="1.8" fill="#fda4af" fillOpacity="0.85" />
          <ellipse cx="41.5" cy="40.5" rx="3" ry="1.8" fill="#fda4af" fillOpacity="0.85" />

          <path
            d="M27 40.5C28.8 43.2 35.2 43.2 37 40.5"
            stroke="#fff1f2"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </div>
  );
};
