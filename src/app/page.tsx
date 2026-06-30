import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import OverviewSection from "@/components/OverviewSection";
import TrainingSection from "@/components/TrainingSection";
import CultureSection from "@/components/CultureSection";
import CampusSection from "@/components/CampusSection";
import CourseSection from "@/components/CourseSection";
import QuizSection from "@/components/QuizSection";
import SituationSection from "@/components/SituationSection";
import DocumentSection from "@/components/DocumentSection";
import ReflectionSection from "@/components/ReflectionSection";
import AdminGuide from "@/components/AdminGuide";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <OverviewSection />
        <TrainingSection />
        <CultureSection />
        <CampusSection />
        <CourseSection />
        <QuizSection />
        <SituationSection />
        <DocumentSection />
        <ReflectionSection />
        <AdminGuide />
      </main>
      <Footer />
    </>
  );
}
