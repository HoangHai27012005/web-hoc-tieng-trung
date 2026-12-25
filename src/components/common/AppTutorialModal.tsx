import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  FileUp,
  FolderKanban,
  Languages,
  Layers,
  MessageSquare,
  Settings,
  Shield,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { ActiveTab } from '../../types';

export const TUTORIAL_STORAGE_KEY = 'hanziquest_tutorial_seen_v1';
export const OPEN_TUTORIAL_EVENT = 'hanziquest:open-tutorial';

interface TutorialStep {
  id: string;
  title: string;
  description: string;
  highlights: string[];
  targetTab: ActiveTab;
  actionLabel: string;
  gradientClass: string;
  badgeClass: string;
  icon: React.ComponentType<{ className?: string }>;
}

const LEARNER_STEPS: TutorialStep[] = [
  {
    id: 'rules',
    title: 'Nền tảng trước HSK 1 & Quy tắc đọc',
    description:
      'Làm quen từ con số 0 với phát âm chuẩn, cách ghép âm, nét viết cơ bản và quy tắc biến điệu khi nói tự nhiên.',
    highlights: [
      '21 thanh mẫu, 36 vận mẫu và cách ghép âm chuẩn kèm ví dụ nghe ngay.',
      '4 thanh điệu, thanh nhẹ và quy tắc đặt dấu thanh chính xác.',
      'Các nét cơ bản, quy tắc thuận bút và biến điệu 一, 不, thanh 3.',
    ],
    targetTab: 'rules',
    actionLabel: 'Mở thử Quy tắc đọc',
    gradientClass: 'from-cyan-500 via-sky-500 to-blue-600',
    badgeClass: 'bg-cyan-50 text-cyan-700 border-cyan-200',
    icon: Languages,
  },
  {
    id: 'roadmap',
    title: 'Lộ trình HSK 3.0 theo từng ngày',
    description:
      'Học bài bản theo từng chặng ngắn gọn mỗi ngày, kết hợp từ vựng, ngữ pháp trọng tâm và kiểm tra cuối chặng.',
    highlights: [
      'Chia sẵn bài học theo cấp HSK 3.0 để bạn không bị ngợp.',
      'Mỗi ngày gồm từ mới, mẫu câu dễ nhớ và bài luyện nhanh.',
      'Đặt ngày thi mục tiêu ở trang Tổng quan để theo dõi tiến độ.',
    ],
    targetTab: 'roadmap',
    actionLabel: 'Mở thử Lộ trình',
    gradientClass: 'from-emerald-500 via-teal-500 to-cyan-600',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    icon: Compass,
  },
  {
    id: 'conversation',
    title: 'Giao tiếp thực chiến',
    description:
      'Luyện phản xạ nghe nói qua các tình huống đời sống như gọi trà sữa, mua sắm, hỏi đường hay đi tàu điện ngầm.',
    highlights: [
      'Chế độ đóng vai giúp bạn chọn câu trả lời tự nhiên nhất kèm góp ý.',
      'Hội thoại theo bài có thể bật tắt phiên âm và nghe từng câu.',
      'Chạm vào từ gạch chân để xem nghĩa và lưu nhanh vào sổ ôn tập.',
    ],
    targetTab: 'conversation',
    actionLabel: 'Mở thử Giao tiếp',
    gradientClass: 'from-fuchsia-500 via-pink-500 to-rose-500',
    badgeClass: 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200',
    icon: MessageSquare,
  },
  {
    id: 'flashcards',
    title: 'Ghi nhớ dài lâu với SRS & Luyện viết',
    description:
      'Ôn từ vựng đúng thời điểm sắp quên bằng thẻ lật thông minh, kết hợp tập viết chữ Hán và nghe chép chính tả.',
    highlights: [
      'Chỉ cần 2 nút Quên và Nhớ để hệ thống tự tính lịch ôn lại tối ưu.',
      'Nhớ nhanh mặt chữ, cách đọc và ví dụ thực tế ngay trên thẻ.',
      'Sang mục Luyện viết để tập nét theo ô vuông chuẩn và viết chính tả.',
    ],
    targetTab: 'flashcards',
    actionLabel: 'Mở thử Flashcard',
    gradientClass: 'from-amber-500 via-orange-500 to-rose-500',
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
    icon: Layers,
  },
  {
    id: 'exam',
    title: 'Phòng thi HSK 3.0 & Luyện nghe',
    description:
      'Làm quen áp lực phòng thi thật với đề chuẩn HSK 3.0 có bấm giờ, tự chấm điểm và giải thích chi tiết sau khi nộp.',
    highlights: [
      'Bao phủ các cấp HSK 1, 4, 5... gồm Nghe, Đọc, Viết theo chuẩn mới.',
      'Luyện thêm ở mục Luyện nghe điền từ để bắt nhịp tốc độ người bản xứ.',
      'Đánh giá điểm mạnh yếu rõ ràng để ôn trúng phần cần cải thiện.',
    ],
    targetTab: 'exam',
    actionLabel: 'Mở thử Phòng thi',
    gradientClass: 'from-indigo-500 via-violet-500 to-purple-600',
    badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    icon: Award,
  },
  {
    id: 'friends',
    title: 'Đồng bộ, Bạn bè & Trợ lý HanziQuest',
    description:
      'Học mọi lúc trên cả điện thoại lẫn máy tính, đồng hành cùng bạn bè và luôn có Trợ lý giải đáp ngay góc dưới phải.',
    highlights: [
      'Đăng nhập để lưu tiến độ trên mây và đồng bộ mượt giữa 2 thiết bị.',
      'Kết bạn bằng mã cá nhân để cùng giữ chuỗi điểm danh mỗi ngày.',
      'Bấm biểu tượng Trợ lý góc dưới phải để tra từ và hỏi ngữ pháp tức thì.',
    ],
    targetTab: 'friends',
    actionLabel: 'Mở thử Bạn bè',
    gradientClass: 'from-sky-500 via-emerald-500 to-teal-600',
    badgeClass: 'bg-sky-50 text-sky-700 border-sky-200',
    icon: Users,
  },
];

