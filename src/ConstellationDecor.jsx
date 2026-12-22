import React, { useEffect, useState } from "react";

export function ConstellationStars({ variant = "section" }) {
  const stars =
    variant === "hero"
      ? [
          { top: "6%", left: "4%", size: "1.1rem", delay: "0s", tone: "violet" },
          { top: "14%", left: "44%", size: "0.8rem", delay: "0.9s", tone: "lilac" },
          { top: "8%", right: "10%", size: "1.35rem", delay: "0.4s", tone: "violet" },
          { top: "52%", left: "2%", size: "0.75rem", delay: "1.4s", tone: "lilac" },
          { bottom: "10%", right: "6%", size: "1.05rem", delay: "1.8s", tone: "violet" },
          { bottom: "16%", left: "38%", size: "0.9rem", delay: "2.2s", tone: "lilac" },
        ]
      : [
          { top: "0.25rem", right: "2%", size: "1rem", delay: "0.2s", tone: "violet" },
          { top: "1.8rem", right: "9%", size: "0.72rem", delay: "1.1s", tone: "lilac" },
          { top: "-0.3rem", left: "36%", size: "0.85rem", delay: "1.7s", tone: "lilac" },
        ];

  return (
    <div className="constellation-stars" aria-hidden="true">
      {stars.map((star, idx) => (
        <span
          key={idx}
          className={`constellation-star is-${star.tone}`}
          style={{
            top: star.top,
            bottom: star.bottom,
            left: star.left,
            right: star.right,
            fontSize: star.size,
            animationDelay: star.delay,
          }}
        >
          ✦
        </span>
      ))}
    </div>
  );
}

export function TiltedBand({ variant = 1, text }) {
  const [scrollingFast, setScrollingFast] = useState(false);

  useEffect(() => {
    let timer = 0;
    const onScroll = () => {
      setScrollingFast(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setScrollingFast(false), 180);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const repeated = `${text}  ${text}  ${text}  `;

  return (
    <div
      className={`constellation-band is-variant-${variant}${scrollingFast ? " is-scrolling" : ""}`}
      aria-hidden="true"
    >
      <div className="constellation-band-track">
        <span>{repeated}</span>
        <span>{repeated}</span>
      </div>
    </div>
  );
}
