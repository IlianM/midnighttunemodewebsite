"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Header entrance animation
      gsap.from(".about-header", {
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

      // 4 Pillars staggered entrance
      gsap.from(".about-card", {
        scrollTrigger: {
          trigger: ".about-grid",
          start: "top 85%",
        },
        y: 65,
        scale: 0.93,
        opacity: 0,
        duration: 0.95,
        stagger: 0.16,
        ease: "power3.out",
        clearProps: "all",
      });
    },
    { scope: sectionRef }
  );

  const pillars = [
    {
      step: "01",
      title: "Expert depuis 2017",
      desc: "Plus de 8 ans d'expérience pointue dans l'analyse électronique, l'optimisation moteur et la mise au point cartographique sur toutes marques de véhicules.",
      tag: "Savoir-faire éprouvé",
    },
    {
      step: "02",
      title: "Des centaines de clients satisfaits",
      desc: "Des centaines de véhicules optimisés avec succès à Herblay et en Île-de-France. Une solide réputation bâtie sur la passion et la qualité de nos réglages.",
      tag: "Confiance & Rigueur",
    },
    {
      step: "03",
      title: "Service client & fiabilité",
      desc: "Accompagnement personnalisé et écoute attentive. Diagnostic de santé préalable, respect absolu des tolérances mécaniques et remise d'origine offerte à vie.",
      tag: "Garantie & Sérénité",
    },
    {
      step: "04",
      title: "Développement 100% sur mesure",
      desc: "Chaque cartographie est calibrée individuellement en fonction de l'état mécanique réel de votre bloc, du carburant et de vos attentes. Zéro fichier générique.",
      tag: "100% In-House",
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-28 bg-transparent relative overflow-hidden border-t border-white/10"
    >
      {/* Background ambient lighting halos (animated blue & cyan/white) */}
      <div className="animate-halo-1 absolute top-1/4 -left-48 w-[28rem] h-[28rem] bg-[#191970]/40 rounded-full blur-[100px] pointer-events-none" />
      <div className="animate-halo-2 absolute bottom-10 -right-48 w-[28rem] h-[28rem] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="animate-halo-pulse absolute top-2/3 left-1/3 w-72 h-72 bg-blue-500/10 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="about-header max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3b82f6]" />
            <span className="text-xs font-mono tracking-wider text-zinc-300 uppercase">
              À Propos de MidnightTuneMod
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            L&apos;Ingénierie Moteur au service de la{" "}
            <span className="text-gradient-blue">Fiabilité & Performance</span>
          </h2>

          <p className="text-zinc-400 text-base sm:text-lg leading-relaxed">
            Fondé par des passionnés d&apos;ingénierie et d&apos;optimisation automobile à <strong>Herblay-sur-Seine (95)</strong>,{" "}
            <strong>MidnightTuneMod</strong> conçoit des solutions de reprogrammation sur-mesure pour véhicules essence, diesel et hybrides. Notre engagement : libérer les performances tout en préservant la longévité mécanique.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="about-grid grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="about-card glass-panel glass-panel-hover rounded-xl p-8 flex flex-col justify-between relative group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-3xl font-black text-white/20 group-hover:text-[#3b82f6]/40 transition-colors">
                    {pillar.step}
                  </span>
                  <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-[#191970]/30 text-blue-300 border border-[#191970]">
                    {pillar.tag}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3 tracking-tight">
                  {pillar.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {pillar.desc}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono text-zinc-400">
                <span>MIDNIGHT TUNE MOD • 95</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
