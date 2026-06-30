"use client";

import { useState, useRef, useEffect } from "react";
import {
  Upload,
  FileText,
  Image as ImageIcon,
  Trash2,
  Eye,
  X,
  HardDrive,
  Info,
} from "lucide-react";

interface UploadedFile {
  id: string;
  name: string;
  type: string;
  size: number;
  dataUrl: string;
  uploadedAt: string;
}

const STORAGE_KEY = "cham-training-hub-uploads";

export default function DocumentSection() {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [previewFile, setPreviewFile] = useState<UploadedFile | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setFiles(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to load uploads from localStorage:", e);
    }
  }, []);

  // Save to localStorage
  const saveFiles = (newFiles: UploadedFile[]) => {
    setFiles(newFiles);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newFiles));
    } catch (e) {
      console.error("Failed to save uploads to localStorage:", e);
    }
  };

  const handleFiles = (fileList: FileList | null) => {
    if (!fileList) return;

    Array.from(fileList).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const newFile: UploadedFile = {
          id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          name: file.name,
          type: file.type,
          size: file.size,
          dataUrl: e.target?.result as string,
          uploadedAt: new Date().toISOString(),
        };
        saveFiles([...files, newFile]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    handleFiles(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => {
    setDragActive(false);
  };

  const removeFile = (id: string) => {
    saveFiles(files.filter((f) => f.id !== id));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const isImage = (type: string) => type.startsWith("image/");

  return (
    <section id="documents" className="py-16 px-4 sm:px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="section-title">Upload tài liệu</h2>
          <p className="section-subtitle">
            Upload ảnh, PDF, docx để lưu trữ và chia sẻ
          </p>
        </div>

        {/* Info notice */}
        <div className="flex items-start gap-3 p-4 rounded-xl bg-blue-50 border border-blue-100 mb-6">
          <Info size={16} className="text-blue-600 mt-0.5 shrink-0" />
          <p className="text-xs text-blue-700">
            <strong>Bản demo</strong> lưu trên trình duyệt (localStorage). Khi
            triển khai chính thức có thể kết nối{" "}
            <strong>Supabase Storage</strong> hoặc{" "}
            <strong>Vercel Blob</strong> để lưu file thật.
          </p>
        </div>

        {/* Drop zone */}
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all ${
            dragActive
              ? "border-cham-red bg-cham-red/5"
              : "border-cham-gray-200 hover:border-cham-red/50 hover:bg-cham-cream"
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*,.pdf,.docx,.doc"
            onChange={(e) => handleFiles(e.target.files)}
            className="hidden"
          />
          <Upload
            size={36}
            className={`mx-auto mb-3 ${
              dragActive ? "text-cham-red" : "text-cham-gray-300"
            }`}
          />
          <p className="text-sm font-medium text-cham-navy mb-1">
            Kéo thả file vào đây hoặc click để chọn
          </p>
          <p className="text-xs text-cham-gray-400">
            Hỗ trợ: ảnh (JPG, PNG, GIF), PDF, DOCX
          </p>
        </div>

        {/* File list */}
        {files.length > 0 && (
          <div className="mt-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-cham-navy text-sm">
                Danh sách file ({files.length})
              </h3>
              <div className="flex items-center gap-1 text-xs text-cham-gray-400">
                <HardDrive size={12} />
                localStorage
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {files.map((file) => (
                <div
                  key={file.id}
                  className="flex items-center gap-3 p-3 rounded-xl border border-cham-gray-100 hover:border-cham-gray-200 transition-colors group"
                >
                  {/* Preview thumbnail */}
                  {isImage(file.type) ? (
                    <div
                      className="w-12 h-12 rounded-lg bg-cham-gray-50 overflow-hidden cursor-pointer shrink-0"
                      onClick={() => setPreviewFile(file)}
                    >
                      <img
                        src={file.dataUrl}
                        alt={file.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-12 h-12 rounded-lg bg-cham-red/5 flex items-center justify-center shrink-0">
                      <FileText size={20} className="text-cham-red" />
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-cham-navy truncate">
                      {file.name}
                    </p>
                    <p className="text-xs text-cham-gray-400">
                      {formatFileSize(file.size)}
                    </p>
                  </div>

                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    {isImage(file.type) && (
                      <button
                        onClick={() => setPreviewFile(file)}
                        className="p-1.5 rounded-lg hover:bg-cham-gray-50 text-cham-gray-400 hover:text-cham-navy transition-colors cursor-pointer"
                      >
                        <Eye size={14} />
                      </button>
                    )}
                    <button
                      onClick={() => removeFile(file.id)}
                      className="p-1.5 rounded-lg hover:bg-red-50 text-cham-gray-400 hover:text-red-500 transition-colors cursor-pointer"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Image Preview Modal */}
        {previewFile && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in"
            onClick={() => setPreviewFile(null)}
          >
            <div className="relative max-w-4xl max-h-[80vh]">
              <button
                onClick={() => setPreviewFile(null)}
                className="absolute -top-10 right-0 text-white/80 hover:text-white transition-colors cursor-pointer"
              >
                <X size={24} />
              </button>
              <img
                src={previewFile.dataUrl}
                alt={previewFile.name}
                className="max-w-full max-h-[80vh] object-contain rounded-xl"
              />
              <p className="text-center text-white/80 text-sm mt-2">
                {previewFile.name}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
