import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Code2,
  Download,
  Droplets,
  ExternalLink,
  Github,
  GraduationCap,
  HeartHandshake,
  Linkedin,
  Mail,
  MapPin,
  Plus,
  RefreshCw,
  RotateCcw,
  Send,
  ShieldCheck,
  Star,
  UsersRound,
  Wrench,
  X,
} from "lucide-react";
import { localize } from "./i18n.js";
import { ConstellationStars } from "./ConstellationDecor.jsx";
import portrait from "../assets/images/aya-elmottaky-cutout.png";
import reactLogo from "devicon/icons/react/react-original.svg";
import javascriptLogo from "devicon/icons/javascript/javascript-original.svg";
import html5Logo from "devicon/icons/html5/html5-original.svg";
import css3Logo from "devicon/icons/css3/css3-original.svg";
import tailwindLogo from "devicon/icons/tailwindcss/tailwindcss-original.svg";
import pythonLogo from "devicon/icons/python/python-original.svg";
import javaLogo from "devicon/icons/java/java-original.svg";
import phpLogo from "devicon/icons/php/php-original.svg";
import mysqlLogo from "devicon/icons/mysql/mysql-original.svg";
import mongodbLogo from "devicon/icons/mongodb/mongodb-original.svg";
import neo4jLogo from "devicon/icons/neo4j/neo4j-original.svg";
import vscodeLogo from "devicon/icons/vscode/vscode-original.svg";
import gitLogo from "devicon/icons/git/git-original.svg";
import githubLogo from "devicon/icons/github/github-original.svg";
import dockerLogo from "devicon/icons/docker/docker-original.svg";
import typescriptLogo from "devicon/icons/typescript/typescript-original.svg";
import nodejsLogo from "devicon/icons/nodejs/nodejs-original.svg";
import dotnetLogo from "devicon/icons/dotnetcore/dotnetcore-original.svg";
import cLogo from "devicon/icons/c/c-original.svg";
import cppLogo from "devicon/icons/cplusplus/cplusplus-original.svg";

function PageHeading({ eyebrow, title, description, t }) {
  return (
    <div className="mb-10 relative">
      <ConstellationStars variant="section" />
      <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
        <a href="#home" className="hover:text-indigo-700">
          {t("Accueil")}
        </a>
        <span aria-hidden="true">/</span>
        <span className="text-slate-800 font-semibold">{t(title)}</span>
      </div>
      <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">
        {t(eyebrow)}
      </span>
      <h2 className="constellation-section-title text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">
        {t(title)}
      </h2>
      <p className="text-slate-600 text-base sm:text-lg mt-2 max-w-3xl">
        {t(description)}
      </p>
    </div>
  );
}

function SectionLink({ href, children }) {
  return (
    <a href={href} className="btn-primary shrink-0">
      {children}
      <ArrowRight size={16} aria-hidden="true" />
    </a>
  );
}

