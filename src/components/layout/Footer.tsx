import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#040507] border-t border-white/10 pt-16 pb-12 text-zinc-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Brand & Philosophy */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="MidnightTuneMod Logo"
                className="h-8 w-auto object-contain"
              />
              <span className="font-mono text-base font-extrabold tracking-wider text-white">
                MIDNIGHT<span className="text-[#3b82f6]">TUNE</span>MOD
              </span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Atelier d&apos;ingénierie mécanique et de reprogrammation moteur sur-mesure à Herblay (95). Développement méticuleux et datalogging haute précision pour des performances fiables et durables.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs font-mono text-zinc-300">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Atelier ouvert sur rendez-vous
            </div>
          </div>

          {/* Column 2: Prestations */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-semibold text-white uppercase tracking-wider">
              Prestations Atelier
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="#services" className="hover:text-white transition-colors">
                  Reprogrammation Moteur
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-white transition-colors">
                  Diagnostic Électronique
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-white transition-colors">
                  Installation Pièces Préparation
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-white transition-colors">
                  Conversion Éthanol E85
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-white transition-colors">
                  Installation Pièces Mécaniques Générales
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Localisation & Horaires */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-semibold text-white uppercase tracking-wider">
              Atelier & Localisation
            </h3>
            <div className="space-y-2 text-xs">
              <p className="text-zinc-300 font-medium">
                Herblay-sur-Seine
                <br />
                95220 Val-d&apos;Oise (Île-de-France)
              </p>
              <p className="text-zinc-400">
                À 20 min de Paris Porte Maillot via A15.
                <br />
                Proche Cergy-Pontoise, Argenteuil, Conflans.
              </p>
              <div className="pt-2 border-t border-white/5 font-mono text-[11px] text-zinc-400">
                <p>Lun - Ven : 09h00 - 19h00</p>
                <p>Samedi : 09h00 - 18h00</p>
              </div>
            </div>
          </div>

          {/* Column 4: Contact Direct & Réseaux */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-semibold text-white uppercase tracking-wider">
              Contact & Réseaux
            </h3>
            <div className="space-y-2 text-xs font-mono">
              <p>
                <span className="text-zinc-400">SMS / WhatsApp :</span>
                <br />
                <a
                  href="https://wa.me/33770321899"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 font-bold hover:underline"
                >
                  07 70 32 18 99
                </a>
              </p>
              <p>
                <span className="text-zinc-400">Instagram :</span>
                <br />
                <a
                  href="https://www.instagram.com/midnight_tune_mod?igsi=MWw5cDI1MThzMGwxbw=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-400 hover:underline"
                >
                  @midnight_tune_mod
                </a>
              </p>
              <p>
                <span className="text-zinc-400">Facebook :</span>
                <br />
                <a
                  href="https://www.facebook.com/share/1GX7mjMN7u/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:underline"
                >
                  Midnight Tune Mod
                </a>
              </p>
            </div>
            <div className="pt-2">
              <Link
                href="#contact"
                className="inline-block w-full text-center py-2 px-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded text-xs font-mono transition-colors"
              >
                Nous Contacter →
              </Link>
            </div>
          </div>
        </div>

        {/* Local SEO keywords ribbon */}
        <div className="py-6 border-b border-white/5 text-[11px] text-zinc-400 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center font-mono">
          <span>Reprogrammation Moteur Herblay</span>
          <span>•</span>
          <span>Reprog Val d&apos;Oise 95</span>
          <span>•</span>
          <span>FlexFuel E85 Cergy-Pontoise</span>
          <span>•</span>
          <span>Diagnostic & Datalogging 95</span>
          <span>•</span>
          <span>Stage 1 Île-de-France</span>
          <span>•</span>
          <span>Cartographie Sur-Mesure</span>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <p>© {currentYear} MidnightTuneMod. Tous droits réservés. Atelier d&apos;ingénierie et optimisation moteur.</p>
          <div className="flex items-center gap-6 font-mono text-[11px]">
            <span>Garantie Logicielle 5 Ans</span>
            <span>Remise d&apos;Origine Gratuite</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
