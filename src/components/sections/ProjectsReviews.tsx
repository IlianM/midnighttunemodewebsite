"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ProjectCase {
  id: string;
  category: "bmw-1" | "bmw-3" | "bmw-5" | "seat" | "golf";
  vehicle: string;
  generation: string;
  engine: string;
  intervention: string;
  stockPower: number; // in ch
  tunedPower: number; // in ch
  stockTorque: number; // in Nm
  tunedTorque: number; // in Nm
}

const projectCases: ProjectCase[] = [
  // --- BMW Série 1 (Générations E & F) ---
  {
    id: "bmw-118d-f20",
    category: "bmw-1",
    vehicle: "BMW 118d 2.0L",
    generation: "Génération F20 (2011 - 2015)",
    engine: "Diesel 2.0L Turbo N47 • Boîte ZF8 / BVM",
    intervention: "Stage 1 Sur-Mesure",
    stockPower: 143,
    tunedPower: 185,
    stockTorque: 320,
    tunedTorque: 400,
  },
  {
    id: "bmw-120d-e87",
    category: "bmw-1",
    vehicle: "BMW 120d 2.0L",
    generation: "Génération E87 (2007 - 2011)",
    engine: "Diesel 2.0L Turbo N47 • Boîte Manuelle",
    intervention: "Stage 1 Sur-Mesure",
    stockPower: 177,
    tunedPower: 215,
    stockTorque: 350,
    tunedTorque: 430,
  },
  {
    id: "bmw-123d-e82",
    category: "bmw-1",
    vehicle: "BMW 123d 2.0L Bi-Turbo",
    generation: "Génération E82 Coupé (2007 - 2013)",
    engine: "Diesel 2.0L Bi-Turbo N47 • Boîte Manuelle",
    intervention: "Stage 1 Sur-Mesure Performance",
    stockPower: 204,
    tunedPower: 250,
    stockTorque: 400,
    tunedTorque: 480,
  },
  {
    id: "bmw-120d-f20",
    category: "bmw-1",
    vehicle: "BMW 120d 2.0L",
    generation: "Génération F20 (2011 - 2015)",
    engine: "Diesel 2.0L TwinPower Turbo • 184ch",
    intervention: "Stage 1 Sur-Mesure",
    stockPower: 184,
    tunedPower: 225,
    stockTorque: 380,
    tunedTorque: 450,
  },
  {
    id: "bmw-118d-e87",
    category: "bmw-1",
    vehicle: "BMW 118d 2.0L",
    generation: "Génération E87 (2004 - 2007)",
    engine: "Diesel 2.0L Turbo M47 • Boîte Manuelle",
    intervention: "Stage 1 Sur-Mesure",
    stockPower: 122,
    tunedPower: 160,
    stockTorque: 280,
    tunedTorque: 360,
  },

  // --- BMW Série 3 (Générations E & F) ---
  {
    id: "bmw-330d-f30",
    category: "bmw-3",
    vehicle: "BMW 330d 3.0L 6-en-ligne",
    generation: "Génération F30 (2012 - 2015)",
    engine: "Diesel 3.0L Mono-Turbo N57 • Boîte ZF8",
    intervention: "Stage 1 Sur-Mesure + Gestion Boîte",
    stockPower: 258,
    tunedPower: 320,
    stockTorque: 560,
    tunedTorque: 680,
  },
  {
    id: "bmw-320d-f30",
    category: "bmw-3",
    vehicle: "BMW 320d 2.0L",
    generation: "Génération F30 (2012 - 2015)",
    engine: "Diesel 2.0L Turbo N47 • 184ch",
    intervention: "Stage 1 Sur-Mesure",
    stockPower: 184,
    tunedPower: 220,
    stockTorque: 380,
    tunedTorque: 440,
  },
  {
    id: "bmw-335d-e92",
    category: "bmw-3",
    vehicle: "BMW 335d 3.0L Bi-Turbo",
    generation: "Génération E92 Coupé (2006 - 2010)",
    engine: "Diesel 3.0L Bi-Turbo M57 • Boîte 6HP",
    intervention: "Stage 1 Sur-Mesure Performance",
    stockPower: 286,
    tunedPower: 345,
    stockTorque: 580,
    tunedTorque: 690,
  },
  {
    id: "bmw-330d-e90",
    category: "bmw-3",
    vehicle: "BMW 330d 3.0L",
    generation: "Génération E90 (2005 - 2008)",
    engine: "Diesel 3.0L Turbo M57 • 231ch",
    intervention: "Stage 1 Sur-Mesure",
    stockPower: 231,
    tunedPower: 280,
    stockTorque: 500,
    tunedTorque: 600,
  },
  {
    id: "bmw-325d-e92",
    category: "bmw-3",
    vehicle: "BMW 325d 3.0L",
    generation: "Génération E92 (2010 - 2013)",
    engine: "Diesel 3.0L N57 bridé d'usine • 204ch",
    intervention: "Stage 1 Sur-Mesure Débridage",
    stockPower: 204,
    tunedPower: 290,
    stockTorque: 430,
    tunedTorque: 600,
  },

  // --- BMW Série 5 (Générations E & F) ---
  {
    id: "bmw-530d-f10",
    category: "bmw-5",
    vehicle: "BMW 530d 3.0L",
    generation: "Génération F10 (2010 - 2015)",
    engine: "Diesel 3.0L 6-cylindres N57 • Boîte ZF8",
    intervention: "Stage 1 Sur-Mesure",
    stockPower: 245,
    tunedPower: 300,
    stockTorque: 540,
    tunedTorque: 650,
  },
  {
    id: "bmw-535d-f11",
    category: "bmw-5",
    vehicle: "BMW 535d 3.0L Bi-Turbo",
    generation: "Génération F11 Touring (2011 - 2016)",
    engine: "Diesel 3.0L Bi-Turbo N57 • xDrive",
    intervention: "Stage 1 Sur-Mesure Performance",
    stockPower: 313,
    tunedPower: 380,
    stockTorque: 630,
    tunedTorque: 730,
  },
  {
    id: "bmw-535d-e60",
    category: "bmw-5",
    vehicle: "BMW 535d 3.0L Bi-Turbo",
    generation: "Génération E60 (2004 - 2010)",
    engine: "Diesel 3.0L Bi-Turbo M57 • 272ch",
    intervention: "Stage 1 Sur-Mesure",
    stockPower: 272,
    tunedPower: 330,
    stockTorque: 560,
    tunedTorque: 680,
  },
  {
    id: "bmw-520d-f10",
    category: "bmw-5",
    vehicle: "BMW 520d 2.0L",
    generation: "Génération F10 (2010 - 2014)",
    engine: "Diesel 2.0L N47 • Boîte Manuelle / Auto",
    intervention: "Stage 1 Sur-Mesure Éco & Confort",
    stockPower: 184,
    tunedPower: 220,
    stockTorque: 380,
    tunedTorque: 440,
  },

  // --- Seat (Générations Leon 1P/5F phase 1 & Ibiza 6L/6J) ---
  {
    id: "seat-leon-2-cupra",
    category: "seat",
    vehicle: "Seat Leon 2 Cupra 2.0 TFSI",
    generation: "Génération 1P (2006 - 2011)",
    engine: "Essence 2.0 TFSI EA113 • Turbo K04",
    intervention: "Stage 1 Sur-Mesure + FlexFuel E85",
    stockPower: 240,
    tunedPower: 305,
    stockTorque: 300,
    tunedTorque: 410,
  },
  {
    id: "seat-leon-3-cupra-280",
    category: "seat",
    vehicle: "Seat Leon 3 Cupra 2.0 TSI",
    generation: "Génération 5F Phase 1 (2014 - 2016)",
    engine: "Essence 2.0 TSI EA888 Gen 3 • DSG6",
    intervention: "Stage 1 Sur-Mesure + FlexFuel E85",
    stockPower: 280,
    tunedPower: 350,
    stockTorque: 350,
    tunedTorque: 470,
  },
  {
    id: "seat-leon-1p-tdi-170",
    category: "seat",
    vehicle: "Seat Leon 2 FR 2.0 TDI",
    generation: "Génération 1P (2006 - 2012)",
    engine: "Diesel 2.0 TDI IP / CR • Boîte Manuelle",
    intervention: "Stage 1 Sur-Mesure",
    stockPower: 170,
    tunedPower: 205,
    stockTorque: 350,
    tunedTorque: 420,
  },
  {
    id: "seat-ibiza-6j-cupra",
    category: "seat",
    vehicle: "Seat Ibiza Cupra 1.4 TSI",
    generation: "Génération 6J (2009 - 2015)",
    engine: "Essence 1.4 TSI Twincharger (Compresseur + Turbo)",
    intervention: "Stage 1 Sur-Mesure",
    stockPower: 180,
    tunedPower: 210,
    stockTorque: 250,
    tunedTorque: 310,
  },
  {
    id: "seat-ibiza-6l-tdi-130",
    category: "seat",
    vehicle: "Seat Ibiza FR 1.9 TDI",
    generation: "Génération 6L (2002 - 2008)",
    engine: "Diesel 1.9 TDI Injecteurs-Pompes ASZ/BLT",
    intervention: "Stage 1 Sur-Mesure",
    stockPower: 130,
    tunedPower: 170,
    stockTorque: 310,
    tunedTorque: 390,
  },

  // --- Volkswagen Golf (Générations Golf 5 / 6 / 7) ---
  {
    id: "vw-golf-7-r",
    category: "golf",
    vehicle: "Volkswagen Golf 7 R 2.0 TSI",
    generation: "Génération Golf 7 (2013 - 2016)",
    engine: "Essence 2.0 TSI EA888 • 4Motion • DSG6",
    intervention: "Stage 1 Sur-Mesure Performance",
    stockPower: 300,
    tunedPower: 370,
    stockTorque: 380,
    tunedTorque: 490,
  },
  {
    id: "vw-golf-7-gti",
    category: "golf",
    vehicle: "Volkswagen Golf 7 GTI 2.0 TSI",
    generation: "Génération Golf 7 (2013 - 2016)",
    engine: "Essence 2.0 TSI • 220ch • Boîte Manuelle / DSG",
    intervention: "Stage 1 Sur-Mesure + FlexFuel E85",
    stockPower: 220,
    tunedPower: 300,
    stockTorque: 350,
    tunedTorque: 450,
  },
  {
    id: "vw-golf-7-gtd",
    category: "golf",
    vehicle: "Volkswagen Golf 7 GTD 2.0 TDI",
    generation: "Génération Golf 7 (2013 - 2016)",
    engine: "Diesel 2.0 TDI 184 • Boîte DSG6",
    intervention: "Stage 1 Sur-Mesure",
    stockPower: 184,
    tunedPower: 225,
    stockTorque: 380,
    tunedTorque: 460,
  },
  {
    id: "vw-golf-6-gti",
    category: "golf",
    vehicle: "Volkswagen Golf 6 GTI 2.0 TSI",
    generation: "Génération Golf 6 (2009 - 2012)",
    engine: "Essence 2.0 TSI EA888 Gen 2 • 210ch",
    intervention: "Stage 1 Sur-Mesure",
    stockPower: 210,
    tunedPower: 260,
    stockTorque: 280,
    tunedTorque: 380,
  },
  {
    id: "vw-golf-6-tdi-140",
    category: "golf",
    vehicle: "Volkswagen Golf 6 2.0 TDI",
    generation: "Génération Golf 6 (2008 - 2012)",
    engine: "Diesel 2.0 TDI Common Rail • 140ch",
    intervention: "Stage 1 Sur-Mesure",
    stockPower: 140,
    tunedPower: 185,
    stockTorque: 320,
    tunedTorque: 410,
  },
  {
    id: "vw-golf-5-gti",
    category: "golf",
    vehicle: "Volkswagen Golf 5 GTI 2.0 TFSI",
    generation: "Génération Golf 5 (2004 - 2008)",
    engine: "Essence 2.0 TFSI EA113 • Turbo K03",
    intervention: "Stage 1 Sur-Mesure",
    stockPower: 200,
    tunedPower: 250,
    stockTorque: 280,
    tunedTorque: 370,
  },
];

