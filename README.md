# HanziQuest — Gamified Chinese Learning Web App

Web học tiếng Trung theo hướng gamification, hoạt động 100% client-side, deploy miễn phí trên **Vercel** hoặc **GitHub Pages**.

## Tính năng chính
- **Gamification & Điểm danh hằng ngày**: Mỗi ngày đăng nhập tự động tính +1 chuỗi ngày (Streak), thưởng +25 XP, mục tiêu XP hằng ngày, cấp độ (Level) và huy hiệu (Badges).
- **Hội thoại theo bối cảnh**: Các đoạn hội thoại thực tế (Quán trà sữa, Chào hỏi, Mua sắm, Nhà hàng, Tàu điện ngầm). Từ mới trong câu được **gạch chân nét đứt**, bấm vào để xem Pinyin, nghĩa tiếng Việt, ví dụ, ghi chú ngữ cảnh và nghe phát âm.
- **Flashcard & Spaced Repetition (SRS - SM-2)**: Tự động lên lịch ôn tập các từ sắp quên theo 4 mức đánh giá (`Quên`, `Khó`, `Tốt`, `Dễ`).
- **Trắc nghiệm & Sinh đề kiểm tra**: Nhiều chế độ (Chọn nghĩa, Chọn chữ Hán, Chọn Pinyin, Điền từ theo ngữ cảnh, Tổng hợp, hoặc Sinh đề thông minh bằng Gemini AI).
- **Nghe hiểu & Điền từ**: Luyện nghe câu hội thoại (tốc độ chuẩn 1.0x / chậm 0.7x) và điền từ còn thiếu.
- **Nhập liệu & OCR đa nguồn**: Dán văn bản, tải file tài liệu (`.txt`, `.md`, `.csv`, `.json`, `.docx`), hoặc quét ảnh OCR miễn phí bằng `Tesseract.js` (hoặc nâng cấp bằng Gemini Vision API).
- **Quản lý nội dung & Sao lưu**: Tạo/sửa/xóa từ vựng và kịch bản hội thoại riêng; lưu trữ bằng IndexedDB + `localStorage` kèm Export/Import JSON.

## Cấu trúc file âm thanh `.mp3` chuẩn
Đặt file `.mp3` chính thống trong thư mục `public/audio/`:
- Từ vựng: `public/audio/words/<wordId>.mp3`
- Hội thoại: `public/audio/dialogues/<scenarioId>/<lineId>.mp3`

Nếu chưa có file `.mp3`, hệ thống tự động fallback sang giọng đọc tiếng Trung `zh-CN` (Web Speech API).

## Chạy cục bộ & Build
```bash
npm install
npm run dev
npm run build
```

## Deploy
- **Vercel**: Import thư mục `hanzi-quest`, Framework Preset `Vite`, Build Command `npm run build`, Output Directory `dist`.
- **GitHub Pages**: Build bằng `npm run build` và publish thư mục `dist` (đã cấu hình `base: './'` trong `vite.config.ts`).
