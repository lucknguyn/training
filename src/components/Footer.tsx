import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-8 px-4 sm:px-6 border-t border-cham-gray-100">
      <div className="max-w-7xl mx-auto text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-cham-red to-cham-red-dark flex items-center justify-center">
            <span className="text-white font-black text-xs">C</span>
          </div>
          <span className="font-bold text-cham-navy text-sm">
            CHAM TA Training Hub
          </span>
        </div>

        <p className="text-xs text-cham-gray-400 mb-1">
          Cổng đào tạo trợ giảng CHAM TOEIC
        </p>

        <p className="text-xs text-cham-gray-300 flex items-center justify-center gap-1">
          Made with <Heart size={10} className="text-cham-red" /> by CHAM Team
          — CHAMPION 🏆
        </p>
      </div>
    </footer>
  );
}
