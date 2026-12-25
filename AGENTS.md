# HanziQuest — Project Context

- **App**: Gamified Chinese learning PWA (HSK 3.0, Daily Roleplay, Contextual Dialogues, SRS, Writing/Dictation, Friends/Cloud Sync).
- **Live / Repo**: `https://web-hoc-tieng-trung-three.vercel.app/` · `HoangHai27012005/web-hoc-tieng-trung` (`main`).
- **Stack**: React 19, TypeScript, Vite 6 (`base: './'`), Tailwind CSS v4, Lucide Icons, `pdfjs-dist`, `mammoth`, `tesseract.js`, `hanzi-writer`, `@supabase/supabase-js`.
- **Storage & Sync**: IndexedDB (`hanzi_quest_db` v3: `vocabularies`, `dialogues`, `roleplays`, `exams`) + `localStorage` (`progress`, `settings`) + optional Supabase Cloud Sync (`user_cloud_backups`) & Social (`profiles`, `friendships`, `nudges`, `squads`).
- **AI & Audio**: Direct Gemini REST (`gemini-3.5-flash-lite`, client API key) + `.mp3` (`public/audio/words/<id>.mp3`, `dialogues/<scenarioId>/<lineId>.mp3`) with `zh-CN` Web Speech TTS/STT fallback.

## Structure
- `src/types/index.ts` — Shared domain types (`HskLevel` HSK1–HSK6/Custom, `MockExam`, `RoleplayScenario`, `VocabWord`, `UserProgress`).
- `src/data/` — Seed HSK vocab, dialogues, colloquial roleplays with trap answers, HSK 1–6 written & HSKK 3–6 speaking exams, pronunciation/sandhi rules, offline `miniDictionary`.
- `src/services/` — `storageService` (hanzi dedup), `srsService`, `gamificationService`, `audioService`, `speechRecognitionService`, `extractionService`, `geminiService`, `quizGeneratorService`, `socialService`.
- `src/context/AppContext.tsx` — Global state, dedup, daily check-in, and debounced Supabase Cloud Auto-Sync.
- `src/components/` — `layout`, `common`, `dashboard`, `roleplay`, `dialogues`, `rules`, `flashcards`, `writing` (Stroke + HSK 3.0 Dictation), `exam` (HSK 3.0 Center), `quiz`, `listening`, `friends`, `import`, `manager`, `settings`.
- `supabase/schema.sql` — Idempotent Postgres + RLS schema for Friends, Study Squads & Cloud Backup.

## Rules & Commands
- **Strict Rules**: ZERO comments in all code/SQL files; clean English identifiers; Vietnamese non-tech friendly UI; Conventional Commits (`feat:`, `fix:`, `refactor:`); NO XP/Level system (keep Streak + Badges); SRS uses 2 buttons (`Quên` / `Nhớ`).
- **Commands** (in `d:\WEBAI\hanzi-quest`): `npm install` · `npm run dev` · `npx tsc -b` · `npm run build`.
