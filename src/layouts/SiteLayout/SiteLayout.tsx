import { useEffect } from "react";

import MainLayout from "@/layouts/MainLayout";
import Navbar from "@/features/navigation/Navbar";
import MobileCta from "@/features/navigation/MobileCta";
import PageTransition from "@/features/navigation/PageTransition";
import Footer from "@/sections/footer";
import JsonLd from "@/lib/JsonLd";

import { initializeScrollSystem } from "@/lib/scroll";

// Site-wide structured data — who runs the site and what she offers, so
// search and AI answer engines can tie answers about parrot behaviour to
// Franka as an entity. Prices mirror src/features/konzultacia-modal/data.ts.
const SITE = "https://volnekridla.sk";
const ORG_ID = `${SITE}/#organizacia`;
const PERSON_ID = `${SITE}/o-mne#franka`;
const AREA = [
  { "@type": "Country", name: "Slovensko" },
  { "@type": "Country", name: "Česko" },
];
const service = (name: string, description: string, url: string, price?: string) => ({
  "@type": "Service",
  name,
  description,
  url: `${SITE}${url}`,
  provider: { "@id": ORG_ID },
  areaServed: AREA,
  ...(price && {
    offers: { "@type": "Offer", price, priceCurrency: "EUR", url: `${SITE}${url}` },
  }),
});

const SITE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE}/#web`,
      url: SITE,
      name: "Voľné krídla",
      inLanguage: "sk",
      publisher: { "@id": ORG_ID },
    },
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "Voľné krídla",
      url: SITE,
      logo: `${SITE}/android-chrome-512x512.png`,
      image: `${SITE}/og-image.jpg`,
      description:
        "Online konzultácie problémového správania papagájov, tréning a výcvik voľného lietania papagájov.",
      founder: { "@id": PERSON_ID },
      areaServed: AREA,
      knowsLanguage: ["sk", "cs"],
      sameAs: [
        "https://www.instagram.com/volne.kridla",
        "https://www.facebook.com/profile.php?id=61573806387748",
      ],
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Franka Benediková",
      honorificPrefix: "Ing.",
      jobTitle: "Trénerka a poradkyňa pre správanie papagájov",
      url: `${SITE}/o-mne`,
      worksFor: { "@id": ORG_ID },
      memberOf: { "@type": "Organization", name: "L’Associazione Pappagalli in Volo" },
      address: { "@type": "PostalAddress", addressLocality: "Trnava", addressCountry: "SK" },
      knowsAbout: [
        "problémové správanie papagájov",
        "agresivita a hryzenie papagájov",
        "vytrhávanie peria a sebapoškodzovanie papagájov",
        "nadmerné kričanie papagájov",
        "výcvik papagájov pozitívnym posilňovaním",
        "target tréning",
        "voľné lietanie papagájov",
      ],
      sameAs: [
        "https://www.instagram.com/volne.kridla",
        "https://www.facebook.com/profile.php?id=61573806387748",
      ],
    },
    service(
      "Online konzultácia problémového správania papagájov",
      "Riešenie agresivity, hryzenia, kričania, vytrhávania peria, žiarlivosti a ďalšieho problémového správania papagájov cez video hovor, s WhatsApp podporou.",
      "/?konzultacia=1",
      "60",
    ),
    service(
      "Komplexná podpora pri správaní a tréningu papagája",
      "Dva video hovory, sledovanie pokroku a úprava tréningu papagája podľa jeho reakcií, s WhatsApp podporou na 2 mesiace.",
      "/?konzultacia=1",
      "90",
    ),
    service(
      "Kurz voľného lietania papagájov",
      "Vedenie od základov po prvý voľný let: privolanie (recall), príprava na rôzne situácie a mesačná WhatsApp podpora.",
      "/volne-kridla",
      "340",
    ),
    service(
      "Prezentácie o papagájoch pre školy a organizácie",
      "Zážitkové prezentácie o živote, správaní a tréningu papagájov pre školy, centrá voľného času a domovy seniorov.",
      "/pre-skoly",
    ),
  ],
};

// shared shell (background, navbar, footer) that stays mounted across route
// changes — only the routed page inside <PageTransition /> swaps, which is what
// makes navigation feel instant instead of a full reload
export default function SiteLayout() {
  useEffect(() => {
    initializeScrollSystem();
  }, []);

  return (
    <MainLayout>
      <JsonLd data={SITE_JSON_LD} />
      <Navbar />
      <PageTransition />
      <Footer />
      <MobileCta />
    </MainLayout>
  );
}
