import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BackgroundCanvas from "@/components/canvas/BackgroundCanvas";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import ProjectsReviews from "@/components/sections/ProjectsReviews";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#060709] text-[#f3f4f6]">
      {/* Fixed Continuous 3D Car Rotation Canvas (ScrollTrigger Ping-Pong) */}
      <BackgroundCanvas />

      {/* Fixed Navigation Header */}
      <Header />

      {/* Main One-Page Content Sections (scrolling smoothly above the rotating car) */}
      <main className="relative z-10 flex-1 w-full">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. About Section (Workshop philosophy, 4 pillars & mechanical rigor) */}
        <About />

        {/* 3. Services Section (Stage 1, Stage 2, FlexFuel E85, Diagnostic & Datalogging) */}
        <Services />

        {/* 4. Projects & Reviews Section (Vehicle case studies, stock vs tuned gauges, verbatim client quotes) */}
        <ProjectsReviews />

        {/* 5. Contact Section (Quote configuration form, address Herblay 95, phone) */}
        <Contact />
      </main>

      {/* Structured Footer */}
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
