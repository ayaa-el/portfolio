import React, { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import LanguageGate from "./LanguageGate.jsx";
import SiteHeader from "./SiteHeader.jsx";
import GuideGirl from "./GuideGirl.jsx";
import { TiltedBand } from "./ConstellationDecor.jsx";
import {
  localize,
  themeStorageKey,
  languageStorageKey,
  pageDescription,
  pageTitle,
  supportedLanguages,
  translate,
} from "./i18n.js";
import {
  AboutPage,
  CertificationsPage,
  ContactPage,
  EngagementPage,
  ProjectsPage,
  SimpleHomePage,
  SkillsPage,
} from "./PortfolioPages.jsx";

function readPageFromHash() {
  const route = window.location.hash.replace(/^#\/?/, "").split(/[/?]/)[0];
  const routes = [
    "home",
    "about",
    "skills",
    "certifications",
    "projects",
    "engagement",
    "contact",
  ];
  return routes.includes(route) ? route : "home";
}

function readInitialLanguage() {
  const requested = new URLSearchParams(window.location.search).get("lang");
  if (supportedLanguages.includes(requested)) return requested;

  try {
    const saved = window.localStorage.getItem(languageStorageKey);
    return supportedLanguages.includes(saved) ? saved : null;
  } catch {
    return null;
  }
}

function getSystemTheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function readInitialTheme() {
  try {
    const savedTheme = window.localStorage.getItem(themeStorageKey);
    if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
  } catch {
    // Theme follows the system when browser storage is unavailable.
  }
  return getSystemTheme();
}

export default function App() {
  const [initialLanguage] = useState(readInitialLanguage);
  const [language, setLanguage] = useState(initialLanguage ?? "fr");
  const [gateOpen, setGateOpen] = useState(!initialLanguage);
  const [langFading, setLangFading] = useState(false);
  const [page, setPage] = useState(readPageFromHash);
  const [theme, setTheme] = useState(readInitialTheme);
  const mainRef = useRef(null);
  const themeTransitionTimerRef = useRef(null);
  const langFadeTimerRef = useRef(null);
  const t = (key) => translate(key, language);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.title = pageTitle(page, language);

    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = pageDescription(page, language);
  }, [language, page]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      "content",
      theme === "dark" ? "#1e1233" : "#f1ebf8",
    );
  }, [theme]);

  useEffect(() => {
    const main = mainRef.current;
    if (
      !main ||
      gateOpen ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    const revealTargets = main.querySelectorAll(
      "section, .card-clean, .github-repository",
    );
    if (!("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
    );

    revealTargets.forEach((target) => {
      target.classList.add("scroll-reveal");
      observer.observe(target);
    });

    return () => observer.disconnect();
  }, [gateOpen]);

  useEffect(() => {
    if (gateOpen) return undefined;

    const sections = [...(mainRef.current?.querySelectorAll(".portfolio-section") ?? [])];
    const updateActiveSection = () => {
      let activeSection;
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= window.innerHeight * 0.38) {
          activeSection = section;
        }
      });
      setPage(activeSection?.id ?? "home");
    };
    const handleHashChange = () => {
      const route = readPageFromHash();
      setPage(route);
      if (window.location.hash.startsWith("#/")) {
        document.getElementById(route)?.scrollIntoView({ behavior: "smooth" });
      }
    };

    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    window.addEventListener("hashchange", handleHashChange);

    const route = readPageFromHash();
    if (window.location.hash) {
      document.getElementById(route)?.scrollIntoView({
        behavior: "auto",
        block: "start",
      });
    }
    updateActiveSection();

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [gateOpen]);

  useEffect(() => {
    const colorScheme = window.matchMedia("(prefers-color-scheme: dark)");
    const followSystemTheme = () => {
      try {
        if (window.localStorage.getItem(themeStorageKey)) return;
      } catch {
        setTheme(colorScheme.matches ? "dark" : "light");
        return;
      }
      setTheme(colorScheme.matches ? "dark" : "light");
    };

    colorScheme.addEventListener("change", followSystemTheme);
    return () => colorScheme.removeEventListener("change", followSystemTheme);
  }, []);

  useEffect(() => {
    if (!gateOpen) mainRef.current?.focus({ preventScroll: true });
  }, [gateOpen]);

  useEffect(
    () => () => {
      window.clearTimeout(themeTransitionTimerRef.current);
      window.clearTimeout(langFadeTimerRef.current);
      document.documentElement.classList.remove("theme-transitioning");
    },
    [],
  );

  const chooseLanguage = (nextLanguage) => {
    if (!supportedLanguages.includes(nextLanguage)) return;
    try {
      window.localStorage.setItem(languageStorageKey, nextLanguage);
    } catch {
      // The selected language remains active for the current page view.
    }
    const url = new URL(window.location.href);
    url.searchParams.set("lang", nextLanguage);
    window.history.replaceState(null, "", url);

    if (!gateOpen && nextLanguage !== language) {
      setLangFading(true);
      window.clearTimeout(langFadeTimerRef.current);
      langFadeTimerRef.current = window.setTimeout(() => {
        setLanguage(nextLanguage);
        setLangFading(false);
      }, 140);
    } else {
      setLanguage(nextLanguage);
      setGateOpen(false);
    }
  };

  const toggleTheme = (event) => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.clearTimeout(themeTransitionTimerRef.current);

    const applyTheme = () => flushSync(() => setTheme(nextTheme));

    if (prefersReducedMotion) {
      root.classList.remove("theme-transitioning");
      applyTheme();
    } else if (typeof document.startViewTransition === "function") {
      const bounds = event?.currentTarget?.getBoundingClientRect();
      root.style.setProperty(
        "--theme-switch-x",
        `${bounds ? bounds.left + bounds.width / 2 : window.innerWidth / 2}px`,
      );
      root.style.setProperty(
        "--theme-switch-y",
        `${bounds ? bounds.top + bounds.height / 2 : window.innerHeight / 2}px`,
      );

      const transition = document.startViewTransition(applyTheme);
      transition.finished.then(
        () => {
          root.style.removeProperty("--theme-switch-x");
          root.style.removeProperty("--theme-switch-y");
        },
        () => {
          root.style.removeProperty("--theme-switch-x");
          root.style.removeProperty("--theme-switch-y");
        },
      );
    } else {
      root.classList.add("theme-transitioning");
      themeTransitionTimerRef.current = window.setTimeout(() => {
        root.classList.remove("theme-transitioning");
        themeTransitionTimerRef.current = null;
      }, 420);
      applyTheme();
    }

    try {
      window.localStorage.setItem(themeStorageKey, nextTheme);
    } catch {
      // Keep the choice active for the current page view.
    }
  };

  const navigate = (nextPage) => setPage(nextPage);

  const band1Text = localize(
    language,
    "DÉVELOPPEMENT WEB ✦ SYSTÈMES D'INFORMATION ✦",
    "WEB DEVELOPMENT ✦ INFORMATION SYSTEMS ✦",
    "تطوير الويب ✦ نظم المعلومات ✦",
  );
  const band2Text = localize(
    language,
    "PROJETS ✦ COMPÉTENCES ✦ EJM ✦ CERTIFICATIONS ✦",
    "PROJECTS ✦ SKILLS ✦ EJM ✦ CERTIFICATIONS ✦",
    "المشاريع ✦ المهارات ✦ EJM ✦ الشهادات ✦",
  );

  return (
    <div className="min-h-screen flex flex-col constellation-shell">
      {gateOpen && (
        <LanguageGate
          onChoose={chooseLanguage}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
      )}
      <a href="#main-content" className="skip-link">
        {t("Passer au contenu principal")}
      </a>
      <SiteHeader
        page={page}
        language={language}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigate={navigate}
        onLanguageChange={chooseLanguage}
      />
      <main
        id="main-content"
        ref={mainRef}
        tabIndex="-1"
        className={`flex-grow pt-16 pb-16${langFading ? " is-lang-fading" : ""}`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <section id="home" className="portfolio-section constellation-dots-bg">
            <SimpleHomePage
              language={language}
              t={t}
              heroActive={!gateOpen}
              onOpenIntro={() => setGateOpen(true)}
            />
          </section>
        </div>

        <TiltedBand variant={1} text={band1Text} />

        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <section id="about" className="portfolio-section">
            <AboutPage language={language} t={t} />
          </section>
          <section id="skills" className="portfolio-section constellation-dots-bg">
            <SkillsPage language={language} t={t} />
          </section>
        </div>

        <TiltedBand variant={2} text={band2Text} />

        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <section id="certifications" className="portfolio-section">
            <CertificationsPage language={language} t={t} />
          </section>
          <section id="projects" className="portfolio-section">
            <ProjectsPage language={language} t={t} />
          </section>
        </div>

        <TiltedBand variant={1} text={band1Text} />

        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <section id="engagement" className="portfolio-section constellation-dots-bg">
            <EngagementPage language={language} t={t} />
          </section>
        </div>

        <TiltedBand variant={2} text={band2Text} />

        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <section id="contact" className="portfolio-section">
            <ContactPage language={language} t={t} />
          </section>
        </div>
      </main>
      <GuideGirl page={page} language={language} onNavigate={navigate} />
      <footer className="bg-white border-t border-slate-200 py-8 mt-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            <strong className="text-slate-900">Aya Elmottaky</strong>{" "}
            {t("— Ingénierie Informatique & Réseaux (EMSI Casablanca)")}
          </p>
          <nav className="flex flex-wrap items-center justify-center gap-4">
            {[
              ["home", "Accueil"],
              ["about", "À propos"],
              ["skills", "Compétences"],
              ["certifications", "Certifications"],
              ["projects", "Projets"],
              ["engagement", "EJM"],
              ["contact", "Contact"],
            ].map(([route, label]) => (
              <a
                key={route}
                href={`#${route}`}
                className="hover:text-indigo-700"
                onClick={() => navigate(route)}
              >
                {t(label)}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  );
}
