# Architecture du Projet - Vitrine Reprogrammation Moteur - MidnightTuneMod

## 1. Objectif Global
Créer un site "One-Page" ultra-performant pour un atelier de reprogrammation moteur nommé MidnightTuneMod. Le site doit servir de vitrine commerciale, présenter les services, rassurer les clients et générer des contacts.

## 2. Stack Technique Définitive
- **Framework Front-End :** Next.js (App Router). Idéal pour un déploiement natif sur Vercel.
- **Styling :** Tailwind CSS.
- **Animations :** GSAP (ScrollTrigger) avec le module `@gsap/react`.
- **Hébergement :** Vercel.
- **Direction Artistique :** Design minimaliste et épuré. Thème sombre (fonds noirs ou gris très foncés), typographie claire et lisible. Zéro fioriture (pas de glassmorphism, pas de 3D). L'objectif est d'avoir une base propre et stricte qui pourra être étoffée plus tard.

## 3. Structure des Composants (One-Page)
Le projet doit être structuré dans `/components/sections/` :
1. `Hero.tsx` : En-tête avec appel à l'action. Point d'ancrage pour la future vidéo frame-by-frame.
2. `About.tsx` : Présentation de l'artisan, philosophie, approche mécanique.
3. `Services.tsx` : Explication claire des prestations (Stage 1, Stage 2, FlexFuel E85).
4. `ProjectsReviews.tsx` : Mini-études de cas (véhicules traités, gains constatés) couplées aux avis clients réels.
5. `Contact.tsx` : Formulaire, réseaux sociaux, et localisation géographique.

## 4. Consignes pour l'Agent IA
- Ce fichier sert de source de vérité pour la structure et la stack technique.
- **NE PAS DÉVIER** de cette structure ou du design minimaliste sans validation.
- Privilégier des composants React propres (Server Components par défaut, Client Components uniquement là où GSAP/ScrollTrigger est requis).
- Mettre à jour ce fichier si de nouveaux composants sont ajoutés.