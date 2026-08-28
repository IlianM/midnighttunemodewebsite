"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  // GSAP animation for text appearance
  useGSAP(
    () => {
      gsap.from(".hero-fade-elem", {
        opacity: 0,
        y: 50,
        scale: 0.96,
        duration: 1.0,
        stagger: 0.18,
        ease: "power3.out",
        clearProps: "all",
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col justify-center overflow-hidden bg-transparent"
    >
      {/* Background ambient lighting halos */}
      <div className="animate-halo-1 absolute top-1/4 -right-40 w-[32rem] h-[32rem] bg-[#191970]/30 rounded-full blur-[110px] pointer-events-none" />
      <div className="animate-halo-2 absolute bottom-12 -left-40 w-[28rem] h-[28rem] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Main Hero Content (SSR Accessible for SEO) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 flex-1 flex flex-col justify-center">
        <div className="max-w-3xl space-y-6">
          {/* Semantic SEO H1 */}
          <h1 className="hero-fade-elem text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
            Reprogrammation Moteur sur mesure,{" "}
            <span className="text-gradient-blue">diagnostic multi marque et +</span>
          </h1>

          {/* Subtitle with core keywords */}
          <p className="hero-fade-elem text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl font-light">
            Développement personnalisé et diagnostic haute précision.
            Optimisation logicielle <strong>Stage 1</strong>, <strong>Stage 2</strong> et conversion{" "}
            <strong>FlexFuel E85</strong> sur-mesure dans le Val-d&apos;Oise (95) et en Île-de-France.
          </p>

          {/* CTA Group */}
          <div className="hero-fade-elem flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
            <Link
              href="#contact"
              className="inline-flex items-center justify-center px-10 py-5 text-base font-mono font-bold tracking-wider text-white uppercase bg-[#191970] hover:bg-[#25258e] rounded border border-[#3b82f6]/40 shadow-xl shadow-[#191970]/40 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Nous contacter →
            </Link>
            <Link
              href="#projects-reviews"
              className="inline-flex items-center justify-center px-10 py-5 text-base font-mono font-medium tracking-wider text-zinc-200 hover:text-white uppercase bg-white/5 hover:bg-white/10 rounded border border-white/10 backdrop-blur-md transition-all hover:border-white/20"
            >
              Voir les réalisations & gains
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
