import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, MessageCircle, Send, X } from "lucide-react";
import { localize } from "./i18n.js";

const guideStorageKey = "ayaPortfolioGuideHidden";
const MAX_CHAT_HISTORY_SENT = 8;
const MAX_MESSAGE_LENGTH = 500;

const sectionGuideConfig = {
  home: {
    pose: "salue",
    continuousWave: false,
    message: [
      "Bienvenue ! Je vous fais visiter.",
      "Welcome! Let me show you around.",
      "مرحباً! دعني آخذك في جولة.",
    ],
  },
  about: {
    pose: "montre",
    continuousWave: false,
    message: [
      "Voici son parcours.",
      "Here is her background.",
      "إليكم مسارها الدراسي.",
    ],
  },
  skills: {
    pose: "montre",
    continuousWave: false,
    message: [
      "Voici son équipement.",
      "Here is her toolkit.",
      "هذه أدواتها وتقنياتها.",
    ],
  },
  projects: {
    pose: "porte",
    continuousWave: false,
    message: [
      "Ce qu'elle a construit.",
      "What she has built.",
      "ما قامت ببنائه.",
    ],
  },
  certifications: {
    pose: "reflechit",
    continuousWave: false,
    message: [
      "Ses preuves, page après page.",
      "Her credentials, page by page.",
      "شهاداتها، صفحة تلو الأخرى.",
    ],
  },
  engagement: {
    pose: "salue",
    continuousWave: false,
    message: [
      "Son côté humain.",
      "Her human side.",
      "جانبها الإنساني والجمعوي.",
    ],
  },
  contact: {
    pose: "salue",
    continuousWave: true,
    message: [
      "Écrivez-lui !",
      "Write to her!",
      "تواصلوا معها!",
    ],
  },
};

const ACTION_TARGET_TO_ROUTE = {
  accueil: "home",
  apropos: "about",
  competences: "skills",
  projets: "projects",
  certifications: "certifications",
  engagement: "engagement",
  contact: "contact",
};

const ACTION_TAG_REGEX =
  /\[\[goto:(accueil|apropos|competences|projets|certifications|engagement|contact|cv)\]\]/gi;

function parseAssistantReply(rawText) {
  let action = null;
  const cleaned = rawText
    .replace(ACTION_TAG_REGEX, (_, target) => {
      if (!action) action = target.toLowerCase();
      return "";
    })
    .replace(/\s+\n/g, "\n")
    .trim();
  return { text: cleaned, action };
}

function hasArabicScript(text) {
  return /[\u0600-\u06FF]/.test(text || "");
}

export function GuideIllustration({
  pose = "salue",
  continuousWave = false,
  className = "",
}) {
  return (
    <svg
      viewBox="0 0 120 140"
      className={`guide-svg pose-${pose}${continuousWave ? " is-waving-loop" : ""} ${className}`}
      aria-hidden="true"
    >
      {/* Hair bun */}
      <circle cx="60" cy="20" r="14" className="guide-hair" />
      <path
        d="M50 20 Q60 12 70 20"
        fill="none"
        stroke="var(--accent-lilac, #b9a0e0)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Back hair */}
      <path
        d="M37 46 Q36 22 60 22 Q84 22 83 46 L84 62 Q60 66 36 62 Z"
        className="guide-hair"
      />

      {/* Violet dress / body */}
      <path
        d="M42 74 Q60 68 78 74 L86 126 Q60 132 34 126 Z"
        className="guide-dress"
      />
      {/* Lilac collar detail */}
      <path
        d="M50 74 Q60 82 70 74"
        fill="none"
        stroke="var(--accent-lilac, #b9a0e0)"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Head */}
      <circle cx="60" cy="48" r="20" className="guide-skin" />
      {/* Bangs */}
      <path
        d="M40 44 Q48 30 60 33 Q72 30 80 44 Q72 37 60 38 Q48 37 40 44 Z"
        className="guide-hair"
      />

      {/* Blinking eyes */}
      <g className="guide-eyes">
        <ellipse cx="52" cy="49" rx="2.3" ry="2.8" className="guide-eye" />
        <ellipse cx="68" cy="49" rx="2.3" ry="2.8" className="guide-eye" />
      </g>

      {/* Soft cheeks & warm smile */}
      <circle cx="46.5" cy="54" r="3" className="guide-cheek" />
      <circle cx="73.5" cy="54" r="3" className="guide-cheek" />
      <path
        d="M54 57 Q60 62 66 57"
        fill="none"
        stroke="#2a1a45"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Pose-specific arms & props */}
      {pose === "salue" && (
        <>
          <path
            d="M42 78 Q30 92 36 104"
            fill="none"
            stroke="#f4c7a5"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <g className="guide-arm-wave">
            <path
              d="M78 78 Q94 64 96 46"
              fill="none"
              stroke="#f4c7a5"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <circle cx="96" cy="44" r="4.5" fill="#f4c7a5" />
          </g>
        </>
      )}

      {pose === "montre" && (
        <>
          <path
            d="M42 78 Q32 94 38 106"
            fill="none"
            stroke="#f4c7a5"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <g className="guide-arm-point">
            <path
              d="M78 78 Q96 74 108 68"
              fill="none"
              stroke="#f4c7a5"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <circle cx="109" cy="68" r="4" fill="#f4c7a5" />
          </g>
        </>
      )}

      {pose === "porte" && (
        <>
          <path
            d="M42 78 Q34 92 44 96"
            fill="none"
            stroke="#f4c7a5"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M78 78 Q86 92 76 96"
            fill="none"
            stroke="#f4c7a5"
            strokeWidth="7"
            strokeLinecap="round"
          />
          {/* Laptop */}
          <rect
            x="40"
            y="84"
            width="40"
            height="24"
            rx="4"
            className="guide-laptop"
          />
          <circle cx="60" cy="96" r="3" fill="var(--accent-lilac, #b9a0e0)" />
        </>
      )}

      {pose === "reflechit" && (
        <>
          <path
            d="M42 78 Q32 94 42 104"
            fill="none"
            stroke="#f4c7a5"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M78 78 Q84 68 67 61"
            fill="none"
            stroke="#f4c7a5"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <circle cx="66" cy="60" r="4" fill="#f4c7a5" />
        </>
      )}
    </svg>
  );
}

