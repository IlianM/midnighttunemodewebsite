"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const [expandedServices, setExpandedServices] = useState<Record<string, boolean>>({});

  const toggleService = (id: string) => {
    setExpandedServices((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  useGSAP(
    () => {
      // Header entrance animation
      gsap.from(".services-header", {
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

      // Cards staggered entrance with punchy scale and translation
      gsap.from(".service-card", {
        scrollTrigger: {
          trigger: ".services-grid",
          start: "top 85%",
        },
        y: 65,
        scale: 0.93,
        opacity: 0,
        duration: 0.95,
        stagger: 0.15,
        ease: "power3.out",
        clearProps: "all",
      });
    },
    { scope: sectionRef }
  );

  const services = [
    {
      id: "reprogrammation",
      badge: "Sur-Mesure • In-House",
      title: "Reprogrammation Moteur",
      subtitle: "Stage 1, Stage 2 & Optimisation des performances sur-mesure",
      description:
        "Mise au point cartographique personnalisée selon l'état mécanique et les tolérances réelles de votre véhicule. Gains significatifs de puissance, de couple et agrément de conduite décuplé.",
      features: [
        "Calibrations in-house développées sur-mesure",
        "Gain de couple et de réactivité à tous les régimes",
        "Respect strict des tolérances constructeur",
        "Sauvegarde et remise d'origine offerte",
      ],
      popular: true,
    },
    {
      id: "diagnostic",
      badge: "Recherche de Pannes",
      title: "Diagnostic Électronique",
      subtitle: "Bilan complet calculateurs, lecture/effacement défauts & analyse capteurs",
      description:
        "Analyse approfondie de la santé électronique et mécanique de votre véhicule via outils de diagnostic constructeur. Détection précise des anomalies et vérification avant/après intervention.",
      features: [
        "Diagnostic constructeur multi-marques approfondi",
        "Lecture et effacement des codes défauts (DTC)",
        "Contrôle des paramètres et sondes en temps réel",
        "Bilan santé pré-intervention systématique",
      ],
      popular: false,
    },
    {
      id: "pieces-preparation",
      badge: "Performance & Flux",
      title: "Installation Pièces pour Préparation",
      subtitle: "Montage downpipe, turbo gros volume, échangeur & admissions",
      description:
        "Installation méticuleuse et adaptation de pièces performance pour libérer le flux d'air, le refroidissement et l'évacuation des gaz d'échappement en vue d'une préparation poussée.",
      features: [
        "Pose de Downpipe sport & lignes d'échappement",
        "Montage et upgrade Turbo / Turbos Hybrides",
        "Installation d'échangeur (Intercooler majoré)",
        "Admissions directes gros volume & Dump Valves",
      ],
      popular: false,
    },
    {
      id: "conversion-ethanol",
      badge: "Économie & Écologie",
      title: "Conversion Éthanol (E85)",
      subtitle: "Roulez au Superéthanol E85 et/ou Sans-Plomb en toute liberté",
      description:
        "Reprogrammation bi-carburation automatique permettant d'utiliser l'E85 pur, le Sans-Plomb ou n'importe quel mélange dans le même réservoir, avec calibration soignée du démarrage à froid.",
      features: [
        "Économie jusqu'à 50% sur votre budget carburant",
        "Bi-carburation 100% automatique et transparente",
        "Gestion optimisée du démarrage à froid (Cold Start)",
        "Possibilité de combinaison Stage 1 + E85 (E85+)",
      ],
      popular: false,
    },
    {
      id: "pieces-mecanique",
      badge: "Entretien & Atelier",
      title: "Installation Pièces Mécaniques Générales",
      subtitle: "Montage, remplacement et entretien mécanique général",
      description:
        "Prise en charge du montage de vos pièces mécaniques de rechange et de l'entretien courant de votre véhicule à l'atelier avec outillage adapté et rigueur technique.",
      features: [
        "Systèmes de freinage (disques, plaquettes, durites)",
        "Liaison au sol (amortisseurs, combinés, triangles)",
        "Entretien périodique, bougies, bobines & filtres",
        "Montage soigné respectant les couples de serrage",
      ],
      popular: false,
    },
  ];

  return (
    <section
      id="services"
      ref={sectionRef}
      className="py-28 bg-transparent relative overflow-hidden border-t border-white/10"
    >
      {/* Background ambient lighting halos */}
      <div className="animate-halo-2 absolute top-1/4 -right-48 w-[32rem] h-[32rem] bg-[#191970]/35 rounded-full blur-[110px] pointer-events-none" />
      <div className="animate-halo-1 absolute bottom-20 -left-48 w-[28rem] h-[28rem] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="services-header max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3b82f6]" />
            <span className="text-xs font-mono tracking-wider text-zinc-300 uppercase">
              Nos Prestations
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Des Solutions d&apos;Optimisation{" "}
            <span className="text-gradient-blue">& Mécanique Sur-Mesure</span>
          </h2>

          <p className="text-zinc-400 text-base sm:text-lg leading-relaxed">
            De la reprogrammation logicielle au montage de pièces de préparation et d&apos;entretien mécanique, <strong>MidnightTuneMod</strong> vous accompagne à Herblay (95) avec passion et rigueur.
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="services-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
          {services.map((service) => {
            const isExpanded = !!expandedServices[service.id];

            return (
              <div
                key={service.id}
                className={`service-card glass-panel rounded-xl p-7 flex flex-col justify-between relative transition-all duration-300 ${
                  service.popular
                    ? "border-[#3b82f6]/40 bg-[#0c0e18]/90 shadow-xl shadow-[#191970]/30 ring-1 ring-[#3b82f6]/30"
                    : "border-white/10 hover:border-white/20 bg-[#090b0f]/80"
                }`}
              >
                <div>
                  {/* Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded ${
                        service.popular
                          ? "bg-[#191970]/50 text-blue-300 border border-[#3b82f6]/40"
                          : "bg-white/5 text-zinc-400 border border-white/10"
                      }`}
                    >
                      {service.badge}
                    </span>
                  </div>

                  {/* Title & Subtitle (Always Visible) */}
                  <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-xs font-mono text-zinc-400 leading-relaxed mb-5">
                    {service.subtitle}
                  </p>

                  {/* Toggle "En savoir plus" Button */}
                  <button
                    type="button"
                    onClick={() => toggleService(service.id)}
                    className="inline-flex items-center gap-2 text-xs font-mono font-medium text-[#3b82f6] hover:text-blue-300 transition-colors py-1.5 px-3 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 mb-2 cursor-pointer"
                  >
                    <span>{isExpanded ? "Moins de détails" : "En savoir plus"}</span>
                    <span className="text-sm transition-transform duration-200">
                      {isExpanded ? "↑" : "↓"}
                    </span>
                  </button>

                  {/* Detailed Content (Hidden by default, shown on click) */}
                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-white/10 space-y-4 animate-in fade-in duration-300">
                      <p className="text-zinc-300 text-sm leading-relaxed">
                        {service.description}
                      </p>

                      {/* Features List */}
                      <div className="space-y-2.5 pt-3 border-t border-white/5">
                        <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block mb-2">
                          Points clés de la prestation :
                        </span>
                        {service.features.map((feat, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-zinc-300">
                            <svg
                              className="w-4 h-4 text-[#3b82f6] flex-shrink-0 mt-0.5"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Card Footer CTA */}
                <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-end">
                  <Link
                    href="#contact"
                    className={`w-full text-center py-2.5 px-4 text-xs font-mono font-semibold tracking-wider uppercase rounded-lg transition-all ${
                      service.popular
                        ? "bg-[#191970] text-white hover:bg-[#25258e] border border-[#3b82f6]/40 shadow-md shadow-[#191970]/50"
                        : "bg-white/10 text-white hover:bg-white/20 border border-white/10"
                    }`}
                  >
                    Nous Contacter →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
