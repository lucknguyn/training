"use client";

import { BookOpen, MapPin, Users, Calendar, Target } from "lucide-react";

const timelineEvents = [
  {
    year: "2016",
    title: "Thành lập CHAM TOEIC",
    description: "Ngày 1/11/2016, CHAM TOEIC chính thức ra đời.",
    icon: Calendar,
  },
  {
    year: "2023",
    title: "Đổi tên thành CHAM",
    description: "Đổi tên/thương hiệu, khẳng định sứ mệnh CHAMPION.",
    icon: Target,
  },
  {
    year: "Hiện tại",
    title: "7 cơ sở, 80 trợ giảng",
    description: "200+ nhân sự, hệ thống cơ sở trải rộng Hà Nội.",
    icon: Users,
  },
];

export default function OverviewSection() {
  return (
    <section id="overview" className="py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="section-title">Tổng quan CHAM TOEIC</h2>
          <p className="section-subtitle">
            Hành trình từ 2016 đến nay — vì mục tiêu TOEIC của bạn
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Left: Story */}
          <div className="card-static p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-cham-red/10 flex items-center justify-center">
                <BookOpen size={20} className="text-cham-red" />
              </div>
              <h3 className="text-xl font-bold text-cham-navy">
                Câu chuyện CHAM
              </h3>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-cham-gray-600">
              <p>
                <strong className="text-cham-navy">CHAM TOEIC</strong> là trung
                tâm luyện thi TOEIC chuyên nghiệp, được thành lập ngày{" "}
                <strong className="text-cham-red">1/11/2016</strong> với{" "}
                <strong className="text-cham-navy">
                  quá trình hình thành và phát triển gần 10 năm
                </strong>
                .
              </p>

              <p>
                CHAM viết tắt của{" "}
                <strong className="text-cham-red">
                  CHAMPION / CHAMPIONS — Những Nhà Vô Địch
                </strong>
                . Sứ mệnh: Giúp sinh viên và người đi làm{" "}
                <em className="font-semibold">chinh phục</em> mục tiêu TOEIC.
              </p>

              <p>
                CHAM EDU hiện có{" "}
                <strong className="text-cham-navy">7 cơ sở</strong> trải rộng
                khắp Hà Nội, cơ sở chính tại{" "}
                <strong>Hồ Tùng Mậu</strong>. Đội ngũ gồm khoảng{" "}
                <strong className="text-cham-navy">80 bạn trợ giảng</strong> và{" "}
                <strong className="text-cham-navy">200+ nhân sự</strong>.
              </p>

              <p>
                CHAM hướng tới môi trường học tập{" "}
                <strong>thân thiện, chuyên nghiệp</strong>, đồng hành cùng học
                viên trên hành trình chinh phục TOEIC.
              </p>
            </div>

            {/* Key stats inline */}
            <div className="grid grid-cols-3 gap-3 mt-6 pt-6 border-t border-cham-gray-100">
              <div className="text-center">
                <div className="flex items-center justify-center gap-1.5 text-cham-red mb-1">
                  <MapPin size={14} />
                  <span className="text-xl font-black">7</span>
                </div>
                <span className="text-xs text-cham-gray-400">Cơ sở</span>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1.5 text-cham-navy mb-1">
                  <Users size={14} />
                  <span className="text-xl font-black">80</span>
                </div>
                <span className="text-xs text-cham-gray-400">Trợ giảng</span>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1.5 text-cham-yellow mb-1">
                  <Users size={14} />
                  <span className="text-xl font-black">200+</span>
                </div>
                <span className="text-xs text-cham-gray-400">Nhân sự</span>
              </div>
            </div>
          </div>

          {/* Right: Timeline */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-cham-navy/10 flex items-center justify-center">
                <Calendar size={20} className="text-cham-navy" />
              </div>
              <h3 className="text-xl font-bold text-cham-navy">
                Hành trình phát triển
              </h3>
            </div>

            <div className="relative pl-8">
              {/* Timeline line */}
              <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-gradient-to-b from-cham-red via-cham-yellow to-cham-navy rounded-full" />

              {timelineEvents.map((event, index) => {
                const Icon = event.icon;
                return (
                  <div key={index} className="relative mb-8 last:mb-0">
                    {/* Timeline dot */}
                    <div className="absolute -left-8 top-1 w-6 h-6 rounded-full bg-white border-2 border-cham-red flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-cham-red" />
                    </div>

                    <div className="card p-5">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="badge badge-red text-xs">
                          {event.year}
                        </span>
                      </div>
                      <h4 className="font-bold text-cham-navy text-base mb-1">
                        {event.title}
                      </h4>
                      <p className="text-sm text-cham-gray-500">
                        {event.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
