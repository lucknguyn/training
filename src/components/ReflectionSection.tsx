"use client";

import { useState, useEffect, useCallback } from "react";
import {
  FileText,
  Save,
  Copy,
  Download,
  CheckCircle,
  User,
  Calendar,
  BookOpen,
  Lightbulb,
  Target,
  HeartHandshake,
  MessageSquare,
} from "lucide-react";

interface ReflectionForm {
  fullName: string;
  trainingDate: string;
  session: string;
  learnings: string;
  improvements: string;
  application: string;
  notes: string;
}

const STORAGE_KEY = "cham-training-hub-reflection";

const emptyForm: ReflectionForm = {
  fullName: "",
  trainingDate: "",
  session: "",
  learnings: "",
  improvements: "",
  application: "",
  notes: "",
};

export default function ReflectionSection() {
  const [form, setForm] = useState<ReflectionForm>(emptyForm);
  const [savedMessage, setSavedMessage] = useState("");

  // Load draft from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setForm(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to load reflection draft:", e);
    }
  }, []);

  const updateField = (field: keyof ReflectionForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const saveDraft = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(form));
      setSavedMessage("Đã lưu bản nháp!");
      setTimeout(() => setSavedMessage(""), 2000);
    } catch (e) {
      console.error("Failed to save reflection draft:", e);
    }
  };

  const copyContent = () => {
    const content = `BÀI THU HOẠCH - CHAM TA TRAINING
===================================
Họ tên: ${form.fullName}
Ngày training: ${form.trainingDate}
Buổi đào tạo: ${form.session}

ĐIỀU EM HỌC ĐƯỢC SAU TRAINING:
${form.learnings}

ĐIỂM EM CẦN CẢI THIỆN:
${form.improvements}

CÁCH EM SẼ ÁP DỤNG 3 XIN VÀ 5 LUÔN KHI LÀM TRỢ GIẢNG:
${form.application}

GHI CHÚ THÊM:
${form.notes}`;

    navigator.clipboard.writeText(content).then(() => {
      setSavedMessage("Đã copy nội dung!");
      setTimeout(() => setSavedMessage(""), 2000);
    });
  };

  const exportPDF = async () => {
    try {
      const { jsPDF } = await import("jspdf");
      const doc = new jsPDF();

      // Title
      doc.setFontSize(16);
      doc.text("BAI THU HOACH - CHAM TA TRAINING", 20, 20);

      doc.setFontSize(11);
      let y = 35;

      const addSection = (label: string, value: string) => {
        doc.setFont("helvetica", "bold");
        doc.text(label, 20, y);
        y += 7;
        doc.setFont("helvetica", "normal");
        const lines = doc.splitTextToSize(value || "(Chua dien)", 170);
        doc.text(lines, 20, y);
        y += lines.length * 6 + 5;

        if (y > 270) {
          doc.addPage();
          y = 20;
        }
      };

      addSection("Ho ten:", form.fullName);
      addSection("Ngay training:", form.trainingDate);
      addSection("Buoi dao tao:", form.session);
      addSection("Dieu em hoc duoc:", form.learnings);
      addSection("Diem can cai thien:", form.improvements);
      addSection("Cach ap dung 3 Xin va 5 Luon:", form.application);
      addSection("Ghi chu them:", form.notes);

      doc.save(`bai-thu-hoach-${form.fullName || "cham"}.pdf`);
      setSavedMessage("Đã export PDF!");
      setTimeout(() => setSavedMessage(""), 2000);
    } catch (e) {
      console.error("Failed to export PDF:", e);
      setSavedMessage("Lỗi export PDF");
      setTimeout(() => setSavedMessage(""), 2000);
    }
  };

  return (
    <section id="reflection" className="py-16 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="section-title">Bài thu hoạch</h2>
          <p className="section-subtitle">
            Viết bài thu hoạch sau mỗi buổi đào tạo
          </p>
        </div>

        <div className="card-static p-6 sm:p-8">
          <div className="space-y-5">
            {/* Full name */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-cham-navy mb-2">
                <User size={14} className="text-cham-red" />
                Họ tên
              </label>
              <input
                type="text"
                value={form.fullName}
                onChange={(e) => updateField("fullName", e.target.value)}
                placeholder="Nhập họ tên đầy đủ"
                className="w-full px-4 py-2.5 rounded-xl border border-cham-gray-200 text-sm focus:outline-none focus:border-cham-red focus:ring-2 focus:ring-cham-red/10 transition-all"
              />
            </div>

            {/* Training date */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-cham-navy mb-2">
                <Calendar size={14} className="text-cham-red" />
                Ngày training
              </label>
              <input
                type="date"
                value={form.trainingDate}
                onChange={(e) => updateField("trainingDate", e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-cham-gray-200 text-sm focus:outline-none focus:border-cham-red focus:ring-2 focus:ring-cham-red/10 transition-all"
              />
            </div>

            {/* Session */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-cham-navy mb-2">
                <BookOpen size={14} className="text-cham-red" />
                Buổi đào tạo đã tham gia
              </label>
              <select
                value={form.session}
                onChange={(e) => updateField("session", e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-cham-gray-200 text-sm focus:outline-none focus:border-cham-red focus:ring-2 focus:ring-cham-red/10 transition-all bg-white"
              >
                <option value="">-- Chọn buổi --</option>
                <option value="Buổi 1: Giới thiệu CHAM & Văn hóa">
                  Buổi 1: Giới thiệu CHAM & Văn hóa
                </option>
                <option value="Buổi 2: Thuyết trình nhóm & Khóa học">
                  Buổi 2: Thuyết trình nhóm & Khóa học
                </option>
                <option value="Buổi 3: Coming soon">
                  Buổi 3: Coming soon
                </option>
                <option value="Buổi 4: Coming soon">
                  Buổi 4: Coming soon
                </option>
                <option value="Buổi 5: Coming soon">
                  Buổi 5: Coming soon
                </option>
              </select>
            </div>

            {/* Learnings */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-cham-navy mb-2">
                <Lightbulb size={14} className="text-cham-red" />
                Điều em học được sau training
              </label>
              <textarea
                value={form.learnings}
                onChange={(e) => updateField("learnings", e.target.value)}
                placeholder="Chia sẻ những điều em học được..."
                rows={4}
                className="w-full px-4 py-2.5 rounded-xl border border-cham-gray-200 text-sm focus:outline-none focus:border-cham-red focus:ring-2 focus:ring-cham-red/10 transition-all resize-none"
              />
            </div>

            {/* Improvements */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-cham-navy mb-2">
                <Target size={14} className="text-cham-red" />
                Điểm em cần cải thiện
              </label>
              <textarea
                value={form.improvements}
                onChange={(e) => updateField("improvements", e.target.value)}
                placeholder="Những điểm cần cải thiện..."
                rows={3}
                className="w-full px-4 py-2.5 rounded-xl border border-cham-gray-200 text-sm focus:outline-none focus:border-cham-red focus:ring-2 focus:ring-cham-red/10 transition-all resize-none"
              />
            </div>

            {/* Application */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-cham-navy mb-2">
                <HeartHandshake size={14} className="text-cham-red" />
                Cách em sẽ áp dụng 3 Xin và 5 Luôn khi làm trợ giảng
              </label>
              <textarea
                value={form.application}
                onChange={(e) => updateField("application", e.target.value)}
                placeholder="Chia sẻ cách em sẽ áp dụng..."
                rows={4}
                className="w-full px-4 py-2.5 rounded-xl border border-cham-gray-200 text-sm focus:outline-none focus:border-cham-red focus:ring-2 focus:ring-cham-red/10 transition-all resize-none"
              />
            </div>

            {/* Notes */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-cham-navy mb-2">
                <MessageSquare size={14} className="text-cham-red" />
                Ghi chú thêm
              </label>
              <textarea
                value={form.notes}
                onChange={(e) => updateField("notes", e.target.value)}
                placeholder="Ghi chú, cảm nghĩ thêm..."
                rows={3}
                className="w-full px-4 py-2.5 rounded-xl border border-cham-gray-200 text-sm focus:outline-none focus:border-cham-red focus:ring-2 focus:ring-cham-red/10 transition-all resize-none"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3 mt-8 pt-6 border-t border-cham-gray-100">
            <button onClick={saveDraft} className="btn-primary">
              <Save size={14} />
              Lưu bản nháp
            </button>
            <button onClick={copyContent} className="btn-secondary">
              <Copy size={14} />
              Copy nội dung
            </button>
            <button onClick={exportPDF} className="btn-secondary">
              <Download size={14} />
              Export PDF
            </button>

            {savedMessage && (
              <span className="flex items-center gap-1 text-sm text-emerald-600 font-medium animate-fade-in">
                <CheckCircle size={14} />
                {savedMessage}
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
