"use client";

import {
  BookOpen,
  Users,
  MapPin,
  Trophy,
  HeartHandshake,
  Smile,
  Star,
  GraduationCap,
  ArrowRight,
} from "lucide-react";

const stats = [
  { label: "Buổi đã cập nhật", value: "2", icon: BookOpen, color: "bg-cham-red/10 text-cham-red" },
  { label: "Cơ sở", value: "7", icon: MapPin, color: "bg-blue-50 text-blue-600" },
  { label: "Trợ giảng", value: "80", icon: Users, color: "bg-emerald-50 text-emerald-600" },
  { label: "Nhân sự", value: "200+", icon: GraduationCap, color: "bg-purple-50 text-purple-600" },
  { label: "Xin", value: "3", icon: Smile, color: "bg-amber-50 text-amber-600" },
  { label: "Luôn", value: "5", icon: HeartHandshake, color: "bg-pink-50 text-pink-600" },
  { label: "Giá trị cốt lõi", value: "5", icon: Star, color: "bg-indigo-50 text-indigo-600" },
  { label: "Nhóm khóa học", value: "5", icon: Trophy, color: "bg-teal-50 text-teal-600" },
];

export default function HeroSection() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const y = el.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section className="relative pt-24 pb-16 px-4 sm:px-6 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-cham-red/5 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-cham-yellow/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-cham-red/3 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Main Hero */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 badge-red px-4 py-1.5 rounded-full mb-6 text-sm font-semibold bg-cham-red/10 text-cham-red">
            <Trophy size={14} />
            Cổng Đào Tạo Trợ Giảng CHAM
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-cham-navy tracking-tight mb-4">
            CHAM TA{" "}
            <span className="gradient-text">Training Hub</span>
          </h1>

          <p className="text-lg sm:text-xl text-cham-gray-500 max-w-2xl mx-auto mb-6 leading-relaxed">
            Tổng hợp nội dung đào tạo trợ giảng CHAM TOEIC
          </p>

          {/* Mission */}
          <div className="glass-card inline-block px-6 py-3 mb-8">
            <p className="text-sm sm:text-base font-medium text-cham-navy">
              🏆{" "}
              <span className="font-bold text-cham-red">CHAMPION</span> — Sứ
              mệnh trao{" "}
              <span className="font-bold">1 triệu sinh viên và người đi làm</span>{" "}
              khả năng chinh phục mục tiêu TOEIC
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => scrollTo("training")}
              className="btn-primary"
            >
              <BookOpen size={16} />
              Xem buổi đào tạo
            </button>
            <button
              onClick={() => scrollTo("quiz")}
              className="btn-secondary"
            >
              <Star size={16} />
              Làm quiz buổi 2
            </button>
            <button
              onClick={() => scrollTo("reflection")}
              className="btn-secondary"
            >
              <ArrowRight size={16} />
              Viết bài thu hoạch
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-4xl mx-auto">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="card p-4 text-center group"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div
                  className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform`}
                >
                  <Icon size={18} />
                </div>
                <div className="text-2xl font-black text-cham-navy">
                  {stat.value}
                </div>
                <div className="text-xs text-cham-gray-400 font-medium mt-0.5">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
