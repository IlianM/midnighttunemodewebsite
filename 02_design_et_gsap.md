# Design System & Animations GSAP

## 1. Direction Artistique (Vibe "Antigravity")
- **Couleurs :** Thème sombre (Dark Mode natif) avec contrastes forts (texte blanc/gris clair, pas d'accents colorés).
- **Typographie :** Police sans-serif moderne et technique (ex: Inter, Roboto Mono pour les chiffres/puissances).
- **Effets Visuels :** Utiliser des ombres douces et du glassmorphism (arrière-plans floutés `backdrop-blur`) pour faire ressortir les informations importantes sans alourdir.

## 2. Règles GSAP & ScrollTrigger
- **Stabilité :** Ne jamais bloquer le chargement de la page avec des animations.
- **Hydratation :** Si utilisation de React/Next, utiliser exclusivement le hook `useGSAP` avec `revertOnUpdate` pour éviter les fuites de mémoire.
- **Scroll Hijacking :** Garder le scroll naturel fluide (possibilité d'utiliser Lenis pour lier le scroll à GSAP).
- **Apparition :** Les éléments (cartes de réalisations, services) doivent apparaître en fondu et léger mouvement vertical lors du scroll (effet "Drop-in").
- **Responsive :** Désactiver ou simplifier les animations complexes sur mobile si elles impactent les performances.

## 3. Consignes pour l'Agent Antigravity
- L'agent doit toujours vérifier les *Core Web Vitals* après l'intégration d'une animation.
- Si le framerate chute en dessous de 30fps, l'agent doit simplifier l'animation automatiquement et l'indiquer dans un rapport.
- Mettre à jour ce document avec les paramètres de timing GSAP définis lors du développement.
