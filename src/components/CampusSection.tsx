"use client";

import { useState } from "react";
import { MapPin, ExternalLink, Building2 } from "lucide-react";
import { campuses } from "@/data/campuses";

export default function CampusSection() {
  const [hoveredCampus, setHoveredCampus] = useState<number | null>(null);

  return (
    <section id="campuses" className="py-16 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="section-title">Hệ thống 7 cơ sở CHAM</h2>
          <p className="section-subtitle">
            Trải rộng khắp Hà Nội, thuận tiện cho học viên
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {campuses.map((campus) => (
            <div
              key={campus.id}
              className="card overflow-hidden group"
              onMouseEnter={() => setHoveredCampus(campus.id)}
              onMouseLeave={() => setHoveredCampus(null)}
            >
              {/* Image / Placeholder */}
              <div className="relative h-40 overflow-hidden">
                <CampusImage campus={campus} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                {/* Badge */}
                <div className="absolute top-3 left-3">
                  <span className="badge bg-white/90 text-cham-navy text-xs backdrop-blur-sm">
                    <MapPin size={10} />
                    {campus.district}
                  </span>
                </div>

                {/* Campus name overlay */}
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="text-white font-bold text-lg">
                    {campus.name}
                  </h3>
                </div>
              </div>

              {/* Info */}
              <div className="p-4">
                <p className="text-sm text-cham-gray-500 mb-3 line-clamp-2">
                  {campus.address}
                </p>
                <button className="text-xs font-semibold text-cham-red hover:text-cham-red-dark flex items-center gap-1 transition-colors cursor-pointer">
                  <ExternalLink size={12} />
                  Xem chi tiết
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CampusImage({ campus }: { campus: typeof campuses[0] }) {
  const [imageError, setImageError] = useState(false);

  if (imageError) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-cham-red to-cham-red-dark flex items-center justify-center">
        <Building2 size={40} className="text-white/30" />
      </div>
    );
  }

  return (
    <img
      src={campus.image}
      alt={campus.name}
      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      onError={() => setImageError(true)}
    />
  );
}
