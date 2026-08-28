import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#060709",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "MidnightTuneMod | Reprogrammation Moteur & FlexFuel E85 - Herblay (95)",
  description:
    "Atelier expert en reprogrammation moteur sur-mesure à Herblay (95). Optimisation Stage 1, Stage 2, conversion FlexFuel E85 & diagnostic haute précision en Île-de-France.",
  keywords: [
    "reprogrammation moteur Herblay",
    "reprogrammation moteur 95",
    "reprog Val d'Oise",
    "FlexFuel E85 Herblay",
    "Stage 1 sur mesure",
    "Stage 2",
    "diagnostic moteur 95",
    "MidnightTuneMod",
    "optimisation moteur Ile-de-France",
    "cartographie sur mesure",
  ],
  authors: [{ name: "MidnightTuneMod" }],
  creator: "MidnightTuneMod",
  publisher: "MidnightTuneMod",
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  alternates: {
    canonical: "https://midnighttunemod.fr",
  },
  openGraph: {
    title: "MidnightTuneMod | Reprogrammation Moteur & FlexFuel E85 - Herblay (95)",
    description:
      "Cartographie sur mesure, datalogging avancé et conversion FlexFuel E85. Atelier d'ingénierie et d'optimisation moteur à Herblay (95).",
    url: "https://midnighttunemod.fr",
    siteName: "MidnightTuneMod",
    locale: "fr_FR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  "name": "MidnightTuneMod",
  "description":
    "Atelier spécialisé en reprogrammation moteur sur mesure, datalogging haute précision et conversion FlexFuel E85 à Herblay (95).",
  "url": "https://midnighttunemod.fr",
  "telephone": "+33 7 70 32 18 99",
  "sameAs": [
    "https://www.instagram.com/midnight_tune_mod?igsi=MWw5cDI1MThzMGwxbw==",
    "https://www.facebook.com/share/1GX7mjMN7u/?mibextid=wwXIfr"
  ],
  "priceRange": "€€",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "12 Rue de l'Artisanat",
    "addressLocality": "Herblay-sur-Seine",
    "postalCode": "95220",
    "addressRegion": "Val-d'Oise",
    "addressCountry": "FR",
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 48.9912,
    "longitude": 2.1645,
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      "opens": "09:00",
      "closes": "19:00",
    },
  ],
  "areaServed": [
    "Herblay-sur-Seine",
    "Cergy",
    "Pontoise",
    "Argenteuil",
    "Val-d'Oise",
    "Oise",
    "Île-de-France",
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Services Reprogrammation & Mécanique",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Reprogrammation Moteur",
          "description": "Optimisation cartographique sur-mesure Stage 1 et Stage 2.",
        },
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Diagnostic Électronique",
          "description": "Bilan de santé approfondi, lecture/effacement défauts et analyse capteurs.",
        },
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Installation Pièces pour Préparation",
          "description": "Montage downpipe, turbo gros volume, échangeur et admissions.",
        },
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Conversion Éthanol (E85)",
          "description": "Reprogrammation bi-carburation automatique Superéthanol E85 et Sans-Plomb.",
        },
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Installation Pièces Mécaniques Générales",
          "description": "Montage, remplacement et entretien mécanique général.",
        },
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased dark`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#060709] text-[#f3f4f6] selection:bg-[#191970] selection:text-white">
        {children}
      </body>
    </html>
  );
}
