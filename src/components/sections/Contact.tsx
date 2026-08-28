"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Header entrance animation
      gsap.from(".contact-header", {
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

      // 3 Contact cards entrance
      gsap.from(".contact-card", {
        scrollTrigger: {
          trigger: ".contact-grid",
          start: "top 85%",
        },
        y: 65,
        scale: 0.93,
        opacity: 0,
        duration: 0.95,
        stagger: 0.18,
        ease: "power3.out",
        clearProps: "all",
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-28 bg-transparent relative overflow-hidden border-t border-white/10"
    >
      {/* Background ambient lighting halos */}
      <div className="animate-halo-2 absolute top-1/4 -left-48 w-[30rem] h-[30rem] bg-[#191970]/35 rounded-full blur-[110px] pointer-events-none" />
      <div className="animate-halo-1 absolute bottom-10 -right-48 w-[28rem] h-[28rem] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="contact-header max-w-3xl mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Contactez-nous <span className="text-gradient-blue">dès maintenant !</span>
          </h2>

          <p className="text-zinc-400 text-base sm:text-lg leading-relaxed">
            Pour toute demande d&apos;information, de faisabilité ou de reprogrammation moteur sur-mesure à <strong>Herblay (95)</strong>, contactez-nous directement via nos canaux officiels :
          </p>
        </div>

        {/* 3 Contact Cards Grid */}
        <div className="contact-grid grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {/* Card 1: WhatsApp & SMS */}
          <div className="contact-card glass-panel glass-panel-hover rounded-2xl p-8 flex flex-col justify-between border border-[#3b82f6]/30 bg-[#0a0d16]/85 shadow-xl shadow-[#191970]/30 relative group">
            <div>
              <div className="w-14 h-14 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
              </div>

              <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 inline-block mb-3">
                Message Direct
              </span>

              <h3 className="text-xl font-bold text-white mb-2 tracking-tight">
                Message Uniquement
              </h3>

              <div className="font-mono text-2xl font-black text-white tracking-wider my-3 text-emerald-400">
                07 70 32 18 99
              </div>

              <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mb-6">
                Envoyez-nous les détails de votre véhicule (marque, modèle, motorisation) par SMS ou WhatsApp pour une réponse rapide.
              </p>
            </div>

            <div className="pt-6 border-t border-white/10 flex flex-col gap-2.5">
              <a
                href="https://wa.me/33770321899"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-3 px-4 text-xs font-mono font-bold tracking-wider uppercase text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg border border-emerald-400/40 shadow-lg shadow-emerald-950/40 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Ouvrir WhatsApp →
              </a>
              <a
                href="sms:+33770321899"
                className="w-full text-center py-2.5 px-4 text-xs font-mono font-medium tracking-wider uppercase text-zinc-300 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 transition-colors"
              >
                Envoyer un SMS
              </a>
            </div>
          </div>

          {/* Card 2: Instagram */}
          <div className="contact-card glass-panel glass-panel-hover rounded-2xl p-8 flex flex-col justify-between border border-white/10 bg-[#090b10]/80 relative group">
            <div>
              <div className="w-14 h-14 rounded-xl bg-gradient-to-tr from-amber-500/20 via-rose-500/20 to-purple-500/20 border border-rose-500/30 flex items-center justify-center text-pink-400 mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </div>

              <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-pink-500/15 text-pink-300 border border-pink-500/25 inline-block mb-3">
                Réseau Officiel
              </span>

              <h3 className="text-xl font-bold text-white mb-2 tracking-tight">
                Instagram
              </h3>

              <div className="font-mono text-lg font-bold text-white tracking-wide my-3 text-pink-300">
                @midnight_tune_mod
              </div>

              <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mb-6">
                Découvrez nos vidéos, stories, projets en cours et contactez-nous directement en Message Privé (DM).
              </p>
            </div>

            <div className="pt-6 border-t border-white/10">
              <a
                href="https://www.instagram.com/midnight_tune_mod?igsi=MWw5cDI1MThzMGwxbw=="
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center py-3 px-4 text-xs font-mono font-bold tracking-wider uppercase text-white bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 rounded-lg border border-pink-400/40 shadow-lg shadow-pink-950/40 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Voir Instagram →
              </a>
            </div>
          </div>

          {/* Card 3: Facebook */}
          <div className="contact-card glass-panel glass-panel-hover rounded-2xl p-8 flex flex-col justify-between border border-white/10 bg-[#090b10]/80 relative group">
            <div>
              <div className="w-14 h-14 rounded-xl bg-blue-600/15 border border-blue-500/30 flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </div>

              <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-blue-500/15 text-blue-300 border border-blue-500/25 inline-block mb-3">
                Réseau officiel
              </span>

              <h3 className="text-xl font-bold text-white mb-2 tracking-tight">
                Facebook
              </h3>

              <div className="font-mono text-lg font-bold text-white tracking-wide my-3 text-blue-300">
                Midnight Tune Mod
              </div>

              <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mb-6">
                Suivez nos publications, photos d&apos;interventions et écrivez-nous via Messenger.
              </p>
            </div>

            <div className="pt-6 border-t border-white/10">
              <a
                href="https://www.facebook.com/share/1GX7mjMN7u/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center py-3 px-4 text-xs font-mono font-bold tracking-wider uppercase text-white bg-blue-600 hover:bg-blue-500 rounded-lg border border-blue-400/40 shadow-lg shadow-blue-950/40 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Page Facebook →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