const ADMIN_STEPS: TutorialStep[] = [
  {
    id: 'admin-manager',
    title: 'Kho tài liệu mặc định',
    description:
      'Quản lý tập trung toàn bộ từ vựng, hội thoại, kịch bản nhập vai và đề thi dùng chung cho học viên.',
    highlights: [
      'Chỉnh sửa, kiểm duyệt và phát hành nội dung trực tiếp cho người học.',
      'Theo dõi số lượng học liệu theo từng cấp HSK 3.0.',
      'Gỡ phát hành hoặc cập nhật lại nhanh khi cần sửa lỗi nội dung.',
    ],
    targetTab: 'manager',
    actionLabel: 'Mở Kho tài liệu',
    gradientClass: 'from-emerald-500 via-teal-500 to-sky-600',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    icon: FolderKanban,
  },
  {
    id: 'admin-import',
    title: 'Nhập liệu & OCR',
    description:
      'Đưa bài học mới vào hệ thống nhanh chóng từ ảnh chụp, tài liệu PDF hoặc văn bản tiếng Trung.',
    highlights: [
      'Tự động bóc tách từ vựng kèm phiên âm và nghĩa tiếng Việt.',
      'Duyệt lại danh sách trước khi lưu hoặc phát hành chung.',
      'Hỗ trợ tạo thêm hội thoại và câu hỏi luyện tập theo bài.',
    ],
    targetTab: 'import',
    actionLabel: 'Mở Nhập liệu',
    gradientClass: 'from-violet-500 via-indigo-500 to-blue-600',
    badgeClass: 'bg-violet-50 text-violet-700 border-violet-200',
    icon: FileUp,
  },
  {
    id: 'admin-accounts',
    title: 'Quản lý tài khoản',
    description:
      'Theo dõi danh sách người học, tình trạng hoạt động và hỗ trợ quản trị quyền truy cập an toàn.',
    highlights: [
      'Xem nhanh tổng số tài khoản, quản trị viên và người học tích cực.',
      'Tìm kiếm theo tên hoặc thư điện tử và kiểm tra tiến độ cơ bản.',
      'Tạm khóa hoặc mở lại tài khoản khi cần xử lý vi phạm.',
    ],
    targetTab: 'accounts',
    actionLabel: 'Mở Tài khoản',
    gradientClass: 'from-amber-500 via-orange-500 to-rose-500',
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
    icon: Shield,
  },
  {
    id: 'admin-settings',
    title: 'Xem thử học viên & Cài đặt',
    description:
      'Kiểm tra lại trải nghiệm thực tế như học viên, cấu hình giọng đọc, giao diện và khóa AI khi cần.',
    highlights: [
      'Dùng chế độ xem thử học viên để kiểm tra toàn bộ luồng học tập.',
      'Tùy chỉnh 3 giao diện Sáng, Đọc sách và Màu tối.',
      'Mở lại hướng dẫn này bất cứ lúc nào từ mục Cài đặt.',
    ],
    targetTab: 'settings',
    actionLabel: 'Mở Cài đặt',
    gradientClass: 'from-slate-700 via-slate-800 to-slate-900',
    badgeClass: 'bg-slate-100 text-slate-700 border-slate-200',
    icon: Settings,
  },
];

function readTutorialSeen(): boolean {
  try {
    return window.localStorage.getItem(TUTORIAL_STORAGE_KEY) === '1';
  } catch {
    return true;
  }
}

function markTutorialSeen(): void {
  try {
    window.localStorage.setItem(TUTORIAL_STORAGE_KEY, '1');
  } catch {
    return;
  }
}

