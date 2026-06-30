"use client";

import { useState, useEffect } from "react";
import {
  BookOpen,
  Users,
  Smile,
  Trophy,
  FileText,
  Upload,
  CheckCircle,
  Clock,
  HeartHandshake,
  MapPin,
  GraduationCap,
  Menu,
  X,
} from "lucide-react";

const navItems = [
  { id: "overview", label: "Tổng quan", icon: BookOpen },
  { id: "training", label: "Đào tạo", icon: GraduationCap },
  { id: "culture", label: "Văn hóa", icon: HeartHandshake },
  { id: "campuses", label: "Cơ sở", icon: MapPin },
  { id: "courses", label: "Khóa học", icon: Trophy },
  { id: "quiz", label: "Quiz", icon: CheckCircle },
  { id: "situations", label: "Tình huống", icon: Users },
  { id: "documents", label: "Tài liệu", icon: Upload },
  { id: "reflection", label: "Thu hoạch", icon: FileText },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("overview");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Update active section based on scroll position
      const sections = navItems.map((item) => item.id);
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setIsMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const y = el.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-cham-gray-100"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cham-red to-cham-red-dark flex items-center justify-center">
              <span className="text-white font-black text-sm">C</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-extrabold text-cham-navy text-sm tracking-tight">
                CHAM TA
              </span>
              <span className="text-cham-gray-400 text-xs ml-1 font-medium">
                Training Hub
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 cursor-pointer ${
                    activeSection === item.id
                      ? "bg-cham-red/10 text-cham-red"
                      : "text-cham-gray-500 hover:text-cham-navy hover:bg-cham-gray-50"
                  }`}
                >
                  <Icon size={14} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-cham-gray-500 hover:text-cham-navy hover:bg-cham-gray-50 transition-colors cursor-pointer"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white/98 backdrop-blur-md border-t border-cham-gray-100 animate-fade-in">
          <nav className="max-w-7xl mx-auto px-4 py-3 grid grid-cols-3 gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex flex-col items-center gap-1 px-2 py-2.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                    activeSection === item.id
                      ? "bg-cham-red/10 text-cham-red"
                      : "text-cham-gray-500 hover:text-cham-navy hover:bg-cham-gray-50"
                  }`}
                >
                  <Icon size={16} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
