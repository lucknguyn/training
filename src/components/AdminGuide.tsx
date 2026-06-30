"use client";

import {
  Settings,
  Database,
  FileText,
  Image as ImageIcon,
  Upload,
  Code,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useState } from "react";

const guides = [
  {
    icon: Code,
    title: "Thêm buổi đào tạo mới",
    description: "Sửa file src/data/trainings.ts",
    detail:
      'Mở file trainings.ts, thêm một object mới vào mảng trainings[] với id, title, subtitle, status, sections. Đổi status từ "upcoming" sang "completed" khi buổi đào tạo hoàn tất.',
  },
  {
    icon: Database,
    title: "Thêm câu hỏi quiz",
    description: "Sửa file src/data/quizzes.ts",
    detail:
      "Thêm object mới vào mảng quizzes[] với question, options[], correctAnswer, explanation. Dùng needsConfirmation: true nếu đáp án cần xác nhận.",
  },
  {
    icon: FileText,
    title: "Thêm khóa học",
    description: "Sửa file src/data/courses.ts",
    detail:
      "Thêm object Course mới vào mảng courses[] với name, category, targetAudience, inputLevel, outputLevel, highlights[].",
  },
  {
    icon: ImageIcon,
    title: "Thêm cơ sở",
    description: "Sửa file src/data/campuses.ts",
    detail:
      "Thêm object Campus mới vào mảng campuses[]. Đặt ảnh cơ sở vào public/images/campuses/ với tên campus-N.png.",
  },
  {
    icon: ImageIcon,
    title: "Thêm ảnh/file tĩnh",
    description: "Bỏ vào public/images hoặc public/files",
    detail:
      "Ảnh đặt trong public/images, file tài liệu đặt trong public/files. Truy cập qua URL /images/ten-file hoặc /files/ten-file.",
  },
  {
    icon: Upload,
    title: "Upload thật cho mọi người thấy",
    description: "Dùng Supabase Storage hoặc Vercel Blob",
    detail:
      "Thay thế localStorage bằng Supabase Storage hoặc Vercel Blob API. Code đã được chuẩn bị sẵn interface để dễ chuyển đổi.",
  },
];

export default function AdminGuide() {
  const [expandedGuide, setExpandedGuide] = useState<number | null>(null);

  return (
    <section className="py-16 px-4 sm:px-6 bg-white">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 badge-navy px-3 py-1 rounded-full mb-3 text-xs font-semibold bg-cham-navy/10 text-cham-navy">
            <Settings size={12} />
            Dành cho Admin
          </div>
          <h2 className="section-title text-2xl">Hướng dẫn cập nhật dữ liệu</h2>
          <p className="section-subtitle">
            Cách thêm/sửa nội dung cho website
          </p>
        </div>

        <div className="space-y-2">
          {guides.map((guide, index) => {
            const Icon = guide.icon;
            const isExpanded = expandedGuide === index;

            return (
              <div
                key={index}
                className="border border-cham-gray-100 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() =>
                    setExpandedGuide(isExpanded ? null : index)
                  }
                  className="w-full flex items-center gap-3 p-4 text-left hover:bg-cham-gray-50 transition-colors cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-lg bg-cham-navy/5 flex items-center justify-center shrink-0">
                    <Icon size={16} className="text-cham-navy" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-cham-navy text-sm">
                      {guide.title}
                    </h4>
                    <p className="text-xs text-cham-gray-400">
                      {guide.description}
                    </p>
                  </div>
                  {isExpanded ? (
                    <ChevronUp size={16} className="text-cham-gray-400" />
                  ) : (
                    <ChevronDown size={16} className="text-cham-gray-400" />
                  )}
                </button>

                {isExpanded && (
                  <div className="px-4 pb-4 animate-fade-in">
                    <div className="ml-11 p-3 rounded-xl bg-cham-cream text-sm text-cham-gray-600">
                      {guide.detail}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
