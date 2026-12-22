import React, { useEffect, useRef, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { GuideIllustration } from "./GuideGirl.jsx";

const choices = [
  { code: "fr", label: "Français", primary: true },
  { code: "en", label: "English", primary: false },
  { code: "ar", label: "العربية", primary: false },
];

export default function LanguageGate({ onChoose, theme, onToggleTheme }) {
  const firstChoice = useRef(null);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    firstChoice.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const handleSelect = (code) => {
    if (leaving) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      onChoose(code);
      return;
    }
    setLeaving(true);
    window.setTimeout(() => onChoose(code), 760);
  };

  return (
    <section
      className={`constellation-welcome${leaving ? " is-leaving" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-name-title"
    >
      <div className="welcome-glow" aria-hidden="true" />

      <button
        type="button"
        className="welcome-theme-btn"
        aria-label={
          theme === "dark" ? "Passer au thème clair" : "Passer au thème sombre"
        }
        onClick={onToggleTheme}
      >
        {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      <div className="welcome-inner">
        <p className="welcome-kicker welcome-stagger-1">
          BIENVENUE · WELCOME · مرحبا
        </p>

        <h1
          id="welcome-name-title"
          className="welcome-name welcome-stagger-2"
          dir="ltr"
        >
          <span>AYA</span>
          <span className="welcome-name-outline">
            ELMOTTAKY
            <span className="welcome-name-square" aria-hidden="true" />
          </span>
        </h1>

        <p className="welcome-subtitle welcome-stagger-3">
          Choisissez votre langue · Choose your language · اختر لغتك
        </p>

        <div className="welcome-actions-row welcome-stagger-4">
          <div className="welcome-buttons">
            {choices.map(({ code, label, primary }, index) => (
              <button
                key={code}
                ref={index === 0 ? firstChoice : null}
                type="button"
                lang={code}
                dir={code === "ar" ? "rtl" : "ltr"}
                className={`welcome-lang-btn${primary ? " is-primary" : ""}`}
                onClick={() => handleSelect(code)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="welcome-guide" aria-hidden="true">
            <GuideIllustration pose="salue" continuousWave />
          </div>
        </div>
      </div>
    </section>
  );
}
