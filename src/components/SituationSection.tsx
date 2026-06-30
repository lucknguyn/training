"use client";

import { useState } from "react";
import {
  Users,
  ChevronDown,
  ChevronUp,
  Smile,
  Eye,
  HeartHandshake,
  Link2,
  Lightbulb,
  AlertTriangle,
} from "lucide-react";
import { situations } from "@/data/situations";

const principleIcons: Record<string, React.ElementType> = {
  "Mỉm cười": Smile,
  "Thấu hiểu": Eye,
  "Động viên": HeartHandshake,
  "Kết nối": Link2,
  "Giải pháp": Lightbulb,
};

const principleColors: Record<string, string> = {
  "Mỉm cười": "bg-pink-50 text-pink-600 border-pink-200",
  "Thấu hiểu": "bg-blue-50 text-blue-600 border-blue-200",
  "Động viên": "bg-amber-50 text-amber-600 border-amber-200",
  "Kết nối": "bg-purple-50 text-purple-600 border-purple-200",
  "Giải pháp": "bg-emerald-50 text-emerald-600 border-emerald-200",
};

export default function SituationSection() {
  const [expandedSituation, setExpandedSituation] = useState<number | null>(
    null
  );

  return (
    <section id="situations" className="py-16 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="section-title">Tình huống trợ giảng</h2>
          <p className="section-subtitle">
            Xử lý tình huống theo văn hóa 5 Luôn
          </p>
        </div>

        <div className="space-y-4">
          {situations.map((situation) => {
            const isExpanded = expandedSituation === situation.id;

            return (
              <div
                key={situation.id}
                className="card-static overflow-hidden"
              >
                <button
                  onClick={() =>
                    setExpandedSituation(isExpanded ? null : situation.id)
                  }
                  className="w-full flex items-center gap-4 p-5 text-left hover:bg-cham-gray-50 transition-colors cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-cham-red/10 flex items-center justify-center shrink-0">
                    <AlertTriangle size={18} className="text-cham-red" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-cham-navy text-base">
                      {situation.title}
                    </h3>
                    <p className="text-sm text-cham-gray-500 mt-0.5">
                      {situation.scenario}
                    </p>
                  </div>
                  <div className="shrink-0">
                    {isExpanded ? (
                      <ChevronUp size={18} className="text-cham-gray-400" />
                    ) : (
                      <span className="text-xs font-semibold text-cham-red flex items-center gap-1">
                        Xem hướng xử lý
                        <ChevronDown size={14} />
                      </span>
                    )}
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-5 pb-5 animate-fade-in">
                    <div className="pl-14 space-y-3">
                      {situation.approaches.map((approach, index) => {
                        const Icon =
                          principleIcons[approach.principle] || Smile;
                        const colorClass =
                          principleColors[approach.principle] || "";

                        return (
                          <div
                            key={index}
                            className={`flex items-start gap-3 p-3 rounded-xl border ${colorClass}`}
                          >
                            <div className="w-8 h-8 rounded-lg bg-white/80 flex items-center justify-center shrink-0 shadow-sm">
                              <Icon size={14} />
                            </div>
                            <div>
                              <h4 className="font-semibold text-sm mb-0.5">
                                {approach.principle}
                              </h4>
                              <p className="text-xs opacity-80">
                                {approach.action}
                              </p>
                            </div>
                          </div>
                        );
                      })}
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