export const AppTutorialModal: React.FC = () => {
  const { isAdmin, adminPreviewLearnerMode, checkInModal, setActiveTab } = useApp();
  const isAdminWorkspace = isAdmin && !adminPreviewLearnerMode;

  const steps = useMemo(
    () => (isAdminWorkspace ? ADMIN_STEPS : LEARNER_STEPS),
    [isAdminWorkspace]
  );

  const [isOpen, setIsOpen] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const hasAutoCheckedRef = useRef(false);

  useEffect(() => {
    if (hasAutoCheckedRef.current) {
      return;
    }
    if (isAdminWorkspace) {
      return;
    }
    if (checkInModal !== null) {
      return;
    }
    hasAutoCheckedRef.current = true;
    if (!readTutorialSeen()) {
      setStepIndex(0);
      setIsOpen(true);
    }
  }, [isAdminWorkspace, checkInModal]);

  useEffect(() => {
    const handleOpen = () => {
      setStepIndex(0);
      setIsOpen(true);
    };
    window.addEventListener(OPEN_TUTORIAL_EVENT, handleOpen);
    return () => {
      window.removeEventListener(OPEN_TUTORIAL_EVENT, handleOpen);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        markTutorialSeen();
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    if (stepIndex >= steps.length) {
      setStepIndex(0);
    }
  }, [stepIndex, steps.length]);

  if (!isOpen) {
    return null;
  }

  const currentStep = steps[stepIndex] ?? steps[0];
  const StepIcon = currentStep.icon;
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === steps.length - 1;
  const progressPercent = ((stepIndex + 1) / steps.length) * 100;

  const handleClose = () => {
    markTutorialSeen();
    setIsOpen(false);
  };

  const handleNext = () => {
    if (isLast) {
      handleClose();
      return;
    }
    setStepIndex((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const handlePrev = () => {
    setStepIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleTryTab = () => {
    markTutorialSeen();
    setIsOpen(false);
    setActiveTab(currentStep.targetTab);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-3 sm:p-4"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="tutorial-modal-title"
    >
      <div
        className="w-full max-w-lg max-h-[90dvh] overflow-y-auto bg-white rounded-3xl border-2 border-slate-200 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div
          className={`bg-gradient-to-br ${currentStep.gradientClass} p-5 sm:p-6 text-white relative`}
        >
          <button
            type="button"
            onClick={handleClose}
            aria-label="Đóng hướng dẫn"
            className="absolute right-4 top-4 w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-extrabold tracking-wide mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {isAdminWorkspace ? 'Hướng dẫn Quản trị' : 'Hướng dẫn nhanh'} · Bước {stepIndex + 1}/
              {steps.length}
            </span>
          </div>

          <div className="flex items-start gap-4 pr-8">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/20 border-2 border-white/40 flex items-center justify-center shrink-0 shadow-inner">
              <StepIcon className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
            </div>
            <div className="space-y-1.5">
              <h2
                id="tutorial-modal-title"
                className="text-xl sm:text-2xl font-extrabold leading-tight tracking-tight"
              >
                {currentStep.title}
              </h2>
              <p className="text-sm font-semibold text-white/90 leading-relaxed">
                {currentStep.description}
              </p>
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          <div className="space-y-2.5">
            <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="flex items-center justify-center gap-2">
              {steps.map((step, index) => {
                const isActive = index === stepIndex;
                const isDone = index < stepIndex;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setStepIndex(index)}
                    aria-label={`Chuyển đến bước ${index + 1}: ${step.title}`}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      isActive
                        ? 'w-7 bg-emerald-500'
                        : isDone
                          ? 'w-2.5 bg-emerald-300 hover:bg-emerald-400'
                          : 'w-2.5 bg-slate-200 hover:bg-slate-300'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl bg-slate-50 border-2 border-slate-200 p-4 space-y-2.5">
            <div className="flex items-center gap-2">
              <span
                className={`inline-flex items-center gap-1 text-xs font-extrabold px-2.5 py-0.5 rounded-full border ${currentStep.badgeClass}`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                Điểm nổi bật
              </span>
            </div>
            <ul className="space-y-2">
              {currentStep.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-semibold text-slate-700 leading-snug"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0 mt-1.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={handleTryTab}
            className="btn-gamified w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 border-2 border-sky-200 font-extrabold text-sm cursor-pointer"
          >
            <Compass className="w-4 h-4" />
            <span>Mở thử mục này ({currentStep.actionLabel.replace(/^Mở thử |^Mở /, '')})</span>
          </button>

          <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-100">
            <button
              type="button"
              onClick={handleClose}
              className="px-3 py-2 rounded-xl text-sm font-extrabold text-slate-500 hover:text-slate-800 hover:bg-slate-100 cursor-pointer transition-colors"
            >
              Bỏ qua
            </button>

            <div className="flex items-center gap-2">
              {!isFirst && (
                <button
                  type="button"
                  onClick={handlePrev}
                  className="btn-gamified inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-sm border-2 border-slate-200 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Quay lại</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleNext}
                className="btn-gamified inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-sm border-b-4 border-emerald-700 cursor-pointer"
              >
                <span>
                  {isLast ? (isAdminWorkspace ? 'Hoàn tất' : 'Bắt đầu học ngay') : 'Tiếp theo'}
                </span>
                {!isLast && <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
