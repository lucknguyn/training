"use client";

import { useState } from "react";
import {
  Trophy,
  GraduationCap,
  ArrowRight,
  BookOpen,
  Mic,
  PenTool,
  CheckCircle,
} from "lucide-react";
import { courses, Course } from "@/data/courses";

const categoryTabs = [
  { id: "all", label: "Tất cả" },
  { id: "L&R", label: "Listening & Reading" },
  { id: "S&W", label: "Speaking & Writing" },
];

export default function CourseSection() {
  const [activeTab, setActiveTab] = useState("all");
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const filteredCourses =
    activeTab === "all"
      ? courses
      : courses.filter((c) => c.category === activeTab);

  return (
    <section id="courses" className="py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="section-title">Khóa học tại CHAM</h2>
          <p className="section-subtitle">
            5 khóa học từ cơ bản đến nâng cao
          </p>
        </div>

        {/* Tabs */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {categoryTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                activeTab === tab.id
                  ? "bg-cham-red text-white shadow-md"
                  : "bg-white text-cham-gray-500 hover:text-cham-navy hover:bg-cham-gray-50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Course Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="card overflow-hidden group cursor-pointer"
              onClick={() => setSelectedCourse(course)}
            >
              {/* Color bar */}
              <div
                className="h-1.5"
                style={{ backgroundColor: course.color }}
              />

              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${course.color}15` }}
                  >
                    {course.category === "S&W" ? (
                      course.name.includes("Speaking") ? (
                        <Mic size={20} style={{ color: course.color }} />
                      ) : (
                        <PenTool size={20} style={{ color: course.color }} />
                      )
                    ) : (
                      <BookOpen size={20} style={{ color: course.color }} />
                    )}
                  </div>
                  <div>
                    <h3 className="font-bold text-cham-navy text-base">
                      {course.name}
                    </h3>
                    <span className="badge badge-navy text-xs">
                      {course.category}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-cham-gray-500 mb-3">
                  {course.targetAudience}
                </p>

                {/* Levels */}
                <div className="flex items-center gap-2 mb-4">
                  {course.inputLevel && (
                    <>
                      <span className="badge bg-cham-gray-100 text-cham-gray-600 text-xs">
                        Đầu vào: {course.inputLevel}
                      </span>
                      <ArrowRight size={12} className="text-cham-gray-300" />
                    </>
                  )}
                  <span
                    className="badge text-xs text-white"
                    style={{ backgroundColor: course.color }}
                  >
                    Đầu ra: {course.outputLevel}
                  </span>
                </div>

                {/* Highlights */}
                <div className="space-y-1.5">
                  {course.highlights.slice(0, 3).map((h, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2 text-xs text-cham-gray-600"
                    >
                      <CheckCircle
                        size={12}
                        className="mt-0.5 shrink-0"
                        style={{ color: course.color }}
                      />
                      <span>{h}</span>
                    </div>
                  ))}
                  {course.highlights.length > 3 && (
                    <p className="text-xs text-cham-gray-400 pl-5">
                      +{course.highlights.length - 3} nội dung khác
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
