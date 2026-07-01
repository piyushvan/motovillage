import React from "react";

export interface GlassCardProps {
  cardRef: React.RefObject<HTMLDivElement | null>;
  className: string;
  style?: React.CSSProperties;
  tagline: string;
  headingNormal: string;
  headingHighlight?: string;
  headingEnd?: string;
  children: React.ReactNode;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  cardRef,
  className,
  style,
  tagline,
  headingNormal,
  headingHighlight,
  headingEnd,
  children,
}) => {
  const isWorkshop = className.includes("homepage-section-workshop");
  return (
    <div
      ref={cardRef}
      className={`glass-panel services-details-glass gsap-scroll-panel ${className}`}
      style={style}
    >
      <div style={{ color: "var(--color-orange)", fontFamily: "var(--font-mono)", fontSize: "0.91rem", fontWeight: 800, letterSpacing: "4px", textTransform: "uppercase", marginBottom: "15px" }}>
        {tagline}
      </div>
      <h1 style={{ fontSize: isWorkshop ? "2.4rem" : "2.6rem", fontWeight: 900, textTransform: "uppercase", color: "var(--color-white)", lineHeight: 1.15, marginBottom: isWorkshop ? "15px" : "20px" }}>
        {headingNormal} {headingHighlight && <span className="text-highlight">{headingHighlight}</span>} {headingEnd}
      </h1>
      {children}
    </div>
  );
};
