import React, { useState, useRef } from 'react';
import {
  FileText,
  Upload,
  Image as ImageIcon,
  Sparkles,
  CheckSquare,
  Square,
  Trash2,
  Plus,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ScanText,
  Wand2,
  ShieldCheck,
} from 'lucide-react';
import type { ExtractedVocabCandidate, HskLevel } from '../../types';
import { useApp } from '../../context/AppContext';
import {
  extractVocabFromTextLocal,
  readDocumentFile,
  runImageOcrLocal,
  fileToBase64,
  compressImageFileToWebp,
  type CompressedImageResult,
} from '../../services/extractionService';
import {
  extractVocabFromTextWithGemini,
  extractVocabFromImageWithGemini,
  getAiProviderLabel,
  hasConfiguredAiKey,
  resolveActiveAiConfig,
} from '../../services/geminiService';

type ImportMode = 'text' | 'document' | 'image';

const HSK_LEVELS: HskLevel[] = ['HSK1', 'HSK2', 'HSK3', 'HSK4', 'HSK5', 'HSK6', 'Custom'];

export const ImportStudioView: React.FC = () => {
  const { settings, addVocabulariesBatch, isAdmin, publishVocabulariesToServer } = useApp();
  const [publishAsAdmin, setPublishAsAdmin] = useState(true);

  const [mode, setMode] = useState<ImportMode>('text');
  const [pastedText, setPastedText] = useState('');
  const [rawExtractedText, setRawExtractedText] = useState('');
  const [loadedFileName, setLoadedFileName] = useState('');
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [selectedImageFile, setSelectedImageFile] = useState<File | null>(null);
  const [compressionInfo, setCompressionInfo] = useState<Omit<CompressedImageResult, 'file'> | null>(null);
  const [isCompressingImage, setIsCompressingImage] = useState(false);
  const [useAiMode, setUseAiMode] = useState<boolean>(hasConfiguredAiKey(settings));
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [ocrProgress, setOcrProgress] = useState(0);
  const [docProgress, setDocProgress] = useState(0);
  const [candidates, setCandidates] = useState<ExtractedVocabCandidate[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const docInputRef = useRef<HTMLInputElement | null>(null);
  const imgInputRef = useRef<HTMLInputElement | null>(null);

  const activeAiConfig = resolveActiveAiConfig(settings);
  const hasGeminiKey = hasConfiguredAiKey(settings);
  const aiProviderLabel = getAiProviderLabel(activeAiConfig.provider);
  const effectiveAiMode = hasGeminiKey && useAiMode;

  const handleExtractFromText = async (sourceText: string) => {
    const trimmed = sourceText.trim();
    if (!trimmed) {
      setErrorMsg('Vui lòng nhập hoặc tải nội dung tiếng Trung trước khi trích xuất.');
      return;
    }

    setErrorMsg(null);
    setSuccessMsg(null);
    setIsProcessing(true);
    setRawExtractedText(trimmed);

    try {
      let extracted: ExtractedVocabCandidate[];
      if (effectiveAiMode) {
        extracted = await extractVocabFromTextWithGemini({
          aiConfig: activeAiConfig,
          text: trimmed,
        });
      } else {
        extracted = extractVocabFromTextLocal(trimmed);
      }
      setCandidates(extracted);
      if (extracted.length === 0) {
        setErrorMsg('Không tìm thấy từ vựng tiếng Trung nào trong đoạn văn bản này.');
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Lỗi khi trích xuất từ vựng.';
      setErrorMsg(message);
    } finally {
      setIsProcessing(false);
    }
  };

  const processUploadedDocument = async (file: File) => {
    setErrorMsg(null);
    setSuccessMsg(null);
    setIsProcessing(true);
    setDocProgress(0);
    setLoadedFileName(file.name);

    const isPdf =
      file.name.toLowerCase().endsWith('.pdf') || file.type === 'application/pdf';

    try {
      const content = await readDocumentFile(file, (percent) => {
        setDocProgress(percent);
      });

      if (!content && isPdf && effectiveAiMode) {
        const { base64Data } = await fileToBase64(file);
        const result = await extractVocabFromImageWithGemini({
          aiConfig: activeAiConfig,
          base64Data,
          mimeType: 'application/pdf',
        });
        setRawExtractedText(
          result.rawText ||
            result.candidates
              .map((item) => `${item.hanzi} (${item.pinyin}): ${item.meaning}`)
              .join('\n')
        );
        setCandidates(result.candidates);
        if (result.candidates.length === 0) {
          setErrorMsg('Gemini AI không tìm thấy từ vựng tiếng Trung trong tệp PDF này.');
        }
        return;
      }

      if (!content && isPdf) {
        setRawExtractedText('');
        setCandidates([]);
        setErrorMsg(
          'Tệp PDF này là dạng ảnh scan (không có lớp chữ chọn được). Hãy bật chế độ Gemini AI để đọc trực tiếp PDF scan, hoặc chụp ảnh trang và dùng tab Quét ảnh (OCR).'
        );
        return;
      }

      setRawExtractedText(content);
      let extracted: ExtractedVocabCandidate[];
      if (effectiveAiMode) {
        extracted = await extractVocabFromTextWithGemini({
          aiConfig: activeAiConfig,
          text: content,
        });
      } else {
        extracted = extractVocabFromTextLocal(content);
      }
      setCandidates(extracted);
      if (extracted.length === 0) {
        setErrorMsg('Không tìm thấy chữ Hán nào trong tệp tài liệu này.');
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Không thể đọc tệp tài liệu.';
      setErrorMsg(message);
    } finally {
      setIsProcessing(false);
      if (docInputRef.current) {
        docInputRef.current.value = '';
      }
    }
  };

  const handleDocumentUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    await processUploadedDocument(file);
  };

  const handleDocumentDrop = async (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (file) {
      await processUploadedDocument(file);
    }
  };

  const formatKb = (bytes: number): string => `${Math.max(1, Math.round(bytes / 1024))} KB`;

  const handleImageSelect = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Vui lòng chọn tệp hình ảnh hợp lệ (PNG, JPG, WEBP).');
      return;
    }
    setErrorMsg(null);
    setSuccessMsg(null);
    setCompressionInfo(null);
    setIsCompressingImage(true);

    let fileToUse = file;
    try {
      const compressed = await compressImageFileToWebp(file, {
        maxDimension: 1600,
        quality: 0.82,
      });
      fileToUse = compressed.file;
      if (compressed.savedPercent > 0) {
        setCompressionInfo({
          originalBytes: compressed.originalBytes,
          compressedBytes: compressed.compressedBytes,
          savedPercent: compressed.savedPercent,
        });
      }
    } finally {
      setIsCompressingImage(false);
    }

    setSelectedImageFile(fileToUse);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImagePreviewUrl(reader.result);
      }
    };
    reader.readAsDataURL(fileToUse);
  };

  const handleImageInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      void handleImageSelect(file);
    }
  };

  const handleImageDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (file) {
      void handleImageSelect(file);
    }
  };

  const handleRunImageOcr = async () => {
    if (!selectedImageFile) {
      setErrorMsg('Vui lòng chọn một hình ảnh để quét OCR.');
      return;
    }

    setErrorMsg(null);
    setSuccessMsg(null);
    setIsProcessing(true);
    setOcrProgress(0);

    try {
      if (effectiveAiMode) {
        const { base64Data, mimeType } = await fileToBase64(selectedImageFile);
        const result = await extractVocabFromImageWithGemini({
          aiConfig: activeAiConfig,
          base64Data,
          mimeType,
        });
        setRawExtractedText(
          result.rawText ||
            result.candidates
              .map((item) => `${item.hanzi} (${item.pinyin}): ${item.meaning}`)
              .join('\n')
        );
        setCandidates(result.candidates);
        if (result.candidates.length === 0) {
          setErrorMsg(`${aiProviderLabel} không phát hiện chữ Hán nào trong hình ảnh này.`);
        }
      } else {
        const ocrText = await runImageOcrLocal(selectedImageFile, (percent) => {
          setOcrProgress(percent);
        });
        setRawExtractedText(ocrText);
        const extracted = extractVocabFromTextLocal(ocrText);
        setCandidates(extracted);
        if (extracted.length === 0) {
          setErrorMsg('OCR cục bộ không tìm thấy từ tiếng Trung rõ nét. Hãy thử ảnh rõ hơn hoặc bật Gemini AI.');
        }
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Quét ảnh thất bại.';
      setErrorMsg(message);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleToggleSelect = (tempId: string) => {
    setCandidates((prev) =>
      prev.map((item) =>
        item.tempId === tempId ? { ...item, selected: !item.selected } : item
      )
    );
  };

  const handleToggleSelectAll = () => {
    const allSelected = candidates.length > 0 && candidates.every((c) => c.selected);
    setCandidates((prev) => prev.map((c) => ({ ...c, selected: !allSelected })));
  };

  const handleUpdateCandidate = <K extends keyof ExtractedVocabCandidate>(
    tempId: string,
    field: K,
    value: ExtractedVocabCandidate[K]
  ) => {
    setCandidates((prev) =>
      prev.map((item) => (item.tempId === tempId ? { ...item, [field]: value } : item))
    );
  };

  const handleDeleteCandidate = (tempId: string) => {
    setCandidates((prev) => prev.filter((item) => item.tempId !== tempId));
  };

  const handleAddManualRow = () => {
    const newRow: ExtractedVocabCandidate = {
      tempId: `manual-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      hanzi: '',
      pinyin: '',
      meaning: '',
      hskLevel: 'Custom',
      category: 'Tự nhập',
      selected: true,
    };
    setCandidates((prev) => [newRow, ...prev]);
  };

  const handleSaveSelected = async () => {
    if (isSaving) {
      return;
    }
    const selected = candidates.filter(
      (item) => item.selected && item.hanzi.trim().length > 0
    );
    if (selected.length === 0) {
      setErrorMsg('Hãy chọn ít nhất 1 từ vựng có chữ Hán để lưu.');
      return;
    }

    const inputs = selected.map((item) => ({
      hanzi: item.hanzi.trim(),
      pinyin: item.pinyin.trim(),
      meaning: item.meaning.trim() || 'Chưa có nghĩa',
      hskLevel: item.hskLevel,
      category: item.category.trim() || 'Imported',
      exampleSentence: item.exampleSentence,
      contextNotes: item.contextNotes,
    }));

    setIsSaving(true);
    try {
      const { added, skippedCount } = await addVocabulariesBatch(inputs);
      let publishedNote = '';
      let publishError: string | null = null;
      if (isAdmin && publishAsAdmin && added.length > 0) {
        try {
          await publishVocabulariesToServer(added);
          publishedNote = ' và phát hành cho mọi người';
        } catch (err) {
          publishError =
            err instanceof Error ? err.message : 'Lỗi kết nối máy chủ.';
        }
      }
      const dedupeNote =
        skippedCount > 0 ? ` (đã tự động gộp ${skippedCount} từ trùng chữ Hán)` : '';
      if (publishError) {
        setSuccessMsg(null);
        setErrorMsg(
          `Đã lưu ${added.length} từ mới trên máy${dedupeNote}, nhưng chưa phát hành lên máy chủ (${publishError}). Hãy thử lại trong Quản lý nội dung.`
        );
      } else if (added.length === 0 && skippedCount > 0) {
        setErrorMsg(null);
        setSuccessMsg(
          `Không có từ mới được thêm (đã tự động gộp ${skippedCount} từ trùng chữ Hán).`
        );
      } else {
        setErrorMsg(null);
        setSuccessMsg(`Đã lưu ${added.length} từ mới${publishedNote}${dedupeNote}!`);
      }
      setCandidates((prev) =>
        prev.filter((item) => !(item.selected && item.hanzi.trim().length > 0))
      );
    } catch (err) {
      setSuccessMsg(null);
      setErrorMsg(
        err instanceof Error ? err.message : 'Không thể lưu từ vựng vào bộ nhớ.'
      );
    } finally {
      setIsSaving(false);
    }
  };

  const selectedCount = candidates.filter((c) => c.selected && c.hanzi.trim().length > 0).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 flex flex-wrap items-center gap-2">
            <ScanText className="w-7 h-7 text-teal-600" />
            Nhập liệu & Quét ảnh OCR
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800 border border-teal-200 text-xs font-black">
              Chuẩn HSK 3.0
            </span>
          </h2>
          <p className="text-sm font-semibold text-slate-500 mt-1">
            Trích xuất và phân cấp từ vựng chuẩn HSK 3.0 từ văn bản, file PDF, Markdown, Word hoặc hình ảnh OCR
          </p>
        </div>

        <div className="flex items-center gap-2.5 bg-white px-4 py-2.5 rounded-2xl border-2 border-slate-200">
          <Wand2 className={`w-4 h-4 ${effectiveAiMode ? 'text-violet-600' : 'text-slate-400'}`} />
          <div className="text-xs">
            <p className="font-extrabold text-slate-800">Chế độ Gemini AI</p>
            <p className="font-semibold text-slate-500">
              {hasGeminiKey ? 'Tự động điền Pinyin, nghĩa & cấp HSK 3.0' : 'Chưa cấu hình API key'}
            </p>
          </div>
          <button
            type="button"
            disabled={!hasGeminiKey}
            onClick={() => setUseAiMode((prev) => !prev)}
            className={`w-11 h-6 rounded-full transition-colors p-0.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
              effectiveAiMode ? 'bg-violet-500' : 'bg-slate-300'
            }`}
          >
            <span
              className={`toggle-knob block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                effectiveAiMode ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 bg-white p-2 rounded-2xl border-2 border-slate-200">
        <button
          type="button"
          onClick={() => setMode('text')}
          className={`flex items-center justify-center gap-2 py-3 px-3 rounded-xl font-extrabold text-sm transition-all cursor-pointer ${
            mode === 'text'
              ? 'bg-emerald-500 text-white border-b-4 border-emerald-700'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Dán văn bản</span>
        </button>

        <button
          type="button"
          onClick={() => setMode('document')}
          className={`flex items-center justify-center gap-2 py-3 px-3 rounded-xl font-extrabold text-sm transition-all cursor-pointer ${
            mode === 'document'
              ? 'bg-sky-500 text-white border-b-4 border-sky-700'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Upload className="w-4 h-4" />
          <span>Tải tài liệu</span>
        </button>

        <button
          type="button"
          onClick={() => setMode('image')}
          className={`flex items-center justify-center gap-2 py-3 px-3 rounded-xl font-extrabold text-sm transition-all cursor-pointer ${
            mode === 'image'
              ? 'bg-violet-500 text-white border-b-4 border-violet-700'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <ImageIcon className="w-4 h-4" />
          <span>Quét ảnh (OCR)</span>
        </button>
      </div>

      {errorMsg && (
        <div className="flex items-center gap-3 p-4 rounded-2xl bg-rose-50 border-2 border-rose-200 text-rose-700 text-sm font-bold">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {successMsg && (
        <div className="flex items-center gap-3 p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-200 text-emerald-700 text-sm font-bold">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      <div className="bg-white rounded-2xl border-2 border-slate-200 p-6">
        {mode === 'text' && (
          <div className="space-y-4">
            <label className="block text-sm font-extrabold text-slate-800">
              Dán đoạn văn, hội thoại hoặc danh sách từ tiếng Trung
            </label>
            <textarea
              value={pastedText}
              onChange={(e) => setPastedText(e.target.value)}
              rows={6}
              placeholder="Ví dụ: 今天天气很好，我想去咖啡店喝一杯拿铁，顺便复习汉语生词..."
              className="w-full rounded-2xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none p-4 font-hanzi text-base text-slate-800 bg-slate-50"
            />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-semibold text-slate-500">
                {effectiveAiMode
                  ? 'Đang dùng Gemini AI để phân tích ngữ cảnh, Pinyin, nghĩa tiếng Việt và phân cấp chuẩn HSK 3.0.'
                  : 'Đang dùng bộ tách từ cục bộ miễn phí (không cần mạng / API key).'}
              </p>
              <button
                type="button"
                disabled={isProcessing}
                onClick={() => handleExtractFromText(pastedText)}
                className="btn-gamified inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-60 text-white font-extrabold text-sm border-b-4 border-emerald-700 cursor-pointer"
              >
                {isProcessing ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Sparkles className="w-4 h-4" />
                )}
                <span>{isProcessing ? 'Đang trích xuất...' : 'Trích xuất từ vựng'}</span>
              </button>
            </div>
          </div>
        )}

        {mode === 'document' && (
          <div className="space-y-4">
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDocumentDrop}
              onClick={() => docInputRef.current?.click()}
              className="border-2 border-dashed border-sky-300 hover:border-sky-500 bg-sky-50/50 rounded-2xl p-8 text-center cursor-pointer transition-colors"
            >
              <Upload className="w-10 h-10 text-sky-500 mx-auto mb-3" />
              <p className="text-base font-extrabold text-slate-800">
                Kéo thả hoặc chọn tệp tài liệu từ máy tính
              </p>
              <p className="text-xs font-semibold text-slate-500 mt-1">
                Hỗ trợ trực tiếp .pdf, .md (Markdown), .docx (Word), .txt, .csv, .json
              </p>
              {loadedFileName && (
                <p className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-sky-200 text-xs font-extrabold text-sky-700">
                  <FileText className="w-3.5 h-3.5" />
                  {loadedFileName}
                </p>
              )}
              <input
                ref={docInputRef}
                type="file"
                accept=".pdf,.txt,.md,.markdown,.csv,.json,.docx"
                onChange={handleDocumentUpload}
                className="hidden"
              />
            </div>

            {isProcessing && (
              <div className="space-y-1.5">
                <div className="flex items-center justify-center gap-2 text-sm font-bold text-sky-600 py-1">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>
                    {docProgress > 0
                      ? `Đang đọc nội dung tài liệu... ${docProgress}%`
                      : 'Đang đọc tệp và trích xuất từ vựng...'}
                  </span>
                </div>
                {docProgress > 0 && (
                  <div className="w-full h-2.5 bg-sky-100 rounded-full overflow-hidden border border-sky-200">
                    <div
                      className="h-full bg-sky-500 rounded-full transition-all duration-200"
                      style={{ width: `${docProgress}%` }}
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {mode === 'image' && (
          <div className="space-y-4">
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleImageDrop}
              onClick={() => imgInputRef.current?.click()}
              className="border-2 border-dashed border-violet-300 hover:border-violet-500 bg-violet-50/40 rounded-2xl p-6 text-center cursor-pointer transition-colors"
            >
              {imagePreviewUrl ? (
                <div className="space-y-3">
                  <img
                    src={imagePreviewUrl}
                    alt="Xem trước ảnh OCR"
                    className="max-h-64 mx-auto rounded-xl border-2 border-slate-200 object-contain bg-white"
                  />
                  {compressionInfo && compressionInfo.savedPercent > 0 && (
                    <div className="flex justify-center">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-extrabold">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span>
                          Đã nén WebP: {formatKb(compressionInfo.originalBytes)} →{' '}
                          {formatKb(compressionInfo.compressedBytes)} (-{compressionInfo.savedPercent}%)
                        </span>
                      </span>
                    </div>
                  )}
                  <p className="text-xs font-bold text-violet-700">
                    Bấm để chọn hình ảnh khác
                  </p>
                </div>
              ) : (
                <div className="py-4">
                  <ImageIcon className="w-10 h-10 text-violet-500 mx-auto mb-3" />
                  <p className="text-base font-extrabold text-slate-800">
                    Kéo thả ảnh vào đây hoặc bấm để chọn ảnh
                  </p>
                  <p className="text-xs font-semibold text-slate-500 mt-1">
                    Chụp trang sách, bảng từ vựng, thực đơn hoặc ảnh chụp màn hình chữ Hán
                  </p>
                </div>
              )}
              <input
                ref={imgInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageInputChange}
                className="hidden"
              />
            </div>

            {isProcessing && !effectiveAiMode && (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-extrabold text-violet-700">
                  <span>Đang quét chữ Hán cục bộ (Tesseract.js)...</span>
                  <span>{ocrProgress}%</span>
                </div>
                <div className="w-full h-3 bg-violet-100 rounded-full overflow-hidden border border-violet-200">
                  <div
                    className="h-full bg-violet-500 rounded-full transition-all duration-200"
                    style={{ width: `${ocrProgress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-semibold text-slate-500">
                {effectiveAiMode
                  ? 'Gemini Vision sẽ đọc ảnh và tự động trích xuất từ vựng kèm Pinyin, nghĩa & cấp HSK 3.0.'
                  : 'Tesseract.js chạy 100% miễn phí ngay trên trình duyệt (lần đầu tải gói ngôn ngữ chi_sim).'}
              </p>
              <button
                type="button"
                disabled={isProcessing || isCompressingImage || !selectedImageFile}
                onClick={handleRunImageOcr}
                className="btn-gamified inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-violet-500 hover:bg-violet-600 disabled:opacity-50 text-white font-extrabold text-sm border-b-4 border-violet-700 cursor-pointer"
              >
                {isProcessing || isCompressingImage ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <ScanText className="w-4 h-4" />
                )}
                <span>
                  {isCompressingImage
                    ? 'Đang nén ảnh...'
                    : isProcessing
                      ? 'Đang quét ảnh...'
                      : 'Quét ảnh ngay'}
                </span>
              </button>
            </div>
          </div>
        )}
      </div>

      {rawExtractedText && (
        <div className="bg-white rounded-2xl border-2 border-slate-200 p-5 space-y-2">
          <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider">
            Văn bản gốc đã nhận diện
          </h3>
          <pre className="whitespace-pre-wrap font-hanzi text-sm text-slate-700 bg-slate-50 rounded-xl p-3.5 border border-slate-200 max-h-40 overflow-y-auto">
            {rawExtractedText}
          </pre>
        </div>
      )}

      <div className="bg-white rounded-2xl border-2 border-slate-200 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900">
              Danh sách từ vựng trích xuất ({candidates.length})
            </h3>
            <p className="text-xs font-semibold text-slate-500">
              Kiểm tra, chỉnh sửa Pinyin / nghĩa tiếng Việt trước khi lưu vào kho từ vựng
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isAdmin && (
              <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-indigo-50 border-2 border-indigo-200 text-indigo-800 text-xs font-extrabold cursor-pointer">
                <input
                  type="checkbox"
                  checked={publishAsAdmin}
                  onChange={(e) => setPublishAsAdmin(e.target.checked)}
                  className="accent-indigo-600 w-3.5 h-3.5"
                />
                <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
                <span>Phát hành cho mọi người</span>
              </label>
            )}
            <button
              type="button"
              onClick={handleAddManualRow}
              className="btn-gamified inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-xs border-b-2 border-slate-300 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Thêm dòng thủ công
            </button>

            {candidates.length > 0 && (
              <button
                type="button"
                onClick={handleToggleSelectAll}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 font-extrabold text-xs border-2 border-sky-200 cursor-pointer"
              >
                {candidates.every((c) => c.selected) ? 'Bỏ chọn tất cả' : 'Chọn tất cả'}
              </button>
            )}

            <button
              type="button"
              disabled={selectedCount === 0 || isSaving}
              onClick={handleSaveSelected}
              className="btn-gamified inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white font-extrabold text-xs border-b-4 border-emerald-700 cursor-pointer"
            >
              {isSaving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <CheckCircle2 className="w-4 h-4" />
              )}
              {isSaving ? 'Đang lưu...' : `Lưu từ vựng đã chọn (${selectedCount})`}
            </button>
          </div>
        </div>

        {candidates.length === 0 ? (
          <div className="text-center py-10 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
            <p className="text-sm font-bold text-slate-500">
              Chưa có từ vựng nào. Hãy dán văn bản, tải tệp, quét ảnh hoặc bấm "Thêm dòng thủ công".
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <thead>
                <tr className="border-b-2 border-slate-200 text-xs font-extrabold uppercase text-slate-500">
                  <th className="py-2.5 px-2 w-10">Chọn</th>
                  <th className="py-2.5 px-2">Chữ Hán</th>
                  <th className="py-2.5 px-2">Pinyin</th>
                  <th className="py-2.5 px-2">Nghĩa tiếng Việt</th>
                  <th className="py-2.5 px-2 w-32">Chủ đề</th>
                  <th className="py-2.5 px-2 w-32">Cấp HSK 3.0</th>
                  <th className="py-2.5 px-2 w-12 text-center">Xóa</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {candidates.map((item) => (
                  <tr
                    key={item.tempId}
                    className={item.selected ? 'bg-emerald-50/30' : 'opacity-60'}
                  >
                    <td className="py-2.5 px-2">
                      <button
                        type="button"
                        onClick={() => handleToggleSelect(item.tempId)}
                        className="text-emerald-600 hover:text-emerald-700 cursor-pointer"
                      >
                        {item.selected ? (
                          <CheckSquare className="w-5 h-5" />
                        ) : (
                          <Square className="w-5 h-5 text-slate-400" />
                        )}
                      </button>
                    </td>
                    <td className="py-2.5 px-2">
                      <input
                        type="text"
                        value={item.hanzi}
                        onChange={(e) =>
                          handleUpdateCandidate(item.tempId, 'hanzi', e.target.value)
                        }
                        placeholder="汉字"
                        className="w-full px-2.5 py-1.5 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none font-hanzi font-bold text-base bg-white"
                      />
                    </td>
                    <td className="py-2.5 px-2">
                      <input
                        type="text"
                        value={item.pinyin}
                        onChange={(e) =>
                          handleUpdateCandidate(item.tempId, 'pinyin', e.target.value)
                        }
                        placeholder="hànzì"
                        className="w-full px-2.5 py-1.5 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none text-sm font-semibold bg-white"
                      />
                    </td>
                    <td className="py-2.5 px-2">
                      <input
                        type="text"
                        value={item.meaning}
                        onChange={(e) =>
                          handleUpdateCandidate(item.tempId, 'meaning', e.target.value)
                        }
                        placeholder="Nghĩa tiếng Việt"
                        className="w-full px-2.5 py-1.5 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none text-sm font-semibold bg-white"
                      />
                    </td>
                    <td className="py-2.5 px-2">
                      <input
                        type="text"
                        value={item.category}
                        onChange={(e) =>
                          handleUpdateCandidate(item.tempId, 'category', e.target.value)
                        }
                        placeholder="Chủ đề"
                        className="w-full px-2.5 py-1.5 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none text-xs font-bold bg-white"
                      />
                    </td>
                    <td className="py-2.5 px-2">
                      <select
                        value={item.hskLevel}
                        onChange={(e) =>
                          handleUpdateCandidate(
                            item.tempId,
                            'hskLevel',
                            e.target.value as HskLevel
                          )
                        }
                        className="w-full px-2 py-1.5 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none text-xs font-extrabold bg-white"
                      >
                        {HSK_LEVELS.map((lvl) => (
                          <option key={lvl} value={lvl}>
                            {lvl === 'Custom' ? 'Custom' : lvl.replace('HSK', 'HSK ')}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-2.5 px-2 text-center">
                      <button
                        type="button"
                        onClick={() => handleDeleteCandidate(item.tempId)}
                        className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 cursor-pointer"
                        title="Xóa dòng"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
