import { pageMetadata, translations } from "../translations.js";

export const supportedLanguages = ["fr", "ar", "en"];
export const languageStorageKey = "ayaPortfolioLanguage";
export const themeStorageKey = "ayaPortfolioTheme";

export function translate(key, language) {
  return translations[language]?.[key] ?? key;
}

export function localize(language, french, english, arabic) {
  return { fr: french, en: english, ar: arabic }[language] ?? french;
}

export function pageTitle(page, language) {
  const fileByPage = {
    home: "index.html",
    about: "apropos.html",
    skills: "competences.html",
    certifications: "certifications.html",
    projects: "projets.html",
    engagement: "engagement.html",
    contact: "contact.html",
  };
  const title = pageMetadata[language]?.[fileByPage[page]]?.title;

  if (title) return title;

  return {
    home: "Aya Elmottaky | Portfolio — Étudiante en 4e année IIR",
    about: "À Propos d'Aya Elmottaky | Parcours, Vision & Qualités",
    skills: "Compétences Techniques & Méthodes | Aya Elmottaky",
    certifications: "Certifications | Aya Elmottaky",
    projects: "Projets Réalisés | Aya Elmottaky",
    engagement: "Engagement Associatif & EJM | Aya Elmottaky",
    contact: "Contact & Opportunités | Aya Elmottaky",
  }[page];
}

export function pageDescription(page, language) {
  const fileByPage = {
    home: "index.html",
    about: "apropos.html",
    skills: "competences.html",
    certifications: "certifications.html",
    projects: "projets.html",
    engagement: "engagement.html",
    contact: "contact.html",
  };
  const description =
    pageMetadata[language]?.[fileByPage[page]]?.description;

  if (description) return description;

  return {
    home: "Portfolio d'Aya Elmottaky, étudiante ingénieure en informatique et réseaux à l'EMSI Casablanca.",
    about: "Parcours, formation et profil d'Aya Elmottaky, élève ingénieure à l'EMSI Casablanca.",
    skills: "Compétences en développement web, programmation, bases de données et outils d'ingénierie.",
    certifications: "Certification officielle DELF B2 et 6 certificats Coursera en machine learning, génie logiciel, développement web, C++ et communication.",
    projects: "Études de cas des projets d'Aya Elmottaky : AquaSmart et maintenance navale.",
    engagement: "Engagement associatif d'Aya Elmottaky au sein du club Espoir des Jeunes Marocains.",
    contact: "Contacter Aya Elmottaky pour un stage, un projet de fin d'études ou une collaboration.",
  }[page];
}
