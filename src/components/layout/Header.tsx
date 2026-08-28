"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "À Propos", href: "#about" },
    { label: "Prestations", href: "#services" },
    { label: "Réalisations", href: "#projects-reviews" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#060709]/85 backdrop-blur-md border-b border-white/10 py-3.5 shadow-2xl"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6] rounded-md"
        >
          <img
            src="/logo.png"
            alt="MidnightTuneMod Logo"
            className="h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
          />
          <div className="flex flex-col">
            <span className="font-mono text-base font-extrabold tracking-widest text-white group-hover:text-white transition-colors">
              MIDNIGHT<span className="text-[#3b82f6]">TUNE</span>MOD
            </span>
            <span className="text-[10px] font-mono tracking-wider text-zinc-400 uppercase -mt-1">
              Reprogrammation Moteur • 95
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Navigation principale">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-zinc-300 hover:text-white transition-colors tracking-wide relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#3b82f6] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right CTA Button & WhatsApp/SMS */}
        <div className="hidden lg:flex items-center gap-5">
          <a
            href="https://wa.me/33770321899"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono text-zinc-300 hover:text-emerald-400 flex items-center gap-1.5 transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Message Uniquement : 07 70 32 18 99
          </a>
          <Link
            href="#contact"
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-mono font-semibold tracking-wider text-white uppercase bg-[#191970] hover:bg-[#25258e] rounded border border-[#3b82f6]/40 shadow-lg shadow-[#191970]/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            Nous Contacter
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex md:hidden items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-md text-zinc-400 hover:text-white hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
            aria-expanded={mobileMenuOpen}
            aria-label="Ouvrir le menu"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0a0c10] border-b border-white/10 px-4 pt-3 pb-6 space-y-3 shadow-2xl">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-zinc-200 hover:text-[#3b82f6] transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
            <a
              href="https://wa.me/33770321899"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-mono text-emerald-400 flex items-center gap-2"
            >
              <span>●</span> Message Uniquement : 07 70 32 18 99
            </a>
            <Link
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-3.5 text-sm font-mono font-semibold tracking-wider text-white uppercase bg-[#191970] rounded border border-[#3b82f6]/40"
            >
              Nous Contacter
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
