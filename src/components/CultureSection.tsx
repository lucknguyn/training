"use client";

import { useState } from "react";
import {
  HeartHandshake,
  Flame,
  Target,
  Lightbulb,
  Link2,
  Heart,
  Smile,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { coreValues, culturePrinciples } from "@/data/culture";

const valueIcons: Record<string, React.ElementType> = {
  flame: Flame,
  target: Target,
  lightbulb: Lightbulb,
  link: Link2,
  heart: Heart,
};

const valueColors = [
  "from-red-500 to-rose-600",
  "from-orange-500 to-amber-600",
  "from-yellow-500 to-amber-500",
  "from-blue-500 to-indigo-600",
  "from-pink-500 to-rose-500",
];

export default function CultureSection() {
  const [expandedValue, setExpandedValue] = useState<string | null>(null);

  return (
    <section id="culture" className="py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="section-title">Văn hóa CHAM</h2>
          <p className="section-subtitle">
            3 Xin - 5 Luôn và 5 giá trị cốt lõi
          </p>
        </div>

        {/* 3 Xin & 5 Luôn */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {culturePrinciples.map((principle) => (
            <div key={principle.id} className="card-static p-6">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    principle.id === "3-xin"
                      ? "bg-cham-red/10"
                      : "bg-cham-navy/10"
                  }`}
                >
                  {principle.id === "3-xin" ? (
                    <Smile size={20} className="text-cham-red" />
                  ) : (
                    <HeartHandshake size={20} className="text-cham-navy" />
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-cham-navy">
                    {principle.title}
                  </h3>
                  <p className="text-xs text-cham-gray-400">
                    {principle.description}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                {principle.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 rounded-xl bg-cham-cream hover:bg-cham-red/5 transition-colors"
                  >
                    <div className="w-7 h-7 rounded-lg bg-white shadow-sm flex items-center justify-center shrink-0">
                      <span className="text-xs font-bold text-cham-red">
                        {index + 1}
                      </span>
                    </div>
                    <span className="text-sm font-medium text-cham-navy">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* 5 Core Values */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-cham-yellow/20 flex items-center justify-center">
              <Flame size={20} className="text-cham-yellow" />
            </div>
            <h3 className="text-xl font-bold text-cham-navy">
              5 Giá trị cốt lõi
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {coreValues.map((value, index) => {
              const Icon = valueIcons[value.icon] || Flame;
              const isExpanded = expandedValue === value.id;

              return (
                <div
                  key={value.id}
                  className={`card-static overflow-hidden cursor-pointer transition-all duration-300 ${
                    isExpanded ? "sm:col-span-2 lg:col-span-2" : ""
                  }`}
                  onClick={() =>
                    setExpandedValue(isExpanded ? null : value.id)
                  }
                >
                  <div
                    className={`h-1.5 bg-gradient-to-r ${valueColors[index]}`}
                  />
                  <div className="p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className={`w-10 h-10 rounded-xl bg-gradient-to-br ${valueColors[index]} flex items-center justify-center`}
                      >
                        <Icon size={18} className="text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-cham-navy text-base">
                          {value.title}
                        </h4>
                        <span className="text-xs text-cham-gray-400">
                          Giá trị #{index + 1}
                        </span>
                      </div>
                      {isExpanded ? (
                        <ChevronUp size={16} className="text-cham-gray-400" />
                      ) : (
                        <ChevronDown
                          size={16}
                          className="text-cham-gray-400"
                        />
                      )}
                    </div>

                    {isExpanded && (
                      <p className="text-sm text-cham-gray-600 leading-relaxed animate-fade-in">
                        {value.description}
                      </p>
                    )}

                    {!isExpanded && (
                      <p className="text-xs text-cham-gray-400 line-clamp-2">
                        {value.description}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
