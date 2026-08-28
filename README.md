# 🏎️ MidnightTuneMod — Site Vitrine Officiel

Site vitrine One-Page cinématique et moderne pour l'atelier de reprogrammation moteur et d'ingénierie mécanique **MidnightTuneMod** (Herblay-sur-Seine, Val-d'Oise 95).

---

## ⚡ Technologies & Stack

- **Framework** : [Next.js 16 (App Router)](https://nextjs.org/) + React 19 + TypeScript
- **Styling** : Tailwind CSS v4 + Vanilla CSS Design System (Glassmorphism, Midnight Blue `#191970`)
- **Animations** : [GSAP 3](https://gsap.com/) + `@gsap/react` + **ScrollTrigger**
- **Canvas 3D / Séquence d'images** : Canvas 2D synchronisé au défilement global (oscillation fluide 360° en arrière-plan)
- **SEO & Performance** : Schéma structuré Schema.org `AutoRepair` JSON-LD, métadonnées locales 95 / IDF, rendu SSR optimisé

---

## 🚀 Installation Rapide (Nouveau PC)

### Prérequis
- [Node.js](https://nodejs.org/) (version 18.18+ ou 20+ recommandée)
- [Git](https://git-scm.com/)

### 1. Cloner le dépôt
```bash
git clone <URL_DU_REPO>
cd MidnightTuneModWebsite
```

### 2. Installer les dépendances
```bash
npm install
```

### 3. Lancer le serveur de développement
```bash
npm run dev
```
👉 Ouvrez ensuite votre navigateur sur [http://localhost:3000](http://localhost:3000).

---

## 🛠️ Commandes Disponibles

| Commande | Action |
| :--- | :--- |
| `npm run dev` | Lance le serveur de développement local avec rechargement à chaud |
| `npm run build` | Compile le projet pour la production avec vérification TypeScript |
| `npm run start` | Lance le serveur de production (après `npm run build`) |
| `npm run lint` | Analyse le code avec ESLint |

---

## 📂 Structure du Projet

```text
├── public/
│   ├── frames/                 # 151 images WebP de la rotation 3D de la voiture
│   └── logo.png                # Logo officiel MidnightTuneMod
├── src/
│   ├── app/
│   │   ├── globals.css         # Thème global sombre, variables et styles glassmorphism
│   │   ├── layout.tsx          # Layout racine, SEO, polices, favicons et JSON-LD
│   │   └── page.tsx            # Assemblage One-Page (Canvas + 5 sections)
│   └── components/
│       ├── canvas/
│       │   └── BackgroundCanvas.tsx # Canvas WebP fixé avec animation ScrollTrigger ping-pong
│       ├── layout/
│       │   ├── Header.tsx      # Barre de navigation fixe en verre avec logo et contact
│       │   └── Footer.tsx      # Pied de page riche avec prestations, horaires et réseaux
│       └── sections/
│           ├── Hero.tsx        # Section d'accroche avec titre H1 percutant
│           ├── About.tsx       # 4 piliers d'expertise (depuis 2017, sur-mesure...)
│           ├── Services.tsx    # 5 prestations clés (reprog, diag, pièces prépa, E85, mécanique)
│           ├── ProjectsReviews.tsx # Carrousel interactif des gains (BMW E/F, Seat, Golf)
│           └── Contact.tsx     # Cartes de contact direct (WhatsApp, Instagram, Facebook)
├── .gitignore                  # Fichiers et dossiers exclus du versionnement Git
├── package.json                # Dépendances et scripts du projet
└── tsconfig.json               # Configuration TypeScript
```

---

## 📍 Coordonnées & Réseaux Intégrés

- **Atelier** : Herblay-sur-Seine (95220)
- **WhatsApp & SMS** : `07 70 32 18 99`
- **Instagram** : [@midnight_tune_mod](https://www.instagram.com/midnight_tune_mod?igsi=MWw5cDI1MThzMGwxbw==)
- **Facebook** : [Midnight Tune Mod](https://www.facebook.com/share/1GX7mjMN7u/?mibextid=wwXIfr)
