"use client";

import { useState } from "react";
import {
  GraduationCap,
  CheckCircle,
  Clock,
  Lock,
  ChevronDown,
  ChevronUp,
  X,
} from "lucide-react";
import { trainings, Training, type TrainingSection as TrainingSectionType } from "@/data/trainings";

function TrainingDetailModal({
  training,
  onClose,
}: {
  training: Training;
  onClose: () => void;
}) {
  const [expandedSection, setExpandedSection] = useState<number | null>(0);

  if (training.status === "upcoming") {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      >
        <div
          className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl animate-scale-in"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="text-center">
            <div className="w-16 h-16 rounded-2xl bg-cham-gray-100 flex items-center justify-center mx-auto mb-4">
              <Clock size={28} className="text-cham-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-cham-navy mb-2">
              {training.title}: {training.subtitle}
            </h3>
            <p className="text-cham-gray-500 text-sm mb-6">
              Nội dung buổi này sẽ được cập nhật sau khi hoàn thành buổi đào
              tạo.
            </p>
            <button onClick={onClose} className="btn-secondary">
              Đóng
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-20 bg-black/40 backdrop-blur-sm animate-fade-in overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-3xl shadow-2xl animate-scale-in mb-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-cham-gray-100">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="badge badge-green">
                <CheckCircle size={12} />
                Đã hoàn thành
              </span>
            </div>
            <h3 className="text-xl font-bold text-cham-navy">
              {training.title}: {training.subtitle}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-cham-gray-50 text-cham-gray-400 hover:text-cham-navy transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content - Accordion */}
        <div className="p-6">
          <div className="space-y-3">
            {training.sections.map((section, index) => (
              <div
                key={index}
                className="border border-cham-gray-100 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() =>
                    setExpandedSection(
                      expandedSection === index ? null : index
                    )
                  }
                  className="w-full flex items-center justify-between p-4 text-left hover:bg-cham-gray-50 transition-colors cursor-pointer"
                >
                  <h4 className="font-semibold text-cham-navy text-sm">
                    {section.title}
                  </h4>
                  {expandedSection === index ? (
                    <ChevronUp size={16} className="text-cham-gray-400" />
                  ) : (
                    <ChevronDown size={16} className="text-cham-gray-400" />
                  )}
                </button>

                {expandedSection === index && (
                  <div className="px-4 pb-4 animate-fade-in">
                    <p className="text-sm text-cham-gray-600 mb-3">
                      {section.content}
                    </p>

                    {section.items && section.items.length > 0 && (
                      <ul className="space-y-2">
                        {section.items.map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-sm text-cham-gray-600"
                          >
                            <CheckCircle
                              size={14}
                              className="text-cham-red mt-0.5 shrink-0"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.subsections && (
                      <div className="space-y-4 mt-3">
                        {section.subsections.map((sub, i) => (
                          <div
                            key={i}
                            className="bg-cham-cream rounded-xl p-4"
                          >
                            <h5 className="font-bold text-cham-navy text-sm mb-1">
                              {sub.title}
                            </h5>
                            <p className="text-xs text-cham-gray-500 mb-2">
                              {sub.description}
                            </p>
                            {sub.items && (
                              <div className="flex flex-wrap gap-2">
                                {sub.items.map((item, j) => (
                                  <span
                                    key={j}
                                    className="badge badge-red text-xs"
                                  >
                                    {item}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TrainingSection() {
  const [selectedTraining, setSelectedTraining] = useState<Training | null>(
    null
  );

  return (
    <section id="training" className="py-16 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="section-title">Lộ trình đào tạo</h2>
          <p className="section-subtitle">
            5 buổi đào tạo từ cơ bản đến nâng cao
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {trainings.map((training) => (
            <div
              key={training.id}
              onClick={() => setSelectedTraining(training)}
              className={`card p-5 cursor-pointer relative group ${
                training.status === "upcoming" ? "opacity-60" : ""
              }`}
            >
              {/* Status badge */}
              {training.status === "completed" && (
                <span className="badge badge-green text-xs mb-3">
                  <CheckCircle size={10} />
                  Đã cập nhật
                </span>
              )}
              {training.status === "upcoming" && (
                <span className="badge badge-yellow text-xs mb-3">
                  <Clock size={10} />
                  Coming soon
                </span>
              )}

              {/* Icon */}
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition-transform group-hover:scale-110 ${
                  training.status === "completed"
                    ? "bg-cham-red/10"
                    : "bg-cham-gray-100"
                }`}
              >
                {training.status === "completed" ? (
                  <GraduationCap size={22} className="text-cham-red" />
                ) : (
                  <Lock size={22} className="text-cham-gray-300" />
                )}
              </div>

              <h3 className="font-bold text-cham-navy text-base mb-1">
                {training.title}
              </h3>
              <p className="text-xs text-cham-gray-500 line-clamp-2">
                {training.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedTraining && (
        <TrainingDetailModal
          training={selectedTraining}
          onClose={() => setSelectedTraining(null)}
        />
      )}
    </section>
  );
}