export function SimpleHomePage({ language, t, heroActive = true, onOpenIntro }) {
  const sections = [
    {
      href: "#about",
      icon: GraduationCap,
      title: "Mon Parcours & Vision",
      description:
        "Formation en 4ème année à l'EMSI Casablanca, genèse de ma passion pour le digital, méthodologie et qualités personnelles.",
      action: "Lire la présentation détaillée",
    },
    {
      href: "#skills",
      icon: Code2,
      title: "Compétences Techniques",
      description:
        "Front-End (React, JS), Back-End (Python, Java, PHP), Bases de Données (SQL, MongoDB) et outils d'ingénierie (VS Code, Git).",
      action: "Voir la matrice de compétences",
    },
    {
      href: "#certifications",
      icon: Award,
      title: "Certifications",
      description:
        "Certification officielle DELF B2 et 6 certificats Coursera en machine learning, génie logiciel, développement web, C++ et communication.",
      action: "Voir mes certifications",
    },
    {
      href: "#projects",
      icon: Wrench,
      title: "Projets Réalisés",
      description: "Études de cas complètes :",
      action: "Explorer les fiches projets",
    },
    {
      href: "#engagement",
      icon: HeartHandshake,
      title: "Engagement Humanitaire (EJM)",
      description:
        "Responsabilités de Vice-Présidente : caravanes solidaires, actions dans les écoles, orphelinats et partenariats associatifs.",
      action: "Découvrir les actions associatives",
    },
    {
      href: "#contact",
      icon: Mail,
      title: "Me Contacter & Opportunités Professionnelles",
      description:
        "Disponible pour des échanges concernant des stages techniques, des projets de fin d’études (PFE) ou des collaborations web & logicielles. Coordonnées directes et formulaire.",
      action: "Accéder à la page contact",
    },
  ];
  const circleText = localize(
    language,
    "DÉVELOPPEMENT WEB ✦ SYSTÈMES D'INFORMATION ✦ ",
    "WEB DEVELOPMENT ✦ INFORMATION SYSTEMS ✦ ",
    "تطوير الويب ✦ نظم المعلومات ✦ ",
  );

  return (
    <>
      <section
        className={`portfolio-home-hero py-10 sm:py-16 border-b border-slate-200 relative${heroActive ? " is-hero-active" : ""}`}
      >
        <ConstellationStars variant="hero" />
        <div className="portfolio-home-grid grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10 items-center">
          <div className="portfolio-home-copy max-w-3xl">
            <div className="hero-stagger-1 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              {t("Disponible pour un stage technique & opportunités de projets")}
            </div>
            <p className="portfolio-home-label hero-stagger-1">
              {localize(
                language,
                "DÉVELOPPEMENT DIGITAL & SYSTÈMES D'INFORMATION",
                "DIGITAL DEVELOPMENT & INFORMATION SYSTEMS",
                "التطوير الرقمي ونظم المعلومات",
              )}
            </p>
            <h1 className="portfolio-name hero-stagger-2" dir="ltr">
              <span>AYA</span>
              <span className="portfolio-name-outline">
                ELMOTTAKY
                <span className="portfolio-name-square" aria-hidden="true" />
              </span>
            </h1>
            <p className="portfolio-tagline hero-stagger-3">
              {localize(language, "Je conçois des applications", "I design applications", "أصمم التطبيقات")}{" "}
              <span>
                {localize(
                  language,
                  "et j'organise l'information qui les fait vivre.",
                  "and organize the information that makes them work.",
                  "وأنظم المعلومات التي تمنحها الحياة.",
                )}
              </span>
            </p>
            <p className="portfolio-home-study hero-stagger-3">
              {localize(
                language,
                "IIR 4e année · Spécialité 2DSI · EMSI Casablanca",
                "4th-year IIR · 2DSI specialization · EMSI Casablanca",
                "السنة الرابعة IIR · تخصص 2DSI · EMSI الدار البيضاء",
              )}
            </p>
            <div className="portfolio-home-actions hero-stagger-4 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn-primary">
                <Code2 size={16} aria-hidden="true" />
                {localize(language, "Découvrir mes projets", "Explore my projects", "اكتشف مشاريعي")}
              </a>
              <a href="/cv-aya-elmottaky.pdf" download className="btn-secondary">
                <Download size={16} aria-hidden="true" />
                {localize(language, "Télécharger mon CV", "Download my CV", "تحميل سيرتي الذاتية")}
              </a>
              <a
                href="https://www.linkedin.com/in/aya-elmottaky-817b17296/"
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                <Linkedin size={16} aria-hidden="true" />
                LinkedIn
              </a>
            </div>
          </div>
          <div className="portfolio-home-photo hero-stagger-4 pt-2 lg:pt-0">
            <div className="constellation-photo-stage">
              <svg
                className="constellation-circle-text"
                viewBox="0 0 320 320"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="hero-orbit-text-path"
                    d="M 160, 160 m -134, 0 a 134,134 0 1,1 268,0 a 134,134 0 1,1 -268,0"
                  />
                </defs>
                <text>
                  <textPath href="#hero-orbit-text-path" startOffset="0%">
                    {circleText}
                  </textPath>
                </text>
              </svg>
              <div className="constellation-blob-frame">
                <img
                  src={portrait}
                  alt={t("Portrait d’Aya Elmottaky")}
                  className="portfolio-portrait mx-auto"
                />
              </div>
            </div>
            {onOpenIntro && (
              <div className="constellation-intro-return-wrap">
                <button
                  type="button"
                  className="constellation-intro-return-btn"
                  onClick={onOpenIntro}
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  {localize(
                    language,
                    "Retour à l'intro",
                    "Back to intro",
                    "العودة إلى المقدمة",
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="home-timeline-section py-5">
        <div className="home-timeline-heading mb-5">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">
            {t("Pages Détaillées")}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
            {t("Explorez chaque domaine en détail")}
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            {t("Accédez aux sections complètes consacrées à mon profil, mes compétences, mes réalisations et mon engagement.")}
          </p>
        </div>
        <nav className="home-timeline" aria-label={t("Pages Détaillées")}>
          {sections.map(({ href, icon: Icon, title, description, action }) => (
            <a
              key={href}
              href={href}
              className="home-timeline-item"
            >
              <span className="home-timeline-content">
                <Icon className="home-timeline-icon" size={19} aria-hidden="true" />
                <h3>{t(title)}</h3>
                <p>
                  {t(description)}
                  {title === "Projets Réalisés" && (
                    <> <em>AquaSmart</em>, <em>{t("Maintenance Navale")}</em>, <em>EMSI Catalogue</em> {localize(language, "et", "and", "و")} <em>SmartTech Assist</em>.</>
                  )}
                </p>
                <span className="home-timeline-link">
                  {t(action)}
                  <ArrowRight size={13} aria-hidden="true" />
                </span>
              </span>
              <span className="home-timeline-stem" aria-hidden="true" />
              <span className="home-timeline-dot" aria-hidden="true" />
            </a>
          ))}
        </nav>
      </section>
    </>
  );
}

export function AboutPage({ language, t }) {
  const strengths = [
    [
      "Dynamique & Motivée",
      "Prête à relever des défis et à s'investir pleinement dans des projets ambitieux.",
    ],
    [
      "Organisée & Rigoureuse",
      "Méthodologie structurée dans la planification, le code et la gestion des priorités.",
    ],
    [
      "Sens du Leadership",
      "Capacité éprouvée à fédérer, encourager et orienter une équipe vers le succès.",
    ],
    [
      "Curiosité Technologique",
      "Veille continue sur les nouveaux frameworks, les outils et les bonnes pratiques.",
    ],
  ];
  const editorRef = useRef(null);
  const [typingStarted, setTypingStarted] = useState(false);
  const [typedCharacterCount, setTypedCharacterCount] = useState(0);
  const profile = {
    name: "Aya Elmottaky",
    school: t("EMSI (École Marocaine des Sciences de l’Ingénieur)"),
    year: localize(language, "4e année IIR", "4th-year IIR", "السنة الرابعة IIR"),
    city: t("Casablanca, Maroc"),
    clubRole: t("Vice-Présidente du club EJM"),
    tools: ["Visual Studio Code", "Git", "Linux/Windows"],
    qualities: strengths.map(([title]) => t(title)),
  };
  const codeRows = [
    [
      { type: "keyword", text: "const " },
      { type: "variable", text: "aya" },
      { type: "punctuation", text: " = {" },
    ],
    [
      { type: "property", text: "  name" },
      { type: "punctuation", text: ": " },
      { type: "string", text: JSON.stringify(profile.name) },
      { type: "punctuation", text: "," },
    ],
    [
      { type: "property", text: "  school" },
      { type: "punctuation", text: ": " },
      { type: "string", text: JSON.stringify(profile.school) },
      { type: "punctuation", text: "," },
    ],
    [
      { type: "property", text: "  year" },
      { type: "punctuation", text: ": " },
      { type: "string", text: JSON.stringify(profile.year) },
      { type: "punctuation", text: "," },
    ],
    [
      { type: "property", text: "  city" },
      { type: "punctuation", text: ": " },
      { type: "string", text: JSON.stringify(profile.city) },
      { type: "punctuation", text: "," },
    ],
    [
      { type: "property", text: "  clubRole" },
      { type: "punctuation", text: ": " },
      { type: "string", text: JSON.stringify(profile.clubRole) },
      { type: "punctuation", text: "," },
    ],
    [
      { type: "property", text: "  tools" },
      { type: "punctuation", text: ": [" },
      { type: "string", text: profile.tools.map((tool) => JSON.stringify(tool)).join(", ") },
      { type: "punctuation", text: "]," },
    ],
    [
      { type: "property", text: "  qualities" },
      { type: "punctuation", text: ": [" },
    ],
    ...profile.qualities.map((quality) => [
      { type: "string", text: `    ${JSON.stringify(quality)},` },
    ]),
    [{ type: "punctuation", text: "  ]" }],
    [{ type: "punctuation", text: "};" }],
  ];
  const codeText = codeRows
    .map((row) => row.map(({ text }) => text).join(""))
    .join("\n");

  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return undefined;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      setTypingStarted(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTypingStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(editor);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!typingStarted) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTypedCharacterCount(codeText.length);
      return undefined;
    }

    let currentCount = 0;
    const timer = window.setInterval(() => {
      currentCount = Math.min(currentCount + 3, codeText.length);
      setTypedCharacterCount(currentCount);
      if (currentCount === codeText.length) window.clearInterval(timer);
    }, 16);
    return () => window.clearInterval(timer);
  }, [codeText, typingStarted]);

  let codeOffset = 0;
  const renderedCodeRows = codeRows.map((row, rowIndex) => {
    const rowStart = codeOffset;
    const renderedParts = row.map(({ type, text }, partIndex) => {
      const visibleLength = Math.max(
        0,
        Math.min(text.length, typedCharacterCount - codeOffset),
      );
      codeOffset += text.length;
      return visibleLength > 0 ? (
        <span className={`about-code-${type}`} key={partIndex}>
          {text.slice(0, visibleLength)}
        </span>
      ) : null;
    });
    codeOffset += rowIndex < codeRows.length - 1 ? 1 : 0;

    return typedCharacterCount > rowStart ? (
      <span className="about-code-line" key={rowIndex}>
        {renderedParts}
      </span>
    ) : null;
  });

  return (
    <>
      <section className="about-intro-layout">
        <div className="about-intro-copy">
          <nav className="about-breadcrumb" aria-label={t("Fil d’Ariane")}>
            <a href="#home">{t("Accueil")}</a>
            <span aria-hidden="true">/</span>
            <span>{t("À propos")}</span>
          </nav>
          <span className="about-eyebrow">{t("Page Détaillée")}</span>
          <h1>
            {localize(language, "Qui suis-je ?", "Who am I?", "من أنا؟")}
          </h1>
          <p className="about-intro-text">
            <span>
              {localize(
                language,
                "Étudiante en 4e année IIR à l’EMSI Casablanca.",
                "Fourth-year IIR student at EMSI Casablanca.",
                "طالبة في السنة الرابعة IIR في EMSI الدار البيضاء.",
              )}
            </span>
            <span>
              {localize(
                language,
                "Passionnée par le web et la gestion des données.",
                "Passionate about web development and data management.",
                "شغوفة بتطوير الويب وإدارة البيانات.",
              )}
            </span>
            <span>
              {localize(
                language,
                "Vice-Présidente du club humanitaire EJM.",
                "Vice President of the EJM humanitarian club.",
                "نائبة رئيس النادي الإنساني EJM.",
              )}
            </span>
          </p>
          <a href="#projects" className="btn-primary about-project-link">
            {localize(language, "Voir mes projets", "View my projects", "شاهد مشاريعي")}
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>

        <div
          className="about-code-window"
          ref={editorRef}
          role="region"
          aria-label={localize(
            language,
            "Profil JavaScript d’Aya",
            "Aya’s JavaScript profile",
            "ملف آية بلغة جافاسكريبت",
          )}
        >
          <div className="about-code-toolbar" aria-hidden="true">
            <span className="about-code-dot about-code-dot-red" />
            <span className="about-code-dot about-code-dot-yellow" />
            <span className="about-code-dot about-code-dot-green" />
            <span className="about-code-tab">aya.js</span>
          </div>
          <pre className="about-code-body" aria-hidden="true">
            <code>{renderedCodeRows}</code>
            {typingStarted && typedCharacterCount < codeText.length && (
              <span className="about-code-caret" />
            )}
          </pre>
          <span className="sr-only">{codeText}</span>
        </div>
      </section>

      <section className="about-project-strip" aria-label={t("Projets")}>
        <h2>{t("Projets")}</h2>
        <ul className="about-project-tags">
          {[
            ["AquaSmart", "AquaSmart", "AquaSmart"],
            ["Maintenance navale", "Naval maintenance", "صيانة السفن"],
            ["EMSI Catalogue", "EMSI Catalogue", "EMSI Catalogue"],
            ["SmartTech Assist", "SmartTech Assist", "SmartTech Assist"],
          ].map(([french, english, arabic]) => (
            <li key={french}>
              <a href="#projects">{localize(language, french, english, arabic)}</a>
            </li>
          ))}
        </ul>
      </section>

      <ol className="about-journey">
        <li className="about-journey-step">
          <span className="about-journey-dot" aria-hidden="true" />
          <h2>{t("Formation")}</h2>
          <p>
            {localize(
              language,
              "4e année en Ingénierie Informatique & Réseaux à l’EMSI Casablanca.",
              "Fourth-year Computer and Network Engineering student at EMSI Casablanca.",
              "السنة الرابعة في هندسة المعلومات والشبكات في EMSI الدار البيضاء.",
            )}
          </p>
        </li>
        <li className="about-journey-step">
          <span className="about-journey-dot" aria-hidden="true" />
          <h2>{localize(language, "Passion", "Passion", "الشغف")}</h2>
          <p>
            {localize(
              language,
              "Développement web, logiciels robustes et gestion optimisée des données.",
              "Web development, robust software, and optimized data management.",
              "تطوير الويب والبرمجيات المتينة وإدارة البيانات بكفاءة.",
            )}
          </p>
        </li>
        <li className="about-journey-step">
          <span className="about-journey-dot" aria-hidden="true" />
          <h2>{localize(language, "Engagement", "Engagement", "الالتزام")}</h2>
          <p>
            {localize(
              language,
              "Vice-Présidente du club humanitaire Espoir des Jeunes Marocains (EJM).",
              "Vice President of the Espoir des Jeunes Marocains (EJM) humanitarian club.",
              "نائبة رئيس النادي الإنساني أمل الشباب المغربي (EJM).",
            )}
          </p>
        </li>
      </ol>

      <section className="about-strengths" aria-labelledby="about-strengths-title">
        <h2 id="about-strengths-title">{t("Qualités & Savoir-Être")}</h2>
        <ul className="about-strength-badges">
          {strengths.map(([title, detail]) => (
            <li
              className="about-quality-badge"
              key={title}
              aria-label={`${t(title)}. ${t(detail)}`}
            >
              <Check size={16} aria-hidden="true" />
              <span>{t(title)}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

const skillOrbits = [
  {
    id: "frontend",
    title: ["Front-End", "Front-End", "الواجهة الأمامية"],
    note: ["Responsive UI", "Responsive UI", "واجهة متجاوبة"],
    items: [
      { name: "React", logo: reactLogo },
      { name: "JavaScript", logo: javascriptLogo },
      { name: "HTML5", logo: html5Logo },
      { name: "CSS3", logo: css3Logo },
      { name: "Tailwind CSS", logo: tailwindLogo },
    ],
  },
  {
    id: "backend",
    title: ["Back-End", "Back-End", "الواجهة الخلفية"],
    items: [
      { name: "Python", logo: pythonLogo },
      { name: "Java", logo: javaLogo },
      { name: "PHP", logo: phpLogo },
    ],
  },
  {
    id: "data",
    title: ["Données", "Data", "البيانات"],
    note: ["MCD/MLD", "CDM/LDM", "MCD/MLD"],
    items: [
      { name: "MySQL", logo: mysqlLogo },
      { name: "MongoDB", logo: mongodbLogo },
      { name: "Neo4j", logo: neo4jLogo },
    ],
  },
  {
    id: "tools",
    title: ["Outils", "Tools", "الأدوات"],
    note: ["UML & Agilité", "UML & Agile", "UML والمنهجية الرشيقة"],
    items: [
      { name: "VS Code", logo: vscodeLogo },
      { name: "Git", logo: gitLogo },
      { name: "GitHub", logo: githubLogo },
      { name: "Docker", logo: dockerLogo },
    ],
  },
];

const infinityPath =
  "M 210 75 C 150 35 40 40 40 125 C 40 210 150 215 210 175 C 270 215 380 210 380 125 C 380 40 270 35 210 75 Z";

function SkillOrbit({ orbit, language }) {
  const svgRef = useRef(null);
  const pathRef = useRef(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [staticPoints, setStaticPoints] = useState([]);
  const title = localize(language, ...orbit.title);
  const duration = 24;
  const pathId = `skill-orbit-${orbit.id}-path`;
  const titleId = `skill-orbit-${orbit.id}-title`;

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const updatePreference = () =>
      setPrefersReducedMotion(motionPreference.matches);

    updatePreference();
    motionPreference.addEventListener("change", updatePreference);
    return () =>
      motionPreference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;

    const pathLength = path.getTotalLength();
    setStaticPoints(
      orbit.items.map((_, index) =>
        path.getPointAtLength(
          (pathLength * (index + 0.5)) / orbit.items.length,
        ),
      ),
    );
  }, [orbit.items]);

  const pauseOrbit = () => svgRef.current?.pauseAnimations();
  const resumeOrbit = () => svgRef.current?.unpauseAnimations();

  return (
    <article className="skill-orbit-card" aria-labelledby={titleId}>
      <h3 id={titleId}>{title}</h3>
      <svg
        ref={svgRef}
        className="skill-orbit-svg"
        viewBox="0 0 420 250"
        role="img"
        aria-labelledby={`${titleId} skill-orbit-${orbit.id}-description`}
      >
        <title id={`skill-orbit-${orbit.id}-description`}>
          {orbit.items.map(({ name }) => name).join(", ")}
        </title>
        <defs>
          <filter
            id={`skill-orbit-${orbit.id}-glow`}
            x="-25%"
            y="-25%"
            width="150%"
            height="150%"
          >
            <feGaussianBlur stdDeviation="3" result="glow" />
            <feMerge>
              <feMergeNode in="glow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          ref={pathRef}
          id={pathId}
          className="skill-orbit-path"
          d={infinityPath}
          filter={`url(#skill-orbit-${orbit.id}-glow)`}
        />
        {orbit.items.map((item, index) => {
          const point = staticPoints[index];
          return (
            <g
              className="skill-orbit-node"
              key={item.name}
              transform={
                prefersReducedMotion && point
                  ? `translate(${point.x} ${point.y})`
                  : undefined
              }
            >
              {!prefersReducedMotion && (
                <animateMotion
                  begin={`${-((duration * (index + 0.5)) / orbit.items.length)}s`}
                  calcMode="paced"
                  dur={`${duration}s`}
                  repeatCount="indefinite"
                >
                  <mpath href={`#${pathId}`} />
                </animateMotion>
              )}
              <foreignObject x="-32" y="-27" width="64" height="54">
                <div
                  xmlns="http://www.w3.org/1999/xhtml"
                  className="skill-orbit-item"
                  onMouseEnter={pauseOrbit}
                  onMouseLeave={resumeOrbit}
                >
                  <img className="skill-orbit-logo" src={item.logo} alt="" />
                  <span>{item.name}</span>
                </div>
              </foreignObject>
            </g>
          );
        })}
      </svg>
      {orbit.note && (
        <p className="skill-orbit-note">
          {localize(language, ...orbit.note)}
        </p>
      )}
    </article>
  );
}

export function SkillsPage({ language, t }) {
  return (
    <>
      <header className="skills-page-heading">
        <div className="skills-page-breadcrumb">
          <a href="#home">{t("Accueil")}</a>
          <span aria-hidden="true">/</span>
          <span>{t("Compétences")}</span>
        </div>
        <span className="skills-page-eyebrow">{t("Page Détaillée")}</span>
        <h2>
          {localize(language, "Ce que j’utilise", "What I Use", "ما أستخدمه")}
        </h2>
      </header>
      <div className="skills-orbit-grid">
        {skillOrbits.map((orbit) => (
          <SkillOrbit key={orbit.id} orbit={orbit} language={language} />
        ))}
      </div>
    </>
  );
}

const certificationBookPages = [
  {
    id: "delf-b2",
    previewImg: "/certifications/previews/delf-b2.jpg",
    pdfUrl: "/certifications/delf-b2.pdf",
    icon: Award,
    title: ["DELF B2", "DELF B2", "DELF B2"],
    issuer: [
      "France Éducation international · Institut français du Maroc",
      "France Éducation international · Institut français du Maroc",
      "France Éducation international · المعهد الفرنسي بالمغرب",
    ],
    level: [
      "Niveau B2 · 15 févr. 2023",
      "Level B2 · Feb 15, 2023",
      "المستوى B2 · ١٥ فبراير ٢٠٢٣",
    ],
    summary: [
      "Attestation de réussite officielle attestant une maîtrise indépendante et courante de la langue française (CECRL).",
      "Official certificate attesting independent, fluent proficiency in French (CEFR B2).",
      "شهادة نجاح رسمية تثبت إتقاناً مستقلاً ومتقدماً للغة الفرنسية وفق الإطار الأوروبي المرجعي.",
    ],
    caption: [
      "Attestation de Réussite · Session 202301T",
      "Certificate of Achievement · Session 202301T",
      "شهادة النجاح · دورة 202301T",
    ],
  },
  {
    id: "duke-ml",
    previewImg: "/certifications/previews/coursera-machine-learning-duke.jpg",
    verifyId: "ND435KC9I2JV",
    verifyUrl: "https://coursera.org/verify/ND435KC9I2JV",
    pdfUrl: "/certifications/coursera-machine-learning-duke.pdf",
    icon: ShieldCheck,
    title: [
      "Introduction to Machine Learning",
      "Introduction to Machine Learning",
      "Introduction to Machine Learning",
    ],
    issuer: [
      "Duke University · Coursera",
      "Duke University · Coursera",
      "جامعة ديوك (Duke University) · Coursera",
    ],
    level: [
      "Certificat de cours · 21 déc. 2026",
      "Course Certificate · Dec 21, 2026",
      "شهادة دورة · ٢١ ديسمبر ٢٠٢٦",
    ],
    summary: [
      "Fondamentaux de l'apprentissage automatique (Machine Learning) et modélisation prédictive.",
      "Fundamentals of machine learning and predictive modeling.",
      "أساسيات تعلم الآلة والنمذجة التنبؤية.",
    ],
    caption: [
      "Certificat Coursera · ID ND435KC9I2JV",
      "Coursera Certificate · ID ND435KC9I2JV",
      "شهادة Coursera · رمز ND435KC9I2JV",
    ],
  },
  {
    id: "hkust-se",
    previewImg: "/certifications/previews/coursera-software-engineering-hkust.jpg",
    verifyId: "ZOKOBO1JIVWB",
    verifyUrl: "https://coursera.org/verify/ZOKOBO1JIVWB",
    pdfUrl: "/certifications/coursera-software-engineering-hkust.pdf",
    icon: ShieldCheck,
    title: [
      "Software Engineering: Software Design and Project Management",
      "Software Engineering: Software Design and Project Management",
      "Software Engineering: Software Design and Project Management",
    ],
    issuer: [
      "The Hong Kong University of Science and Technology (HKUST) · Coursera",
      "The Hong Kong University of Science and Technology (HKUST) · Coursera",
      "جامعة هونغ كونغ للعلوم والتكنولوجيا (HKUST) · Coursera",
    ],
    level: [
      "Certificat de cours · 14 nov. 2026",
      "Course Certificate · Nov 14, 2026",
      "شهادة دورة · ١٤ نوفمبر ٢٠٢٦",
    ],
    summary: [
      "Principes de conception logicielle, architecture et gestion de projets informatiques.",
      "Software design principles, architecture, and IT project management.",
      "مبادئ تصميم البرمجيات وهندستها وإدارة المشاريع المعلوماتية.",
    ],
    caption: [
      "Certificat Coursera · ID ZOKOBO1JIVWB",
      "Coursera Certificate · ID ZOKOBO1JIVWB",
      "شهادة Coursera · رمز ZOKOBO1JIVWB",
    ],
  },
  {
    id: "umich-js",
    previewImg: "/certifications/previews/coursera-javascript-jquery-json-umich.jpg",
    verifyId: "Z8PWZTYXLA2U",
    verifyUrl: "https://coursera.org/verify/Z8PWZTYXLA2U",
    pdfUrl: "/certifications/coursera-javascript-jquery-json-umich.pdf",
    icon: Code2,
    title: [
      "JavaScript, jQuery, and JSON",
      "JavaScript, jQuery, and JSON",
      "JavaScript, jQuery, and JSON",
    ],
    issuer: [
      "University of Michigan · Coursera",
      "University of Michigan · Coursera",
      "جامعة ميشيغان · Coursera",
    ],
    level: [
      "Certificat de cours · 25 déc. 2025",
      "Course Certificate · Dec 25, 2025",
      "شهادة دورة · ٢٥ ديسمبر ٢٠٢٥",
    ],
    summary: [
      "Développement front-end dynamique avec JavaScript, jQuery et échanges de données JSON.",
      "Dynamic front-end development with JavaScript, jQuery, and JSON data exchange.",
      "تطوير الواجهة الأمامية التفاعلية باستخدام JavaScript وjQuery وتبادل بيانات JSON.",
    ],
    caption: [
      "Certificat Coursera · ID Z8PWZTYXLA2U",
      "Coursera Certificate · ID Z8PWZTYXLA2U",
      "شهادة Coursera · رمز Z8PWZTYXLA2U",
    ],
  },
  {
    id: "epfl-cpp",
    previewImg: "/certifications/previews/coursera-poo-cpp-epfl.jpg",
    verifyId: "1AJ5J8YZ7PQF",
    verifyUrl: "https://coursera.org/verify/1AJ5J8YZ7PQF",
    pdfUrl: "/certifications/coursera-poo-cpp-epfl.pdf",
    icon: Code2,
    title: [
      "Introduction à la programmation orientée objet (en C++)",
      "Introduction to Object-Oriented Programming (in C++)",
      "مدخل إلى البرمجة كائنية التوجه (بلغة C++)",
    ],
    issuer: [
      "École Polytechnique Fédérale de Lausanne (EPFL) · Coursera",
      "École Polytechnique Fédérale de Lausanne (EPFL) · Coursera",
      "المعهد الفدرالي للتكنولوجيا في لوزان (EPFL) · Coursera",
    ],
    level: [
      "Certificat de cours · 22 déc. 2025",
      "Course Certificate · Dec 22, 2025",
      "شهادة دورة · ٢٢ ديسمبر ٢٠٢٥",
    ],
    summary: [
      "Fondamentaux de la programmation orientée objet en C++ : classes, encapsulation, héritage et polymorphisme.",
      "Object-oriented programming fundamentals in C++: classes, encapsulation, inheritance, and polymorphism.",
      "أساسيات البرمجة كائنية التوجه بلغة C++: الأصناف والتغليف والوراثة وتعدد الأشكال.",
    ],
    caption: [
      "Certificat Coursera · ID 1AJ5J8YZ7PQF",
      "Coursera Certificate · ID 1AJ5J8YZ7PQF",
      "شهادة Coursera · رمز 1AJ5J8YZ7PQF",
    ],
  },
  {
    id: "uw-public-speaking",
    previewImg: "/certifications/previews/coursera-public-speaking-uw.jpg",
    verifyId: "PCZCL9BZUV3F",
    verifyUrl: "https://coursera.org/verify/PCZCL9BZUV3F",
    pdfUrl: "/certifications/coursera-public-speaking-uw.pdf",
    icon: UsersRound,
    title: [
      "Introduction to Public Speaking",
      "Introduction to Public Speaking",
      "Introduction to Public Speaking",
    ],
    issuer: [
      "University of Washington · Coursera",
      "University of Washington · Coursera",
      "جامعة واشنطن · Coursera",
    ],
    level: [
      "Certificat de cours · 30 déc. 2024",
      "Course Certificate · Dec 30, 2024",
      "شهادة دورة · ٣٠ ديسمبر ٢٠٢٤",
    ],
    summary: [
      "Prise de parole en public, structuration de discours et présentation persuasive.",
      "Public speaking, speech structuring, and persuasive presentation skills.",
      "الإلقاء والتحدث أمام الجمهور وتنظيم الخطاب والعروض التقديمية المقنعة.",
    ],
    caption: [
      "Certificat Coursera · ID PCZCL9BZUV3F",
      "Coursera Certificate · ID PCZCL9BZUV3F",
      "شهادة Coursera · رمز PCZCL9BZUV3F",
    ],
  },
  {
    id: "uc-chile-english",
    previewImg: "/certifications/previews/coursera-english-workplace-uc-chile.jpg",
    verifyId: "3AI4UZQEK0IJ",
    verifyUrl: "https://coursera.org/verify/3AI4UZQEK0IJ",
    pdfUrl: "/certifications/coursera-english-workplace-uc-chile.pdf",
    icon: GraduationCap,
    title: [
      "English for Common Interactions in the Workplace: Basic Level",
      "English for Common Interactions in the Workplace: Basic Level",
      "English for Common Interactions in the Workplace: Basic Level",
    ],
    issuer: [
      "Pontificia Universidad Católica de Chile (UC Chile) · Coursera",
      "Pontificia Universidad Católica de Chile (UC Chile) · Coursera",
      "الجامعة البابوية الكاثوليكية في تشيلي (UC Chile) · Coursera",
    ],
    level: [
      "Niveau Basic · 26 nov. 2024",
      "Basic Level · Nov 26, 2024",
      "المستوى الأساسي · ٢٦ نوفمبر ٢٠٢٤",
    ],
    summary: [
      "Communication professionnelle de base en anglais dans les interactions quotidiennes au travail.",
      "Foundational workplace English for everyday professional communication.",
      "أساسيات التواصل المهني باللغة الإنجليزية في بيئة العمل اليومية.",
    ],
    caption: [
      "Certificat Coursera · ID 3AI4UZQEK0IJ",
      "Coursera Certificate · ID 3AI4UZQEK0IJ",
      "شهادة Coursera · رمز 3AI4UZQEK0IJ",
    ],
  },
];

function BookLeftPage({ page, language }) {
  const Icon = page.icon;
  return (
    <div className="cert-book-page cert-book-page-left">
      <div className="cert-preview-frame">
        {page.previewImg ? (
          <img
            src={page.previewImg}
            alt={localize(language, ...page.title)}
            className="cert-preview-img"
            loading="eager"
          />
        ) : (
          <div
            className="cert-preview-placeholder"
            role="img"
            aria-label={localize(language, ...page.title)}
          >
            <span className="cert-preview-placeholder-icon">
              <Icon size={26} aria-hidden="true" />
            </span>
            <span className="cert-preview-placeholder-kicker">
              {page.isUpcoming
                ? localize(language, "PROCHAIN CHAPITRE", "NEXT CHAPTER", "الفصل القادم")
                : localize(language, "APERÇU PROVISOIRE", "PLACEHOLDER PREVIEW", "معاينة مؤقتة")}
            </span>
            <span className="cert-preview-placeholder-title">
              {page.isUpcoming
                ? localize(language, "Bientôt disponible", "Coming soon", "قريباً")
                : "DELF B2"}
            </span>
            <span className="cert-preview-placeholder-note">
              {page.isUpcoming
                ? localize(
                    language,
                    "Une nouvelle certification viendra compléter ce livre.",
                    "A new certification will be added to this book.",
                    "ستُضاف شهادة جديدة لإثراء هذا الكتاب.",
                  )
                : localize(
                    language,
                    "Langue française · Niveau B2 (fichier à insérer).",
                    "French language · Level B2 (file to be added).",
                    "اللغة الفرنسية · المستوى B2 (سيُضاف الملف لاحقاً).",
                  )}
            </span>
          </div>
        )}
      </div>
      <p className="cert-preview-caption" dir={language === "ar" ? "rtl" : "ltr"}>
        {localize(language, ...page.caption)}
      </p>
    </div>
  );
}

function BookRightPage({ page, index, total, language }) {
  const dir = language === "ar" ? "rtl" : "ltr";
  const pageNumberLabel = localize(
    language,
    `PAGE ${index + 1}`,
    `PAGE ${index + 1}`,
    `الصفحة ${index + 1}`,
  );

  return (
    <div className="cert-book-page cert-book-page-right" dir={dir}>
      <div className="cert-page-info">
        <div className="cert-page-meta-top">
          <span className="cert-page-label">{pageNumberLabel}</span>
          <span className="cert-page-counter">
            {index + 1} / {total}
          </span>
        </div>

        <div className="cert-page-body">
          <h3 className="cert-page-title">{localize(language, ...page.title)}</h3>
          <dl className="cert-page-details">
            <div className="cert-page-detail-row">
              <dt>{localize(language, "Organisme", "Issuer", "الجهة المانحة")}</dt>
              <dd>{localize(language, ...page.issuer)}</dd>
            </div>
            <div className="cert-page-detail-row">
              <dt>{localize(language, "Niveau / Date", "Level / Date", "المستوى / التاريخ")}</dt>
              <dd>{localize(language, ...page.level)}</dd>
            </div>
          </dl>
          <p className="cert-page-summary">{localize(language, ...page.summary)}</p>
        </div>

        <div className="cert-page-footer">
          {page.verifyUrl ? (
            <>
              <a
                href={page.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cert-book-link"
              >
                {localize(language, "Voir le certificat", "View certificate", "عرض الشهادة")}
                <ExternalLink size={14} aria-hidden="true" />
              </a>
              {page.pdfUrl && (
                <a
                  href={page.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-book-link-secondary"
                >
                  <Download size={14} aria-hidden="true" />
                  PDF
                </a>
              )}
            </>
          ) : page.pdfUrl ? (
            <a
              href={page.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cert-book-link"
            >
              {localize(language, "Voir le certificat", "View certificate", "عرض الشهادة")}
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          ) : (
            <span className="cert-book-status-note">
              <Clock3 size={14} aria-hidden="true" />
              {localize(language, ...page.statusNote)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export function CertificationsPage({ language, t }) {
  const total = certificationBookPages.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [flipState, setFlipState] = useState(null);
  const [isFading, setIsFading] = useState(false);
  const sectionRef = useRef(null);
  const touchStartRef = useRef(null);
  const flipTimerRef = useRef(null);
  const fadeTimerRef = useRef(null);

  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReducedMotion(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(
    () => () => {
      window.clearTimeout(flipTimerRef.current);
      window.clearTimeout(fadeTimerRef.current);
    },
    [],
  );

  const goToPage = (targetIndex) => {
    if (
      targetIndex < 0 ||
      targetIndex >= total ||
      targetIndex === activeIndex ||
      flipState
    ) {
      return;
    }

    const isMobile =
      typeof window !== "undefined" && window.innerWidth < 768;

    if (reducedMotion || isMobile) {
      setActiveIndex(targetIndex);
      setIsFading(true);
      window.clearTimeout(fadeTimerRef.current);
      fadeTimerRef.current = window.setTimeout(() => setIsFading(false), 320);
      return;
    }

    const direction = targetIndex > activeIndex ? "next" : "prev";
    setFlipState({ from: activeIndex, to: targetIndex, direction });

    window.clearTimeout(flipTimerRef.current);
    flipTimerRef.current = window.setTimeout(() => {
      setActiveIndex(targetIndex);
      setFlipState(null);
    }, 820);
  };

  const goPrev = () => goToPage(activeIndex - 1);
  const goNext = () => goToPage(activeIndex + 1);

  useEffect(() => {
    const handleWindowKeyDown = (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      const tag = event.target?.tagName?.toLowerCase();
      if (
        tag === "input" ||
        tag === "textarea" ||
        tag === "select" ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey
      ) {
        return;
      }
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const inView =
        rect.top < window.innerHeight * 0.65 && rect.bottom > window.innerHeight * 0.35;
      if (!inView) return;

      if (event.key === "ArrowRight") goToPage(activeIndex + 1);
      if (event.key === "ArrowLeft") goToPage(activeIndex - 1);
    };

    window.addEventListener("keydown", handleWindowKeyDown);
    return () => window.removeEventListener("keydown", handleWindowKeyDown);
  });

  const handleTouchStart = (event) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) return;
    const touch = event.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy)) return;
    if (dx < 0) goNext();
    else goPrev();
  };

  const displayedIndex = flipState ? flipState.to : activeIndex;
  const baseLeftPage =
    flipState?.direction === "next"
      ? certificationBookPages[flipState.from]
      : certificationBookPages[flipState ? flipState.to : activeIndex];
  const baseRightPage =
    flipState?.direction === "prev"
      ? certificationBookPages[flipState.from]
      : certificationBookPages[flipState ? flipState.to : activeIndex];
  const baseRightIndex =
    flipState?.direction === "prev"
      ? flipState.from
      : flipState
        ? flipState.to
        : activeIndex;

  const prevLabel = localize(language, "Page précédente", "Previous page", "الصفحة السابقة");
  const nextLabel = localize(language, "Page suivante", "Next page", "الصفحة التالية");

  return (
    <div ref={sectionRef} className="cert-book-section">
      <header className="cert-book-header">
        <div className="cert-book-breadcrumb">
          <a href="#home">{t("Accueil")}</a>
          <span aria-hidden="true">/</span>
          <span>{t("Certifications")}</span>
        </div>
        <span className="cert-book-eyebrow">
          {localize(language, "CERTIFICATIONS", "CERTIFICATIONS", "الشهادات")}
        </span>
        <h2 className="cert-book-title">
          {localize(
            language,
            "Mon livre de certifications",
            "My Book of Certifications",
            "كتاب شهاداتي",
          )}
        </h2>
      </header>

      <div className="cert-book-stage">
        <button
          type="button"
          className="cert-book-arrow cert-book-arrow-side"
          onClick={goPrev}
          disabled={activeIndex === 0 || Boolean(flipState)}
          aria-label={prevLabel}
        >
          <ChevronLeft size={22} aria-hidden="true" />
        </button>

        <div
          className="cert-book-viewport"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="cert-book"
            role="region"
            aria-roledescription="book"
            aria-label={localize(
              language,
              "Mon livre de certifications",
              "My Book of Certifications",
              "كتاب شهاداتي",
            )}
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") {
                event.preventDefault();
                goNext();
              } else if (event.key === "ArrowLeft") {
                event.preventDefault();
                goPrev();
              }
            }}
          >
            <div className={`cert-book-spread${isFading ? " is-fading" : ""}`}>
              <BookLeftPage page={baseLeftPage} language={language} />
              <BookRightPage
                page={baseRightPage}
                index={baseRightIndex}
                total={total}
                language={language}
              />
            </div>

            <div className="cert-book-spine" aria-hidden="true" />

            {flipState && (
              <div
                className={`cert-flip-leaf ${flipState.direction === "next" ? "is-next" : "is-prev"}`}
                aria-hidden="true"
              >
                <div className="cert-flip-face cert-flip-front">
                  {flipState.direction === "next" ? (
                    <BookRightPage
                      page={certificationBookPages[flipState.from]}
                      index={flipState.from}
                      total={total}
                      language={language}
                    />
                  ) : (
                    <BookLeftPage
                      page={certificationBookPages[flipState.from]}
                      language={language}
                    />
                  )}
                </div>
                <div className="cert-flip-face cert-flip-back">
                  {flipState.direction === "next" ? (
                    <BookLeftPage
                      page={certificationBookPages[flipState.to]}
                      language={language}
                    />
                  ) : (
                    <BookRightPage
                      page={certificationBookPages[flipState.to]}
                      index={flipState.to}
                      total={total}
                      language={language}
                    />
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        <button
          type="button"
          className="cert-book-arrow cert-book-arrow-side"
          onClick={goNext}
          disabled={activeIndex === total - 1 || Boolean(flipState)}
          aria-label={nextLabel}
        >
          <ChevronRight size={22} aria-hidden="true" />
        </button>
      </div>

      <div className="cert-book-controls">
        <button
          type="button"
          className="cert-book-arrow cert-book-arrow-mobile"
          onClick={goPrev}
          disabled={activeIndex === 0 || Boolean(flipState)}
          aria-label={prevLabel}
        >
          <ChevronLeft size={18} aria-hidden="true" />
        </button>

        <div
          className="cert-book-dots"
          role="tablist"
          aria-label={localize(
            language,
            "Pages du livre de certifications",
            "Certification book pages",
            "صفحات كتاب الشهادات",
          )}
        >
          {certificationBookPages.map((page, idx) => (
            <button
              key={page.id}
              type="button"
              role="tab"
              aria-selected={displayedIndex === idx}
              aria-current={displayedIndex === idx ? "page" : undefined}
              aria-label={`${localize(language, "Page", "Page", "الصفحة")} ${idx + 1}: ${localize(language, ...page.title)}`}
              title={localize(language, ...page.title)}
              className={`cert-book-dot${displayedIndex === idx ? " is-active" : ""}`}
              onClick={() => goToPage(idx)}
            />
          ))}
        </div>

        <button
          type="button"
          className="cert-book-arrow cert-book-arrow-mobile"
          onClick={goNext}
          disabled={activeIndex === total - 1 || Boolean(flipState)}
          aria-label={nextLabel}
        >
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </div>

      <p className="cert-book-hint">
        {localize(
          language,
          "Utilisez les flèches, le clavier (← / →) ou glissez pour tourner les pages.",
          "Use the arrows, keyboard (← / →), or swipe to turn the pages.",
          "استخدم الأسهم أو لوحة المفاتيح (← / →) أو اسحب لتقليب الصفحات.",
        )}
      </p>
    </div>
  );
}

const projectData = [
  {
    id: "aquasmart",
    filter: "iot",
    icon: Droplets,
    category: "IoT & Système Intelligent",
    title: "AquaSmart — Gestion Intelligente de l'Eau",
    subtitle: "Supervision en temps réel, détection prédictive d'anomalies et tableau de bord analytique",
    context: [
      "Face au stress hydrique croissant et aux pertes importantes causées par des fuites invisibles ou des surconsommations non détectées, AquaSmart a été pensé comme une solution complète d'optimisation et de surveillance continue.",
      "In response to growing water scarcity and losses caused by hidden leaks or undetected overuse, AquaSmart was designed as a complete solution for continuous monitoring and optimization.",
      "استجابةً لتزايد ندرة المياه والخسائر الناتجة عن التسربات غير المرئية أو الاستهلاك المفرط، صُمم AquaSmart كحل متكامل للمراقبة المستمرة وتحسين الاستهلاك.",
    ],
    features: [
      ["Collecte continue des données :", "Ingestion des métriques de débit, de volume et de pression mesurées à intervalles réguliers."],
      ["Détection intelligente des anomalies :", "Algorithme d’analyse des écarts par rapport aux profils types de consommation pour identifier immédiatement les fuites."],
      ["Système d'alertes instantanées :", "Notification automatisée des gestionnaires en cas de franchissement de seuils critiques."],
      ["Tableau de bord interactif :", "Interface web sous React permettant de visualiser les courbes de consommation temporelles, l'historique et les prévisions."],
      ["Rapports d'économie :", "Génération de bilans périodiques chiffrant les volumes préservés et les gains environnementaux."],
    ],
    impact: "Réduction proactive des pertes d'eau, responsabilisation des utilisateurs grâce à des indicateurs clairs et démarche éco-responsable conforme aux objectifs de développement durable.",
    tags: ["React", "Python", "IoT", "Dashboard"],
  },
  {
    id: "naval",
    filter: "naval",
    icon: Wrench,
    category: "Industrie Maritime",
    title: "Système de Gestion de Maintenance Navale",
    subtitle: "Plateforme d'aide à la décision pour le suivi technique, préventif et curatif d'une flotte",
    context: [
      "L'industrie maritime impose des exigences draconiennes de sécurité et de disponibilité. L'immobilisation imprévue d'un navire pour panne technique entraîne des coûts financiers considérables.",
      "Maritime operations demand high levels of safety and availability. Unexpected vessel downtime can be costly.",
      "تتطلب الصناعة البحرية مستويات عالية من السلامة والجاهزية، وقد يؤدي توقف السفن المفاجئ إلى تكاليف كبيرة.",
    ],
    features: [
      ["Inventaire technique des navires :", "Gestion hiérarchisée des équipements, moteurs, circuits électriques et instruments de bord avec fiches techniques."],
      ["Planification de maintenance préventive :", "Déclenchement automatique des ordres de révision en fonction des compteurs d’heures de fonctionnement en mer."],
      ["Gestion des interventions curatives :", "Traitement des anomalies signalées, création de bons de travail et affectation aux mécaniciens et techniciens."],
      ["Suivi du stock des pièces de rechange :", "Gestion des mouvements de stock, calcul des seuils critiques et alertes de réapprovisionnement."],
      ["Rapports d'expertise & KPI :", "Calcul automatisé d'indicateurs de disponibilité (MTBF, MTTR) et historique complet pour les organismes de certification maritime."],
    ],
    impact: "Suppression des fiches de suivi papier, réduction sensible des temps d'arrêt non planifiés et renforcement de la sécurité des équipages en mer grâce à une maintenance proactive.",
    tags: ["Java", "PHP", "SQL", "UML"],
  },
];

const githubProfileUrl = "https://github.com/ayaa-el";

function GitHubProjects({ language }) {
  const [repositories, setRepositories] = useState([]);
  const [status, setStatus] = useState("loading");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadRepositories() {
      setStatus("loading");
      try {
        const response = await fetch(
          "https://api.github.com/users/ayaa-el/repos?per_page=100&sort=updated",
          {
            headers: { Accept: "application/vnd.github+json" },
            signal: controller.signal,
          },
        );
        if (!response.ok) {
          throw new Error(`GitHub returned HTTP ${response.status}`);
        }

        const data = await response.json();
        if (!Array.isArray(data)) {
          throw new Error("GitHub returned an unexpected repository list.");
        }

        setRepositories(data.filter((repository) => !repository.fork));
        setStatus("success");
      } catch (error) {
        if (error.name === "AbortError") return;
        console.error("Could not load GitHub repositories.", error);
        setStatus("error");
      }
    }

    loadRepositories();
    return () => controller.abort();
  }, [retry]);

  const copy = {
    fr: {
      title: "Mes projets sur GitHub",
      intro: "Retrouvez mes dépôts publics et leur activité directement depuis mon profil GitHub.",
      loading: "Chargement de mes dépôts GitHub…",
      error: "Les dépôts GitHub ne sont pas disponibles pour le moment.",
      retry: "Réessayer",
      empty: "Aucun dépôt public à afficher pour le moment.",
      updated: "Mis à jour",
      profile: "Voir tous mes projets sur GitHub",
      repository: "Dépôt public",
    },
    en: {
      title: "My projects on GitHub",
      intro: "Browse my public repositories and recent activity from my GitHub profile.",
      loading: "Loading my GitHub repositories…",
      error: "GitHub repositories are unavailable right now.",
      retry: "Try again",
      empty: "There are no public repositories to show yet.",
      updated: "Updated",
      profile: "See all my projects on GitHub",
      repository: "Public repository",
    },
    ar: {
      title: "مشاريعي على GitHub",
      intro: "تصفح مستودعاتي العامة وآخر نشاطها مباشرة من حسابي على GitHub.",
      loading: "جارٍ تحميل مستودعات GitHub…",
      error: "مستودعات GitHub غير متاحة حالياً.",
      retry: "إعادة المحاولة",
      empty: "لا توجد مستودعات عامة لعرضها حالياً.",
      updated: "آخر تحديث",
      profile: "عرض جميع مشاريعي على GitHub",
      repository: "مستودع عام",
    },
  }[language];

  return (
    <section className="github-projects card-clean p-6 sm:p-8 mb-10">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
        <div>
          <span className="badge-clean mb-3">
            <Github size={14} aria-hidden="true" />
            {copy.repository}
          </span>
          <h2 className="text-2xl font-bold text-slate-900">{copy.title}</h2>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">{copy.intro}</p>
        </div>
        <a
          href={githubProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary text-sm shrink-0"
        >
          <Github size={16} aria-hidden="true" />
          {copy.profile}
          <ExternalLink size={14} aria-hidden="true" />
        </a>
      </div>

      {status === "loading" && (
        <p className="text-sm text-slate-500" role="status">{copy.loading}</p>
      )}
      {status === "error" && (
        <div className="github-projects-error" role="alert">
          <p className="text-sm text-slate-600">{copy.error}</p>
          <button
            type="button"
            className="btn-secondary text-sm"
            onClick={() => setRetry((current) => current + 1)}
          >
            <RefreshCw size={15} aria-hidden="true" />
            {copy.retry}
          </button>
        </div>
      )}
      {status === "success" && repositories.length === 0 && (
        <p className="text-sm text-slate-500">{copy.empty}</p>
      )}
      {status === "success" && repositories.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {repositories.map((repository) => (
            <a
              className="github-repository"
              href={repository.html_url}
              key={repository.id}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="flex items-start justify-between gap-3">
                <span className="min-w-0">
                  <span className="github-repository-name">{repository.name}</span>
                  <span className="github-repository-description">
                    {repository.description ||
                      localize(
                        language,
                        "Aucune description ajoutée à ce dépôt.",
                        "No description has been added to this repository.",
                        "لم تتم إضافة وصف لهذا المستودع.",
                      )}
                  </span>
                </span>
                <ExternalLink
                  className="github-repository-link-icon"
                  size={16}
                  aria-hidden="true"
                />
              </span>
              <span className="github-repository-meta">
                {repository.language && (
                  <span className="github-repository-language">
                    <span aria-hidden="true" />
                    {repository.language}
                  </span>
                )}
                <span>
                  <Star size={13} aria-hidden="true" />
                  {repository.stargazers_count}
                </span>
                <span>
                  <Clock3 size={13} aria-hidden="true" />
                  {copy.updated}{" "}
                  {new Intl.DateTimeFormat(language, {
                    month: "short",
                    year: "numeric",
                  }).format(new Date(repository.updated_at))}
                </span>
              </span>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}

export function ProjectsPage({ language, t }) {
  const [activeId, setActiveId] = useState("aquasmart");
  const [activeScreenshotIndex, setActiveScreenshotIndex] = useState(0);

  const projectsList = [
    {
      id: "aquasmart",
      icon: Droplets,
      name: "AquaSmart",
      description: localize(language, ...projectData[0].context),
      tags: projectData[0].tags,
      href: githubProfileUrl,
      screenshots: [
        {
          src: "/projects/aquasmart/aquasmart-home.jpg",
          label: localize(language, "Accueil", "Home", "الرئيسية"),
        },
        {
          src: "/projects/aquasmart/aquasmart-overview.jpg",
          label: localize(language, "Présentation", "Overview", "تقديم"),
        },
        {
          src: "/projects/aquasmart/aquasmart-login.jpg",
          label: localize(language, "Connexion", "Login", "تسجيل الدخول"),
        },
        {
          src: "/projects/aquasmart/aquasmart-dashboard.jpg",
          label: localize(language, "Tableau de bord", "Dashboard", "لوحة التحكم"),
        },
        {
          src: "/projects/aquasmart/aquasmart-releve.jpg",
          label: localize(language, "Nouveau relevé", "New reading", "قراءة جديدة"),
        },
      ],
    },
    {
      id: "naval",
      icon: Wrench,
      name: localize(
        language,
        "Maintenance Navale",
        "Naval Maintenance",
        "صيانة السفن",
      ),
      description: localize(language, ...projectData[1].context),
      tags: ["Java", "PHP", "SQL", "UML"],
      href: githubProfileUrl,
      screenshots: [
        {
          src: "/projects/naval/naval-portal.jpg",
          label: localize(language, "Portail d'accueil", "Welcome Portal", "بوابة الدخول"),
        },
        {
          src: "/projects/naval/naval-login.png",
          label: localize(language, "Connexion ANP", "ANP Login", "تسجيل الدخول"),
        },
        {
          src: "/projects/naval/naval-dashboard.png",
          label: localize(language, "Tableau de bord", "Dashboard", "لوحة التحكم"),
        },
        {
          src: "/projects/naval/naval-dossiers.jpg",
          label: localize(language, "Suivi des dossiers", "Case Tracking", "متابعة الملفات"),
        },
      ],
    },
    {
      id: "emsi-catalogue",
      icon: Code2,
      name: "EMSI Catalogue",
      description: localize(
        language,
        "Application mobile de catalogue et de gestion de commandes : consultation d'articles, création de panier, enregistrement des commandes, connexion, scan de QR codes, biométrie et localisation.",
        "Mobile catalog and order management application: browsing items, creating a cart, saving orders, login, QR code scanning, biometrics, and location.",
        "تطبيق جوال للكتالوج وإدارة الطلبات: تصفح المنتجات، إنشاء سلة التسوق، تسجيل الطلبات، تسجيل الدخول، مسح رموز QR، القياسات الحيوية وتحديد الموقع.",
      ),
      tags: [
        "React Native",
        "Expo",
        "TypeScript",
        "JavaScript",
        "Expo Router",
        "SQLite",
        "Zustand",
        "Redux Toolkit",
      ],
      href: githubProfileUrl,
      screenshots: [
        {
          src: "/projects/emsi-catalogue/emsi-catalogue.png",
          label: localize(language, "Catalogue", "Catalog", "الكتالوج"),
        },
        {
          src: "/projects/emsi-catalogue/emsi-panier.png",
          label: localize(language, "Panier", "Cart", "السلة"),
        },
        {
          src: "/projects/emsi-catalogue/emsi-commandes.png",
          label: localize(language, "Commandes", "Orders", "الطلبات"),
        },
        {
          src: "/projects/emsi-catalogue/emsi-login.png",
          label: localize(language, "Connexion", "Login", "تسجيل الدخول"),
        },
        {
          src: "/projects/emsi-catalogue/emsi-parametres.png",
          label: localize(language, "Paramètres", "Settings", "الإعدادات"),
        },
      ],
    },
    {
      id: "smarttech-assist",
      icon: Wrench,
      name: "SmartTech Assist",
      description: localize(
        language,
        "Application mobile et web de support informatique dédiée aux PC personnels des étudiants de l'EMSI : 3 espaces (Étudiant, Technicien, Administrateur), diagnostic IA guidé, priorisation automatique des tickets, gestion des rendez-vous et devis de pièces.",
        "Mobile and web IT support application for EMSI students' personal PCs: 3 spaces (Student, Technician, Administrator), guided AI diagnosis, automatic ticket prioritization, appointment management, and spare-parts quotes.",
        "تطبيق جوال وويب للدعم المعلوماتي مخصص لأجهزة الحاسوب الشخصية لطلبة EMSI: 3 فضاءات (طالب، تقني، مدير)، تشخيص موجه بالذكاء الاصطناعي، ترتيب تلقائي للتذاكر، إدارة المواعيد وعروض أسعار قطع الغيار.",
      ),
      tags: [
        "React Native",
        "Expo",
        "TypeScript",
        "Node.js",
        "Express",
        "Prisma",
        "MySQL",
        "Docker",
      ],
      href: githubProfileUrl,
      screenshots: [
        {
          src: "/projects/smarttech/smarttech-home.png",
          label: localize(language, "Accueil", "Home", "الرئيسية"),
        },
        {
          src: "/projects/smarttech/smarttech-demande.png",
          label: localize(language, "Demande", "Request", "طلب جديد"),
        },
        {
          src: "/projects/smarttech/smarttech-tickets.png",
          label: localize(language, "Tickets", "Tickets", "التذاكر"),
        },
        {
          src: "/projects/smarttech/smarttech-tech.png",
          label: localize(language, "Technicien & QR", "Technician & QR", "التقني وQR"),
        },
        {
          src: "/projects/smarttech/smarttech-login.png",
          label: localize(language, "Connexion", "Login", "تسجيل الدخول"),
        },
      ],
    },
  ];

  const selectProject = (id) => {
    setActiveId(id);
    setActiveScreenshotIndex(0);
  };

  const activeProject =
    projectsList.find((item) => item.id === activeId) ?? projectsList[0];
  const ActiveIcon = activeProject.icon;
  const activeScreenshots = activeProject.screenshots ?? [];
  const currentScreenshot =
    activeScreenshots[activeScreenshotIndex] ?? activeScreenshots[0] ?? null;

  const marqueeText = localize(
    language,
    "PROJETS ✦ PROJETS ✦ PROJETS ✦",
    "PROJECTS ✦ PROJECTS ✦ PROJECTS ✦",
    "المشاريع ✦ المشاريع ✦ المشاريع ✦",
  );

  return (
    <div className="proj-split-page">
      <div className="proj-marquee" aria-label={t("Projets")}>
        <div className="proj-marquee-track">
          <span className="proj-marquee-group" aria-hidden="true">
            {marqueeText}&nbsp;
          </span>
          <span className="proj-marquee-group" aria-hidden="true">
            {marqueeText}&nbsp;
          </span>
        </div>
      </div>

      <div className="proj-split-layout">
        <div
          className="proj-split-list"
          role="list"
          aria-label={t("Projets")}
        >
          {projectsList.map((project) => {
            const isActive = project.id === activeProject.id;
            return (
              <div key={project.id} className="proj-split-item" role="listitem">
                <button
                  type="button"
                  className={`proj-split-btn${isActive ? " is-active" : ""}`}
                  aria-pressed={isActive}
                  onMouseEnter={() => selectProject(project.id)}
                  onFocus={() => selectProject(project.id)}
                  onClick={() => selectProject(project.id)}
                >
                  <span className="proj-split-btn-name">{project.name}</span>
                  {isActive && (
                    <ArrowRight
                      size={24}
                      className="proj-split-btn-arrow"
                      aria-hidden="true"
                    />
                  )}
                </button>
              </div>
            );
          })}
        </div>

        <article
          key={activeProject.id}
          className="proj-preview-card"
          aria-live="polite"
        >
          {currentScreenshot ? (
            <div className="proj-preview-gallery">
              <div className="proj-preview-image-frame">
                <img
                  src={currentScreenshot.src}
                  alt={`${activeProject.name} — ${currentScreenshot.label}`}
                  className="proj-preview-img"
                  loading="lazy"
                />
              </div>
              {activeScreenshots.length > 1 && (
                <div
                  className="proj-preview-thumbs"
                  role="tablist"
                  aria-label={localize(
                    language,
                    "Captures d'écran du projet",
                    "Project screenshots",
                    "لقطات شاشة المشروع",
                  )}
                >
                  {activeScreenshots.map((shot, idx) => (
                    <button
                      key={shot.src}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeScreenshotIndex}
                      className={`proj-preview-thumb${idx === activeScreenshotIndex ? " is-active" : ""}`}
                      onClick={() => setActiveScreenshotIndex(idx)}
                      title={shot.label}
                    >
                      <img src={shot.src} alt="" loading="lazy" />
                      <span>{shot.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="proj-preview-placeholder">
              <span className="proj-preview-placeholder-icon">
                <ActiveIcon size={28} aria-hidden="true" />
              </span>
              <span className="proj-preview-placeholder-title">
                {activeProject.name}
              </span>
            </div>
          )}

          <p className="proj-preview-desc">{activeProject.description}</p>

          {activeProject.tags.length > 0 && (
            <div className="proj-preview-tags">
              {activeProject.tags.map((tag) => (
                <span key={tag} className="badge-clean badge-primary">
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="proj-preview-footer">
            <a
              href={activeProject.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary proj-preview-link"
            >
              {localize(language, "Voir le projet", "View project", "عرض المشروع")}
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          </div>
        </article>
      </div>

      <GitHubProjects language={language} />

      <section className="card-clean p-6 sm:p-8 bg-rose-50/70 border-rose-100 flex flex-col sm:flex-row items-center justify-between gap-5">
        <div>
          <h2 className="text-lg font-bold text-rose-950">
            {t("Au-delà de la technique : mon engagement humain")}
          </h2>
          <p className="text-sm text-rose-800/80 mt-1">
            {t("Découvrez mes responsabilités de Vice-Présidente au sein du club humanitaire Espoir des Jeunes Marocains (EJM).")}
          </p>
        </div>
        <SectionLink href="#engagement">{t("Voir mes actions avec l'EJM")}</SectionLink>
      </section>
    </div>
  );
}

const engagementInitiatives = [
  {
    title: "1. Caravanes Humanitaires dans les Zones Rurales",
    description: "Organisation de missions humanitaires vers des villages enclavés, particulièrement lors des périodes hivernales rigoureuses.",
    points: [
      ["Acheminement de paniers alimentaires de première nécessité et d'eau potable.", "Providing essential food baskets and drinking water.", "توفير سلال غذائية أساسية ومياه صالحة للشرب."],
      ["Distribution de vêtements chauds, couvertures épaisses et chaussures adaptées.", "Distributing warm clothing, blankets, and suitable footwear.", "توزيع الملابس الدافئة والأغطية والأحذية المناسبة."],
      ["Coordination logistique complexe sur des routes montagneuses avec les autorités locales.", "Coordinating mountain-route logistics with local authorities.", "تنسيق الجوانب اللوجستية على الطرق الجبلية بالتعاون مع السلطات المحلية."],
    ],
  },
  {
    title: "2. Soutien aux Écoles & Orphelinats",
    description: "Actions dédiées aux enfants orphelins et aux élèves d'établissements scolaires défavorisés pour encourager la scolarisation et l'épanouissement.",
    points: [
      ["Distribution de cartables complets, livres et fournitures scolaires pour la rentrée.", "Providing school bags, books, and supplies for the school year.", "توزيع الحقائب والكتب واللوازم المدرسية مع بداية السنة."],
      ["Animation d'ateliers récréatifs, artistiques et d'initiation aux outils numériques.", "Running recreational, creative, and digital-literacy workshops.", "تنظيم ورشات ترفيهية وفنية وتعريفية بالأدوات الرقمية."],
      ["Rénovation et embellissement des espaces d'apprentissage et aires de jeux.", "Improving learning spaces and playgrounds.", "تهيئة فضاءات التعلم ومناطق اللعب وتحسينها."],
    ],
  },
  {
    title: "3. Solidarité auprès des Personnes Âgées",
    description: "Visites régulières au sein des maisons de retraite pour rompre l'isolement social des aînés et leur apporter chaleur humaine et attention.",
    points: [
      ["Moments d'échange, d'écoute active et de partage intergénérationnel.", "Creating time for conversation, active listening, and intergenerational exchange.", "تنظيم لحظات للحوار والإنصات والتواصل بين الأجيال."],
      ["Organisation de goûters conviviaux et d'activités culturelles adaptées.", "Organizing welcoming gatherings and accessible cultural activities.", "تنظيم لقاءات ودية وأنشطة ثقافية ملائمة."],
      ["Distribution de kits de confort personnel et de soins de base.", "Providing personal comfort and basic care kits.", "توزيع مستلزمات الراحة والعناية الأساسية."],
    ],
  },
  {
    title: "4. Opérations Solidaires & Campagnes Saisonnières",
    description: "Mobilisations rapides lors de temps forts solidaires (campagnes de Ramadan, collectes de vêtements d'hiver, appels d'urgence).",
    points: [
      ["Collecte et confection de centaines de paniers alimentaires Ramadan pour familles vulnérables.", "Preparing Ramadan food baskets for vulnerable families.", "جمع وإعداد سلال غذائية خلال رمضان للأسر الهشة."],
      ["Gestion transparente des collectes de fonds et restitution publique des bilans d'actions.", "Managing fundraisers transparently and sharing public activity reports.", "التدبير الشفاف للتبرعات ونشر حصيلة الأنشطة للعموم."],
      ["Sensibilisation citoyenne et engagement actif de la jeunesse estudiantine.", "Encouraging civic awareness and student participation.", "تعزيز الوعي المدني ومشاركة الشباب الطلابي."],
    ],
  },
];

export function EngagementPage({ language, t }) {
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    if (!selectedItem) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setSelectedItem(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [selectedItem]);

  const featuredAction = {
    id: "caravane-imsker",
    tag: localize(language, "ACTION PHARE", "FLAGSHIP ACTION", "المبادرة الرئيسية"),
    title: localize(
      language,
      "Caravane humanitaire — Douar Imsker",
      "Humanitarian trip — Douar Imsker",
      "قافلة إنسانية — دوار إمسكر",
    ),
    description: localize(
      language,
      "Organisation de missions humanitaires vers des villages enclavés, particulièrement lors des périodes hivernales rigoureuses.",
      "Organizing humanitarian visits to remote villages, especially during harsh winter periods.",
      "تنظيم بعثات إنسانية إلى القرى النائية، خصوصاً خلال فترات الشتاء القاسية.",
    ),
    points: [
      [
        "Acheminement de paniers alimentaires de première nécessité et d'eau potable.",
        "Delivering essential food baskets and drinking water.",
        "إيصال سلال المواد الغذائية الأساسية ومياه الشرب.",
      ],
      [
        "Distribution de vêtements chauds, couvertures épaisses et chaussures adaptées.",
        "Distributing warm clothing, thick blankets, and suitable footwear.",
        "توزيع الملابس الدافئة والأغطية والأحذية المناسبة.",
      ],
      [
        "Coordination logistique complexe sur des routes montagneuses avec les autorités locales.",
        "Coordinating complex logistics on mountain roads with local authorities.",
        "تنسيق العمليات اللوجستية عبر الطرق الجبلية بالتعاون مع السلطات المحلية.",
      ],
    ],
  };

  const bentoActions = [
    {
      id: "soutien-scolaire",
      num: "01",
      title: localize(language, "Soutien scolaire", "School support", "الدعم المدرسي"),
      description: localize(
        language,
        "Actions dédiées aux élèves d'établissements scolaires défavorisés pour encourager la scolarisation et l'épanouissement.",
        "Supporting students in under-resourced schools to encourage education and well-being.",
        "دعم تلاميذ المدارس الهشة لتشجيع التمدرس والنمو.",
      ),
      points: [
        [
          "Distribution de cartables complets, livres et fournitures scolaires pour la rentrée.",
          "Providing school bags, books, and supplies at the start of the school year.",
          "توزيع المحافظ والكتب واللوازم المدرسية مع بداية الموسم الدراسي.",
        ],
        [
          "Rénovation et embellissement des espaces d'apprentissage et aires de jeux.",
          "Improving learning spaces and playgrounds.",
          "ترميم فضاءات التعلم ومناطق اللعب وتحسينها.",
        ],
      ],
    },
    {
      id: "maisons-retraite",
      num: "02",
      title: localize(language, "Maisons de retraite", "Care homes", "دور المسنين"),
      description: localize(
        language,
        "Visites régulières au sein des maisons de retraite pour rompre l'isolement social des aînés et leur apporter chaleur humaine et attention.",
        "Regular visits to care homes to reduce isolation and offer older adults companionship and attention.",
        "زيارات منتظمة لدور الرعاية للتخفيف من عزلة المسنين وتقديم الاهتمام والدعم الإنساني.",
      ),
      points: [
        [
          "Moments d'échange, d'écoute active et de partage intergénérationnel.",
          "Time for conversation, attentive listening, and intergenerational exchange.",
          "لقاءات للحوار والإنصات وتبادل الخبرات بين الأجيال.",
        ],
        [
          "Organisation de goûters conviviaux et d'activités culturelles adaptées.",
          "Organizing friendly refreshments and suitable cultural activities.",
          "تنظيم لقاءات ودية وأنشطة ثقافية ملائمة.",
        ],
      ],
    },
    {
      id: "orphelinats",
      num: "03",
      title: localize(language, "Orphelinats", "Orphanages", "دور الأيتام"),
      description: localize(
        language,
        "Actions dédiées aux enfants orphelins pour encourager leur épanouissement et leur accès aux outils numériques.",
        "Supporting children in orphanages to encourage well-being and digital literacy.",
        "دعم الأطفال في دور الأيتام لتشجيع نموهم وتعلمهم الرقمي.",
      ),
      points: [
        [
          "Animation d'ateliers récréatifs, artistiques et d'initiation aux outils numériques.",
          "Running recreational, artistic, and introductory digital-skills workshops.",
          "تنشيط ورشات ترفيهية وفنية وتعريفية بالأدوات الرقمية.",
        ],
      ],
    },
    {
      id: "repas-solidaires",
      num: "04",
      title: localize(language, "Repas solidaires", "Solidarity meals", "الوجبات التضامنية"),
      description: localize(
        language,
        "Mobilisations rapides lors de temps forts solidaires et campagnes saisonnières.",
        "Quickly mobilizing for key solidarity campaigns and seasonal food drives.",
        "التعبئة السريعة خلال الحملات التضامنية والمبادرات الغذائية الموسمية.",
      ),
      points: [
        [
          "Collecte et confection de centaines de paniers alimentaires Ramadan pour familles vulnérables.",
          "Collecting and preparing hundreds of Ramadan food baskets for vulnerable families.",
          "جمع وإعداد مئات السلال الغذائية الرمضانية للأسر الهشة.",
        ],
      ],
    },
    {
      id: "aide-sans-abri",
      num: "05",
      title: localize(
        language,
        "Aide aux personnes sans-abri",
        "Support for unhoused people",
        "مساعدة الأشخاص بدون مأوى",
      ),
      description: localize(
        language,
        "Opérations solidaires et collectes d'hiver pour apporter un soutien tangible aux personnes en situation de précarité.",
        "Solidarity operations and winter drives providing practical support to vulnerable individuals.",
        "عمليات تضامنية وحملات شتوية لتقديم دعم ملموس للفئات الهشة.",
      ),
      points: [
        [
          "Distribution de vêtements chauds, couvertures épaisses et kits de confort personnel.",
          "Distributing warm clothing, thick blankets, and personal comfort kits.",
          "توزيع الملابس الدافئة والأغطية ومستلزمات الراحة الشخصية.",
        ],
      ],
    },
  ];

  const vpRole = {
    id: "vp-ejm",
    initials: "VP",
    title: localize(
      language,
      "Vice-Présidente — Club Espoir des Jeunes Marocains",
      "Vice President — Espoir des Jeunes Marocains Club",
      "نائبة الرئيس — نادي أمل الشباب المغربي",
    ),
    description: localize(
      language,
      "En tant que Vice-Présidente, j'assure un rôle central de coordination stratégique et opérationnelle : gestion des plannings d'actions, cohésion des équipes de bénévoles, développement de relations avec des entreprises partenaires et pilotage logistique des caravanes.",
      "As Vice President, I coordinate strategy and operations, including activity schedules, volunteer teams, partner relationships, and the logistics of outreach trips.",
      "بصفتي نائبة الرئيس، أساهم في التنسيق الاستراتيجي والعملياتي، من خلال تنظيم الأنشطة وتماسك فرق المتطوعين وتطوير الشراكات والإشراف على لوجستيات القوافل.",
    ),
    points: [
      [
        "Coordination générale : organisation des réunions, répartition des rôles et suivi des plannings.",
        "General coordination: organizing meetings, assigning responsibilities, and tracking schedules.",
        "التنسيق العام: تنظيم الاجتماعات وتوزيع المهام ومتابعة الجداول الزمنية.",
      ],
      [
        "Partenariats : recherche, démarchage et contractualisation de sponsors et donateurs.",
        "Partnerships: identifying sponsors and donors, conducting outreach, and formalizing partnerships.",
        "الشراكات: البحث عن الرعاة والمانحين والتواصل معهم وإبرام الشراكات.",
      ],
      [
        "Logistique terrain : gestion des convois, autorisations administratives et distribution.",
        "Field logistics: managing transport convoys, permits, and distributions.",
        "اللوجستيات الميدانية: تنسيق القوافل والتصاريح الإدارية وعمليات التوزيع.",
      ],
    ],
  };

  const ejmBandText = localize(
    language,
    "ESPOIR ✦ SOLIDARITÉ ✦ PARTAGE ✦ ",
    "HOPE ✦ SOLIDARITY ✦ SHARING ✦ ",
    "أمل ✦ تضامن ✦ مشاركة ✦ ",
  );

  return (
    <div className="ejm-bento-page">
      <header className="ejm-bento-header relative">
        <ConstellationStars variant="section" />
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
          <a href="#home" className="hover:text-indigo-700">
            {t("Accueil")}
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-slate-800 font-semibold">{t("Engagement EJM")}</span>
        </div>
        <span className="ejm-bento-eyebrow">
          {localize(language, "ENGAGEMENT EJM", "EJM INVOLVEMENT", "العمل الجمعوي EJM")}
        </span>
        <h2 className="ejm-bento-title">
          {localize(
            language,
            "Agir pour les autres",
            "Taking Action for Others",
            "العمل من أجل الآخرين",
          )}
        </h2>
      </header>

      <div className="ejm-bento-grid">
        <button
          type="button"
          className="ejm-bento-card is-featured"
          onClick={() => setSelectedItem(featuredAction)}
        >
          <div className="ejm-bento-photo-placeholder" aria-hidden="true">
            <HeartHandshake size={32} />
            <span>Douar Imsker</span>
          </div>
          <div className="ejm-bento-featured-body">
            <span className="ejm-bento-tag">{featuredAction.tag}</span>
            <h3>{featuredAction.title}</h3>
          </div>
        </button>

        {bentoActions.map((action) => (
          <button
            key={action.id}
            type="button"
            className="ejm-bento-card is-action"
            onClick={() => setSelectedItem(action)}
          >
            <span className="ejm-bento-num">{action.num}</span>
            <h3 className="ejm-bento-action-title">{action.title}</h3>
          </button>
        ))}

        <button
          type="button"
          className="ejm-bento-card is-role"
          onClick={() => setSelectedItem(vpRole)}
        >
          <span className="ejm-bento-vp">{vpRole.initials}</span>
          <h3 className="ejm-bento-role-title">{vpRole.title}</h3>
        </button>
      </div>

      <div className="ejm-bottom-band" aria-hidden="true">
        <div className="ejm-bottom-band-track">
          <span>{`${ejmBandText}${ejmBandText}${ejmBandText}`}</span>
          <span>{`${ejmBandText}${ejmBandText}${ejmBandText}`}</span>
        </div>
      </div>

      {selectedItem && (
        <div
          className="ejm-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ejm-modal-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedItem(null);
          }}
        >
          <div className="ejm-modal">
            <button
              type="button"
              className="ejm-modal-close"
              aria-label={localize(language, "Fermer", "Close", "إغلاق")}
              onClick={() => setSelectedItem(null)}
            >
              <X size={18} aria-hidden="true" />
            </button>

            <div className="ejm-modal-photo" aria-hidden="true">
              <HeartHandshake size={32} />
              <span>{selectedItem.title}</span>
            </div>

            <h3 id="ejm-modal-title" className="ejm-modal-title">
              {selectedItem.title}
            </h3>
            <p className="ejm-modal-desc">{selectedItem.description}</p>

            {selectedItem.points?.length > 0 && (
              <ul className="ejm-modal-points">
                {selectedItem.points.map(([fr, en, ar]) => (
                  <li key={fr}>{localize(language, fr, en, ar)}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function ContactPage({ language, t }) {
  const sendEmail = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get("name");
    const email = data.get("email");
    const company = data.get("company");
    const subject = data.get("subject");
    const message = data.get("message");
    const body = [
      `${t("Nom & Prénom *")}: ${name}`,
      `${t("Adresse Email *")}: ${email}`,
      ...(company ? [`${t("Entreprise / Organisme")}: ${company}`] : []),
      "",
      message,
    ].join("\n");
    const mailto = `mailto:aya.elmottaky@emsi-edu.ma?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  };
  const internshipStatus = localize(
    language,
    "Étudiante en 4ème année IIR à l'EMSI Casablanca, ouverte aux opportunités de stage technique, pré-embauche et projets de fin d'études.",
    "Fourth-year IIR student at EMSI Casablanca, open to technical internships, pre-employment opportunities, and final-year projects.",
    "طالبة في السنة الرابعة من هندسة المعلومات والشبكات في EMSI الدار البيضاء، ومنفتحة على فرص التدريب والتوظيف ومشاريع نهاية الدراسة.",
  );

  return (
    <>
      <PageHeading
        eyebrow="Contact"
        title={localize(language, "Parlons-en !", "Let's talk!", "لنتحدث!")}
        description="À la recherche d'une élève ingénieure motivée pour un stage technique, un projet de fin d'études ou une collaboration digitale ? Je serai ravie d'échanger avec vous."
        t={t}
      />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        <div className="lg:col-span-5 space-y-5">
          <section className="card-clean p-6 border-emerald-200 bg-emerald-50/50 space-y-3">
            <span className="badge-clean badge-emerald">{t("Statut Actuel")}</span>
            <h2 className="text-lg font-bold text-slate-900">
              {t("À la recherche d’un stage technique & d’un PFE")}
            </h2>
            <p className="text-sm text-slate-600">
              {internshipStatus}
            </p>
          </section>
          <section className="card-clean p-6 space-y-4">
            <h2 className="font-bold text-slate-900 text-sm uppercase tracking-wider pb-3 border-b border-slate-200">
              {t("Coordonnées Directes")}
            </h2>
            <div className="flex items-start gap-3">
              <Mail size={18} className="text-indigo-700 mt-1" aria-hidden="true" />
              <div>
                <span className="text-xs text-slate-500 block">{t("Adresse Email")}</span>
                <a className="text-sm font-semibold text-slate-900 hover:text-indigo-700" href="mailto:aya.elmottaky@emsi-edu.ma">
                  aya.elmottaky@emsi-edu.ma
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin size={18} className="text-blue-700 mt-1" aria-hidden="true" />
              <div>
                <span className="text-xs text-slate-500 block">{t("Localisation")}</span>
                <span className="text-sm font-semibold text-slate-900">{t("Casablanca, Maroc (Mobilité nationale & télétravail)")}</span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <GraduationCap size={18} className="text-emerald-700 mt-1" aria-hidden="true" />
              <div>
                <span className="text-xs text-slate-500 block">{t("Établissement d'attache")}</span>
                <span className="text-sm font-semibold text-slate-900">
                  {localize(
                    language,
                    "EMSI (École Marocaine des Sciences de l'Ingénieur)",
                    "EMSI (Moroccan School of Engineering Sciences)",
                    "EMSI (المدرسة المغربية لعلوم المهندس)",
                  )}
                </span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <HeartHandshake size={18} className="text-rose-700 mt-1" aria-hidden="true" />
              <div>
                <span className="text-xs text-slate-500 block">{t("Association")}</span>
                <span className="text-sm font-semibold text-slate-900">{t("Club Espoir des Jeunes Marocains (EJM)")}</span>
              </div>
            </div>
          </section>
          <section className="card-clean p-6 space-y-3">
            <h2 className="font-bold text-slate-900 text-sm uppercase tracking-wider pb-2 border-b border-slate-200">
              {t("Questions Fréquentes Recruteurs")}
            </h2>
            <div className="space-y-3 text-xs text-slate-600">
              <p>
                <strong className="text-slate-900 block">{t("Quel type d'opportunité recherchez-vous ?")}</strong>
                {t("Stage technique d'ingénieur ou stage de fin d'études (PFE) en développement logiciel, full-stack web ou gestion des données.")}
              </p>
              <p>
                <strong className="text-slate-900 block">{t("Êtes-vous disponible pour des missions freelance ?")}</strong>
                {t("Oui, ouverte à des projets de création de sites web ou d'applications sur-mesure pour des clients et PME.")}
              </p>
            </div>
          </section>
        </div>

        <section className="lg:col-span-7 card-clean p-6 sm:p-8 space-y-5">
          <div>
            <h2 className="text-xl font-bold text-slate-900">{t("Envoyer un Message")}</h2>
            <p className="text-sm text-slate-500 mt-1">
              {t("Remplissez les informations ci-dessous, je vous répondrai dans les plus brefs délais.")}
            </p>
          </div>
          <form className="space-y-4" onSubmit={sendEmail}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block text-xs font-semibold text-slate-700">
                {t("Nom & Prénom *")}
                <input
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder={t("Ex: Sarah Bennani")}
                  className="mt-1.5 w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                />
              </label>
              <label className="block text-xs font-semibold text-slate-700">
                {t("Adresse Email *")}
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder={t("Ex: s.bennani@entreprise.ma")}
                  className="mt-1.5 w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                />
              </label>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block text-xs font-semibold text-slate-700">
                {t("Entreprise / Organisme")}
                <input
                  name="company"
                  type="text"
                  autoComplete="organization"
                  placeholder={t("Ex: Tech Solutions SA")}
                  className="mt-1.5 w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                />
              </label>
              <label className="block text-xs font-semibold text-slate-700">
                {t("Objet de la demande *")}
                <select
                  name="subject"
                  required
                  defaultValue=""
                  className="mt-1.5 w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-600"
                >
                  <option value="" disabled>{t("Sélectionnez un sujet")}</option>
                  <option value={t("Opportunité de Stage Technique / PFE")}>{t("Opportunité de Stage Technique / PFE")}</option>
                  <option value={t("Opportunité d'Embauche / Alternance")}>{t("Opportunité d'Embauche / Alternance")}</option>
                  <option value={t("Projet de création de site web / Solution")}>{t("Projet de création de site web / Solution")}</option>
                  <option value={t("Partenariat associatif (Club EJM)")}>{t("Partenariat associatif (Club EJM)")}</option>
                  <option value={t("Autre échange professionnel")}>{t("Autre échange professionnel")}</option>
                </select>
              </label>
            </div>
            <label className="block text-xs font-semibold text-slate-700">
              {t("Votre Message *")}
              <textarea
                name="message"
                rows="5"
                required
                placeholder={t("Bonjour Aya, je vous contacte suite à la consultation de votre portfolio...")}
                className="mt-1.5 w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 resize-y"
              />
            </label>
            <button type="submit" className="btn-primary w-full py-3">
              <Send size={16} aria-hidden="true" />
              {t("Transmettre mon message")}
            </button>
            <p className="text-xs text-slate-500">
              {localize(
                language,
                "Le formulaire prépare un e-mail dans votre application de messagerie.",
                "This form opens a prepared email in your mail application.",
                "يفتح هذا النموذج رسالة جاهزة في تطبيق البريد الإلكتروني.",
              )}
            </p>
          </form>
        </section>
      </div>
    </>
  );
}