export default function ProjectsReviews() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerPage, setCardsPerPage] = useState(3);
  const [isMobile, setIsMobile] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const autoPlayTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Filter items based on active category
  const filteredCases =
    activeCategory === "all"
      ? projectCases
      : projectCases.filter((item) => item.category === activeCategory);

  // Stop auto-play immediately on any user action
  const stopAutoPlay = useCallback(() => {
    setIsAutoPlaying(false);
    if (autoPlayTimerRef.current) {
      clearInterval(autoPlayTimerRef.current);
      autoPlayTimerRef.current = null;
    }
  }, []);

  // Responsive cards per page adjustment
  useEffect(() => {
    const updateCardsPerPage = () => {
      const width = window.innerWidth;
      if (width < 768) {
        setCardsPerPage(1);
        setIsMobile(true);
      } else if (width < 1024) {
        setCardsPerPage(2);
        setIsMobile(false);
      } else {
        setCardsPerPage(3);
        setIsMobile(false);
      }
    };

    updateCardsPerPage();
    window.addEventListener("resize", updateCardsPerPage);
    return () => window.removeEventListener("resize", updateCardsPerPage);
  }, []);

  const maxIndex = Math.max(0, filteredCases.length - cardsPerPage);

  // Reset index if category change shrinks list
  useEffect(() => {
    setCurrentIndex(0);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  }, [activeCategory]);

  const handlePrev = useCallback(() => {
    stopAutoPlay();
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  }, [stopAutoPlay]);

  const handleNext = useCallback(() => {
    stopAutoPlay();
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  }, [maxIndex, stopAutoPlay]);

  // Auto-play effect: advances smoothly every 3.5 seconds until user clicks a button
  useEffect(() => {
    if (!isAutoPlaying || filteredCases.length <= cardsPerPage) return;

    autoPlayTimerRef.current = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = prev + 1;
        return next > maxIndex ? 0 : next;
      });
    }, 3500);

    return () => {
      if (autoPlayTimerRef.current) {
        clearInterval(autoPlayTimerRef.current);
        autoPlayTimerRef.current = null;
      }
    };
  }, [isAutoPlaying, maxIndex, filteredCases.length, cardsPerPage]);

  // Sync scroll on mobile when auto-play advances
  useEffect(() => {
    if (isMobile && scrollContainerRef.current && isAutoPlaying) {
      const container = scrollContainerRef.current;
      const card = container.querySelector(".project-card") as HTMLElement | null;
      if (card) {
        const cardWidth = card.offsetWidth + 16; // width + gap
        container.scrollTo({
          left: currentIndex * cardWidth,
          behavior: "smooth",
        });
      }
    }
  }, [currentIndex, isMobile, isAutoPlaying]);

  // Handle native scroll on mobile to keep active index in sync
  const handleMobileScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const card = container.querySelector(".project-card") as HTMLElement | null;
    if (card) {
      const cardWidth = card.offsetWidth + 16;
      const newIndex = Math.round(container.scrollLeft / cardWidth);
      if (newIndex >= 0 && newIndex < filteredCases.length && newIndex !== currentIndex) {
        setCurrentIndex(newIndex);
      }
    }
  };

  useGSAP(
    () => {
      gsap.from(".projects-section-header", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
        },
        y: 50,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        clearProps: "all",
      });

      gsap.from(".projects-filters", {
        scrollTrigger: {
          trigger: ".projects-filters",
          start: "top 88%",
        },
        y: 35,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        clearProps: "all",
      });

      gsap.from(".projects-carousel-wrap", {
        scrollTrigger: {
          trigger: ".projects-carousel-wrap",
          start: "top 85%",
        },
        y: 65,
        scale: 0.94,
        opacity: 0,
        duration: 0.95,
        ease: "power3.out",
        clearProps: "all",
      });
    },
    { scope: sectionRef }
  );

  const categories = [
    { id: "all", label: "Toutes les réalisations" },
    { id: "bmw-1", label: "BMW Série 1" },
    { id: "bmw-3", label: "BMW Série 3" },
    { id: "bmw-5", label: "BMW Série 5" },
    { id: "seat", label: "Seat" },
    { id: "golf", label: "VW Golf" },
  ];

  return (
    <section
      id="projects-reviews"
      ref={sectionRef}
      className="py-28 bg-transparent relative overflow-hidden border-t border-white/10"
    >
      {/* Background ambient lighting halos */}
      <div className="animate-halo-1 absolute top-1/4 -left-48 w-[32rem] h-[32rem] bg-[#191970]/35 rounded-full blur-[110px] pointer-events-none" />
      <div className="animate-halo-2 absolute bottom-20 -right-48 w-[28rem] h-[28rem] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="projects-section-header max-w-3xl mb-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3b82f6]" />
            <span className="text-xs font-mono tracking-wider text-zinc-300 uppercase">
              Catalogue Réalisations & Gains
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Réalisations Sur-Mesure &{" "}
            <span className="text-gradient-blue">Gains Constatés</span>
          </h2>

          <p className="sr-only">
            Consultez nos cartographies sur-mesure développées à <strong>Herblay (95)</strong> sur les générations <strong>BMW E et F</strong> (Série 1, Série 3, Série 5), <strong>Seat</strong> (Leon, Ibiza) et <strong>Volkswagen Golf</strong> (5, 6, 7).
          </p>
        </div>

        {/* Category Filters */}
        <div className="projects-filters flex flex-wrap items-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                stopAutoPlay();
                setActiveCategory(cat.id);
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all ${
                activeCategory === cat.id
                  ? "bg-[#191970] text-white border border-[#3b82f6]/50 shadow-md shadow-[#191970]/40"
                  : "bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 border border-white/10"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Carousel Container */}
        <div className="projects-carousel-wrap relative">
          {/* Carousel Track: Scrollable on mobile, transformed on desktop */}
          <div
            ref={scrollContainerRef}
            onScroll={handleMobileScroll}
            onTouchStart={stopAutoPlay}
            onTouchMove={stopAutoPlay}
            onMouseDown={stopAutoPlay}
            className="overflow-x-auto md:overflow-hidden snap-x snap-mandatory md:snap-none pb-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden touch-pan-x"
          >
            <div
              className="flex gap-4 md:gap-6 transition-transform duration-500 ease-out"
              style={{
                transform: isMobile
                  ? "none"
                  : `translateX(-${currentIndex * (100 / cardsPerPage + (cardsPerPage > 1 ? 1.5 : 0))}%)`,
              }}
            >
              {filteredCases.map((item) => {
                const powerDiff = item.tunedPower - item.stockPower;
                const torqueDiff = item.tunedTorque - item.stockTorque;

                return (
                  <div
                    key={item.id}
                    className="project-card snap-start flex-shrink-0 w-[84vw] max-w-[340px] sm:max-w-none sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] glass-panel rounded-xl p-6 flex flex-col justify-between hover:border-white/20 transition-all duration-300 group"
                  >
                    <div>
                      {/* Vehicle Header & Intervention Badge */}
                      <div className="mb-4">
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[#191970]/40 text-blue-300 border border-[#3b82f6]/30 inline-block">
                            {item.intervention}
                          </span>
                          <span className="text-[10px] font-mono text-zinc-400">
                            {item.generation}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-[#3b82f6] transition-colors">
                          {item.vehicle}
                        </h3>
                        <p className="text-xs font-mono text-zinc-400 mt-1">
                          {item.engine}
                        </p>
                      </div>

                      {/* Stock vs Tuned Metrics Display */}
                      <div className="my-5 p-4 rounded-lg bg-[#040507] border border-white/5 space-y-3.5 font-mono">
                        {/* Power Comparison (ch) */}
                        <div>
                          <div className="flex justify-between text-xs mb-1.5">
                            <span className="text-zinc-400">Puissance :</span>
                            <span className="text-white font-bold">
                              {item.stockPower} ch →{" "}
                              <span className="text-[#3b82f6]">{item.tunedPower} ch</span>{" "}
                              <span className="text-xs text-emerald-400 font-normal">
                                (+{powerDiff} ch)
                              </span>
                            </span>
                          </div>
                          {/* Visual gauge */}
                          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden flex">
                            <div
                              className="bg-zinc-600 h-full"
                              style={{
                                width: `${(item.stockPower / item.tunedPower) * 100}%`,
                              }}
                            />
                            <div
                              className="bg-[#3b82f6] h-full"
                              style={{
                                width: `${(powerDiff / item.tunedPower) * 100}%`,
                              }}
                            />
                          </div>
                        </div>

                        {/* Torque Comparison (Nm) */}
                        <div>
                          <div className="flex justify-between text-xs mb-1.5">
                            <span className="text-zinc-400">Couple moteur :</span>
                            <span className="text-white font-bold">
                              {item.stockTorque} Nm →{" "}
                              <span className="text-[#3b82f6]">{item.tunedTorque} Nm</span>{" "}
                              <span className="text-xs text-emerald-400 font-normal">
                                (+{torqueDiff} Nm)
                              </span>
                            </span>
                          </div>
                          {/* Visual gauge */}
                          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden flex">
                            <div
                              className="bg-zinc-600 h-full"
                              style={{
                                width: `${(item.stockTorque / item.tunedTorque) * 100}%`,
                              }}
                            />
                            <div
                              className="bg-[#3b82f6] h-full"
                              style={{
                                width: `${(torqueDiff / item.tunedTorque) * 100}%`,
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Card Footer Details */}
                    <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-zinc-400">
                      <span>MIDNIGHT TUNE MOD • 95</span>
                      <span className="text-emerald-400">Fiabilité 100% Validée</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Navigation Controls Bar */}
          <div className="mt-6 flex items-center justify-between">
            {/* Slide Index Counter */}
            <div className="text-xs font-mono text-zinc-400 flex items-center gap-2">
              <span className="hidden md:inline">Modèle </span>
              <span className="text-white font-bold">{currentIndex + 1}</span>
              <span className="hidden md:inline">
                {" "}à{" "}
                <span className="text-white font-bold">
                  {Math.min(currentIndex + cardsPerPage, filteredCases.length)}
                </span>
              </span>{" "}
              sur <span className="text-white font-bold">{filteredCases.length}</span>
              <span className="md:hidden text-zinc-400 text-[11px] bg-white/5 px-2 py-0.5 rounded border border-white/10">
                ↔ Glisser sur le côté
              </span>
            </div>

            {/* Prev / Next Arrows - Hidden on mobile, visible on desktop */}
            <div className="hidden md:flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className="w-10 h-10 rounded-lg glass-panel flex items-center justify-center text-white hover:border-[#3b82f6]/50 hover:bg-[#191970]/30 disabled:opacity-30 disabled:pointer-events-none transition-all"
                aria-label="Modèle précédent"
              >
                ←
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={currentIndex >= maxIndex}
                className="w-10 h-10 rounded-lg glass-panel flex items-center justify-center text-white hover:border-[#3b82f6]/50 hover:bg-[#191970]/30 disabled:opacity-30 disabled:pointer-events-none transition-all"
                aria-label="Modèle suivant"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
