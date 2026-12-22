import React, { useEffect, useRef, useState } from "react";
import {
  Download,
  Mail,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { translate, localize, supportedLanguages } from "./i18n.js";

const pages = [
  ["home", "Accueil"],
  ["about", "À propos"],
  ["skills", "Compétences"],
  ["certifications", "Certifications"],
  ["projects", "Projets"],
  ["engagement", "Engagement EJM"],
  ["contact", "Contact"],
];

const languageChoices = [
  ["fr", "Français", "French", "الفرنسية"],
  ["en", "English", "English", "الإنجليزية"],
  ["ar", "العربية", "Arabic", "العربية"],
];

function normalizeSearchText(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function getSearchGroups(language, query, theme) {
  const normalizedQuery = normalizeSearchText(query.trim());
  const matches = (value) =>
    !normalizedQuery || normalizeSearchText(value).includes(normalizedQuery);

  const sectionResults = pages
    .filter(([, label]) => matches(translate(label, language)))
    .map(([route, label]) => ({
      type: "route",
      route,
      title: translate(label, language),
      description: localize(language, "Ouvrir cette section", "Open this section", "افتح هذا القسم"),
    }));

  const languageResults = languageChoices
    .filter(([, french, english, arabic]) =>
      matches(`${french} ${english} ${arabic}`),
    )
    .map(([value, french, english, arabic]) => ({
      type: "language",
      language: value,
      title: localize(language, french, english, arabic),
      description: localize(language, "Changer la langue", "Change language", "تغيير اللغة"),
    }));

  const contactResults = [
    {
      type: "route",
      route: "contact",
      title: localize(language, "Contact", "Contact", "اتصل بي"),
      description: localize(language, "Coordonnées et formulaire", "Details and contact form", "معلومات التواصل والنموذج"),
    },
    {
      type: "email",
      title: "aya.elmottaky@emsi-edu.ma",
      description: localize(language, "Envoyer un e-mail", "Send an email", "إرسال بريد إلكتروني"),
    },
  ].filter((result) => matches(`${result.title} ${result.description}`));

  const toolResults = [
    {
      type: "theme",
      title: localize(
        language,
        theme === "dark" ? "Passer au thème clair" : "Passer au thème sombre",
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme",
        theme === "dark" ? "التبديل إلى الوضع الفاتح" : "التبديل إلى الوضع الداكن",
      ),
      description: localize(language, "Changer l’apparence", "Change appearance", "تغيير المظهر"),
    },
  ].filter((result) => matches(`${result.title} ${result.description}`));

  const contentResults = [];
  if (normalizedQuery) {
    document.querySelectorAll(".portfolio-section").forEach((section) => {
      const content = section.innerText.replace(/\s+/g, " ").trim();
      const matchIndex = normalizeSearchText(content).indexOf(normalizedQuery);
      if (matchIndex < 0) return;

      const route = section.id;
      const label = pages.find(([pageId]) => pageId === route)?.[1] ?? route;
      const start = Math.max(0, matchIndex - 45);
      const end = Math.min(content.length, matchIndex + normalizedQuery.length + 90);
      const excerpt = `${start > 0 ? "…" : ""}${content.slice(start, end)}${end < content.length ? "…" : ""}`;
      contentResults.push({
        type: "route",
        route,
        title: translate(label, language),
        description: excerpt,
      });
    });
  }

  return [
    {
      label: localize(language, "Onglets", "Sections", "الأقسام"),
      results: sectionResults,
    },
    {
      label: localize(language, "Langues", "Languages", "اللغات"),
      results: languageResults,
    },
    {
      label: localize(language, "Contact", "Contact", "اتصل بي"),
      results: contactResults,
    },
    {
      label: localize(language, "Outils", "Tools", "الأدوات"),
      results: toolResults,
    },
    {
      label: localize(language, "Contenu", "Content", "المحتوى"),
      results: contentResults.slice(0, 4),
    },
  ].filter((group) => group.results.length > 0);
}

function PortfolioSearch({
  language,
  query,
  groups,
  open,
  onQueryChange,
  onOpen,
  onClose,
  onSelect,
  inputRef,
  containerRef,
  id,
  mobile = false,
}) {
  const resultsId = `portfolio-search-results-${id}`;
  const firstResultId = `${resultsId}-first`;

  return (
    <div
      ref={containerRef}
      className={`portfolio-search ${mobile ? "portfolio-search-mobile" : ""}`}
    >
      <label className="sr-only" htmlFor={`portfolio-search-${id}`}>
        {localize(language, "Rechercher dans le portfolio", "Search the portfolio", "ابحث في ملف الأعمال")}
      </label>
      <span className="portfolio-search-field">
        <Search size={16} aria-hidden="true" />
        <input
          ref={inputRef}
          id={`portfolio-search-${id}`}
          type="search"
          value={query}
          placeholder={localize(language, "Rechercher…", "Search…", "بحث…")}
          autoComplete="off"
          aria-label={localize(language, "Rechercher dans le portfolio", "Search the portfolio", "ابحث في ملف الأعمال")}
          aria-controls={resultsId}
          aria-expanded={open}
          aria-keyshortcuts="Control+K Meta+K"
          onFocus={onOpen}
          onChange={(event) => {
            onQueryChange(event.target.value);
            onOpen();
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              onClose();
            } else if (event.key === "ArrowDown" && open) {
              event.preventDefault();
              document.getElementById(firstResultId)?.focus();
            } else if (event.key === "Enter" && open) {
              event.preventDefault();
              document.getElementById(firstResultId)?.click();
            }
          }}
        />
        <kbd aria-hidden="true">Ctrl K</kbd>
      </span>
      {open && (
        <div
          id={resultsId}
          className="portfolio-search-results"
          role="listbox"
          aria-label={localize(language, "Résultats de recherche", "Search results", "نتائج البحث")}
        >
          {groups.length > 0 ? (
            groups.map((group) => (
              <div className="portfolio-search-group" role="group" aria-label={group.label} key={group.label}>
                <p>{group.label}</p>
                {group.results.map((result, index) => {
                  const key = `${result.type}-${result.route ?? result.language ?? result.title}`;
                  return (
                    <button
                      id={group === groups[0] && index === 0 ? firstResultId : undefined}
                      className="portfolio-search-result"
                      type="button"
                      role="option"
                      aria-selected="false"
                      key={key}
                      onClick={() => onSelect(result)}
                    >
                      <span>{result.title}</span>
                      <small>{result.description}</small>
                    </button>
                  );
                })}
              </div>
            ))
          ) : (
            <p className="portfolio-search-empty">
              {localize(language, "Aucun résultat trouvé.", "No results found.", "لم يتم العثور على نتائج.")}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

const languageSwitcherItems = [
  { code: "fr", label: "FR" },
  { code: "en", label: "EN" },
  { code: "ar", label: "عربية" },
];

function LanguageSwitcher({ language, onChange }) {
  return (
    <div
      className="nav-lang-switcher"
      role="group"
      aria-label={translate("Choisir la langue", language)}
    >
      {languageSwitcherItems.map(({ code, label }) => (
        <button
          key={code}
          type="button"
          lang={code}
          className={`nav-lang-btn${language === code ? " is-active" : ""}`}
          aria-pressed={language === code}
          onClick={() => onChange(code)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function LanguageSelect({ language, onChange, mobile = false }) {
  const id = mobile ? "mobile-language-select" : "language-select";

  return (
    <label className={mobile ? "block" : "sr-only"} htmlFor={id}>
      {translate("Choisir la langue", language)}
      <select
        id={id}
        className={`language-select ${mobile ? "w-full mt-2" : ""}`}
        value={language}
        onChange={(event) => {
          if (supportedLanguages.includes(event.target.value)) {
            onChange(event.target.value);
          }
        }}
      >
        <option value="fr">Français</option>
        <option value="ar">العربية</option>
        <option value="en">English</option>
      </select>
    </label>
  );
}

function ThemeToggle({ language, theme, onToggle, mobile = false }) {
  const isDark = theme === "dark";
  const label = localize(
    language,
    isDark ? "Passer au thème clair" : "Passer au thème sombre",
    isDark ? "Switch to light theme" : "Switch to dark theme",
    isDark ? "التبديل إلى الوضع الفاتح" : "التبديل إلى الوضع الداكن",
  );

  return (
    <button
      type="button"
      className={`theme-toggle ${mobile ? "w-full flex items-center justify-center gap-2" : ""}`}
      aria-label={label}
      title={label}
      onClick={onToggle}
    >
      {isDark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
      {mobile && <span>{label}</span>}
    </button>
  );
}

export default function SiteHeader({
  page,
  language,
  theme,
  onToggleTheme,
  onNavigate,
  onLanguageChange,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const menuButtonRef = useRef(null);
  const desktopSearchRef = useRef(null);
  const mobileSearchRef = useRef(null);
  const desktopSearchContainerRef = useRef(null);
  const mobileSearchContainerRef = useRef(null);
  const searchGroups = getSearchGroups(language, searchQuery, theme);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setSearchOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  useEffect(() => {
    const handleSearchShortcut = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        const mobile = window.matchMedia("(max-width: 1100px)").matches;
        if (mobile) setMenuOpen(true);
        setSearchOpen(true);
        window.requestAnimationFrame(() => {
          (mobile ? mobileSearchRef : desktopSearchRef).current?.focus();
        });
      } else if (event.key === "Escape") {
        setSearchOpen(false);
        setSearchQuery("");
      }
    };

    document.addEventListener("keydown", handleSearchShortcut);
    return () => document.removeEventListener("keydown", handleSearchShortcut);
  }, []);

  useEffect(() => {
    const closeOnOutsideClick = (event) => {
      const isInsideSearch = [
        desktopSearchContainerRef.current,
        mobileSearchContainerRef.current,
      ].some((container) => container?.contains(event.target));
      if (!isInsideSearch) setSearchOpen(false);
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, []);

  const navigate = (nextPage) => {
    setMenuOpen(false);
    setSearchOpen(false);
    setSearchQuery("");
    onNavigate(nextPage);
  };

  const activateSearchResult = (result) => {
    setSearchOpen(false);
    setSearchQuery("");

    if (result.type === "language") {
      setMenuOpen(false);
      onLanguageChange(result.language);
      return;
    }

    if (result.type === "theme") {
      onToggleTheme();
      return;
    }

    if (result.type === "email") {
      window.location.href = "mailto:aya.elmottaky@emsi-edu.ma";
      return;
    }

    navigate(result.route);
    if (window.location.hash === `#${result.route}`) {
      document.getElementById(result.route)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } else {
      window.location.hash = `#${result.route}`;
    }
  };

  const searchProps = {
    language,
    query: searchQuery,
    groups: searchGroups,
    open: searchOpen,
    onQueryChange: setSearchQuery,
    onOpen: () => setSearchOpen(true),
    onClose: () => setSearchOpen(false),
    onSelect: activateSearchResult,
  };

  const navLink = ([route, label]) => (
    <a
      key={route}
      href={`#${route}`}
      className={`nav-item ${page === route ? "active" : ""}`}
      aria-current={page === route ? "location" : undefined}
      onClick={() => navigate(route)}
    >
      {translate(label, language)}
    </a>
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50 site-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="site-nav-inner flex items-center justify-between h-16 gap-3">
          <a
            href="#home"
            className="site-nav-brand"
            onClick={() => navigate("home")}
          >
            <span className="site-nav-monogram" aria-hidden="true">AE</span>
            <span className="site-nav-brand-name">Aya Elmottaky</span>
          </a>

          <nav
            className="hidden lg:flex items-center gap-0.5"
            aria-label={translate("Navigation principale", language)}
          >
            {pages.map(navLink)}
          </nav>

          <div className="site-nav-actions hidden lg:flex items-center gap-2.5">
            <PortfolioSearch
              {...searchProps}
              inputRef={desktopSearchRef}
              containerRef={desktopSearchContainerRef}
              id="desktop"
            />
            <LanguageSwitcher language={language} onChange={onLanguageChange} />
            <ThemeToggle
              language={language}
              theme={theme}
              onToggle={onToggleTheme}
            />
            <a
              href="/cv-aya-elmottaky.pdf"
              download
              className="btn-primary header-cv"
            >
              <Download size={15} aria-hidden="true" />
              {localize(language, "CV", "CV", "السيرة الذاتية")}
            </a>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <ThemeToggle
              language={language}
              theme={theme}
              onToggle={onToggleTheme}
            />

            <button
              ref={menuButtonRef}
              type="button"
              className="p-2 rounded-lg text-slate-600 hover:bg-slate-100"
              aria-label={localize(
                language,
                menuOpen ? "Fermer le menu de navigation" : "Ouvrir le menu de navigation",
                menuOpen ? "Close navigation menu" : "Open navigation menu",
                menuOpen ? "إغلاق قائمة التنقل" : "فتح قائمة التنقل",
              )}
              aria-controls="mobile-menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label={translate("Navigation mobile", language)}
          className="md:hidden bg-white border-b border-slate-200 px-6 py-4 space-y-2"
        >
          <PortfolioSearch
            {...searchProps}
            inputRef={mobileSearchRef}
            containerRef={mobileSearchContainerRef}
            id="mobile"
            mobile
          />
          {pages.map(([route, label]) => (
            <a
              key={route}
              href={`#${route}`}
              className={`block py-2 ${
                page === route
                  ? "text-indigo-700 font-bold"
                  : "text-slate-700"
              }`}
              aria-current={page === route ? "location" : undefined}
              onClick={() => navigate(route)}
            >
              {translate(label, language)}
            </a>
          ))}
          <LanguageSelect
            language={language}
            onChange={onLanguageChange}
            mobile
          />
          <a
            href="#contact"
            className="btn-secondary mobile-contact"
            onClick={() => navigate("contact")}
          >
            <Mail size={16} aria-hidden="true" />
            {translate("Me contacter", language)}
          </a>
          <a
            href="/cv-aya-elmottaky.pdf"
            download
            className="btn-primary mobile-cv"
          >
            <Download size={16} aria-hidden="true" />
            {localize(language, "CV", "CV", "السيرة الذاتية")}
          </a>
        </nav>
      )}
    </header>
  );
}