export default function GuideGirl({ page, language, onNavigate }) {
  const [hidden, setHidden] = useState(() => {
    try {
      return window.sessionStorage.getItem(guideStorageKey) === "1";
    } catch {
      return false;
    }
  });
  const [chatOpen, setChatOpen] = useState(false);
  const [bubbleVisible, setBubbleVisible] = useState(true);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorText, setErrorText] = useState("");

  const timerRef = useRef(null);
  const inputRef = useRef(null);
  const messagesEndRef = useRef(null);

  const config = sectionGuideConfig[page] ?? sectionGuideConfig.home;

  useEffect(() => {
    setBubbleVisible(true);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setBubbleVisible(false);
    }, 4000);
    return () => window.clearTimeout(timerRef.current);
  }, [page, language]);

  useEffect(() => {
    if (!chatOpen) return undefined;
    const focusId = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setChatOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(focusId);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [chatOpen]);

  useEffect(() => {
    if (chatOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading, chatOpen]);

  const hideGuide = () => {
    setChatOpen(false);
    setHidden(true);
    try {
      window.sessionStorage.setItem(guideStorageKey, "1");
    } catch {
      // Ignore storage errors
    }
  };

  const showGuide = () => {
    setHidden(false);
    setBubbleVisible(true);
    try {
      window.sessionStorage.removeItem(guideStorageKey);
    } catch {
      // Ignore storage errors
    }
  };

  const executeAction = (action) => {
    if (!action) return;
    if (action === "cv") {
      const link = document.createElement("a");
      link.href = "/cv-aya-elmottaky.pdf";
      link.download = "cv-aya-elmottaky.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }

    const route = ACTION_TARGET_TO_ROUTE[action];
    if (!route) return;
    onNavigate(route);
    document.getElementById(route)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const sendMessage = async (rawContent) => {
    const trimmed = rawContent.trim().slice(0, MAX_MESSAGE_LENGTH);
    if (!trimmed || isLoading) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInputValue("");
    setErrorText("");
    setIsLoading(true);

    const payloadMessages = nextHistory
      .slice(-MAX_CHAT_HISTORY_SENT)
      .map(({ role, content }) => ({ role, content }));

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: payloadMessages }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || typeof data?.reply !== "string") {
        throw new Error(data?.error || "Request failed");
      }

      const parsed = parseAssistantReply(data.reply);
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          content: data.reply,
          displayContent: parsed.text || data.reply,
          action: parsed.action,
        },
      ]);
    } catch {
      setErrorText(
        localize(
          language,
          "Désolée, l'assistant est momentanément indisponible. Vous pouvez réessayer ou passer par la section Contact.",
          "Sorry, the assistant is temporarily unavailable. Please try again or use the Contact section.",
          "عذراً، المساعد غير متاح حالياً. يمكنك المحاولة مجدداً أو استخدام قسم التواصل.",
        ),
      );
    } finally {
      setIsLoading(false);
    }
  };

  const suggestions = [
    localize(language, "Voir vos projets", "View your projects", "عرض مشاريعك"),
    localize(
      language,
      "Quelles sont vos compétences ?",
      "What are your skills?",
      "ما هي مهاراتك؟",
    ),
    localize(
      language,
      "Disponible pour un stage ?",
      "Available for an internship?",
      "هل أنت متاحة للتدريب؟",
    ),
    localize(
      language,
      "Comment vous contacter ?",
      "How to contact you?",
      "كيف أتواصل معك؟",
    ),
  ];

  const isArabicPanel =
    language === "ar" ||
    hasArabicScript(inputValue) ||
    hasArabicScript(messages[messages.length - 1]?.content);

  if (hidden) {
    return (
      <button
        type="button"
        className="guide-restore-btn"
        onClick={showGuide}
        aria-label={localize(
          language,
          "Afficher le guide du site",
          "Show site guide",
          "إظهار المرشدة",
        )}
        title={localize(
          language,
          "Afficher le guide",
          "Show guide",
          "إظهار المرشدة",
        )}
      >
        <MessageCircle size={20} aria-hidden="true" />
      </button>
    );
  }

  return (
    <aside
      className="guide-widget"
      aria-label={localize(
        language,
        "Guide interactive du portfolio",
        "Interactive portfolio guide",
        "مرشدة ملف الأعمال التفاعلية",
      )}
    >
      {chatOpen ? (
        <div
          className="guide-chat-panel"
          role="dialog"
          aria-modal="false"
          aria-labelledby="guide-chat-title"
          dir={isArabicPanel ? "rtl" : "ltr"}
        >
          <div className="guide-chat-header">
            <div className="guide-chat-header-info">
              <span className="guide-chat-avatar-mini" aria-hidden="true">
                <GuideIllustration pose={config.pose} />
              </span>
              <div>
                <h2 id="guide-chat-title" className="guide-chat-title">
                  {localize(
                    language,
                    "Assistante du portfolio",
                    "Portfolio Assistant",
                    "مساعدة ملف الأعمال",
                  )}
                </h2>
                <p className="guide-chat-subtitle">
                  {localize(
                    language,
                    "Posez vos questions sur Aya",
                    "Ask anything about Aya",
                    "اسأل عن آية ومشاريعها",
                  )}
                </p>
              </div>
            </div>
            <button
              type="button"
              className="guide-chat-close"
              onClick={() => setChatOpen(false)}
              aria-label={localize(
                language,
                "Fermer l'assistant",
                "Close assistant",
                "إغلاق المساعد",
              )}
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="guide-chat-messages" aria-live="polite">
            <div className="guide-chat-msg is-assistant">
              <p>
                {localize(
                  language,
                  "Bonjour ! Je suis la guide du portfolio d'Aya. Que souhaitez-vous découvrir ?",
                  "Hello! I'm Aya's portfolio guide. What would you like to explore?",
                  "مرحباً! أنا مرشدة ملف أعمال آية. ماذا تود أن تكتشف؟",
                )}
              </p>
            </div>

            {messages.length === 0 && (
              <div className="guide-chat-chips">
                {suggestions.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    className="guide-chat-chip"
                    disabled={isLoading}
                    onClick={() => sendMessage(chip)}
                  >
                    {chip}
                  </button>
                ))}
              </div>
            )}

            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`guide-chat-msg ${msg.role === "user" ? "is-user" : "is-assistant"}`}
                dir={hasArabicScript(msg.content) ? "rtl" : undefined}
              >
                <p>{msg.displayContent ?? msg.content}</p>
                {msg.action && (
                  <button
                    type="button"
                    className="guide-chat-action-btn"
                    onClick={() => executeAction(msg.action)}
                  >
                    {localize(language, "Y aller", "Go there", "الانتقال")}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </button>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="guide-chat-msg is-assistant is-typing">
                <span className="guide-typing-dots" aria-label="Loading">
                  <span />
                  <span />
                  <span />
                </span>
              </div>
            )}

            {errorText && (
              <p className="guide-chat-error" role="alert">
                {errorText}
              </p>
            )}

            <div ref={messagesEndRef} />
          </div>

          <form
            className="guide-chat-form"
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage(inputValue);
            }}
          >
            <input
              ref={inputRef}
              type="text"
              className="guide-chat-input"
              value={inputValue}
              maxLength={MAX_MESSAGE_LENGTH}
              disabled={isLoading}
              onChange={(event) => setInputValue(event.target.value)}
              placeholder={localize(
                language,
                "Posez une question…",
                "Ask a question…",
                "اطرح سؤالاً…",
              )}
              aria-label={localize(
                language,
                "Message pour l'assistant",
                "Message for the assistant",
                "رسالة إلى المساعد",
              )}
            />
            <button
              type="submit"
              className="guide-chat-send"
              disabled={isLoading || !inputValue.trim()}
              aria-label={localize(language, "Envoyer", "Send", "إرسال")}
            >
              <Send size={16} aria-hidden="true" />
            </button>
          </form>
        </div>
      ) : (
        bubbleVisible && (
          <div className="guide-bubble" role="status" aria-live="polite">
            <p className="guide-bubble-text">
              {localize(language, ...config.message)}
            </p>
          </div>
        )
      )}

      <div className="guide-character-wrap">
        <button
          type="button"
          className="guide-close-btn"
          onClick={hideGuide}
          aria-label={localize(
            language,
            "Masquer le guide pour cette session",
            "Hide guide for this session",
            "إخفاء المرشدة لهذه الجلسة",
          )}
        >
          <X size={12} aria-hidden="true" />
        </button>

        <button
          type="button"
          className="guide-avatar-btn"
          aria-expanded={chatOpen}
          aria-label={localize(
            language,
            "Ouvrir l'assistant IA du portfolio",
            "Open portfolio AI assistant",
            "فتح المساعد الذكي لملف الأعمال",
          )}
          onClick={() => setChatOpen((open) => !open)}
        >
          <GuideIllustration
            pose={config.pose}
            continuousWave={config.continuousWave}
          />
        </button>
      </div>
    </aside>
  );
}
