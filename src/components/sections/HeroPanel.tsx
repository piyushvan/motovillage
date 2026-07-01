"use client";

import React, { useState } from "react";
import { GlassCard } from "../ui/GlassCard";
import { siteContent } from "../../data/content";

interface HeroPanelProps {
  panelRef: React.RefObject<HTMLDivElement | null>;
  onBookClick: () => void;
}

export function HeroPanel({ panelRef, onBookClick }: HeroPanelProps) {
  const [isDownloading, setIsDownloading] = useState(false);

  return (
    <GlassCard
      cardRef={panelRef}
      className="homepage-section-hero panel-right"
      tagline={siteContent.hero.tagline}
      headingNormal={siteContent.hero.headingNormal}
      headingHighlight={siteContent.hero.headingHighlight}
      headingEnd={siteContent.hero.headingEnd}
    >
      <p style={{ color: "#FFFFFF", fontSize: "0.95rem", lineHeight: 1.6, marginBottom: "30px" }}>
        {siteContent.hero.description}
      </p>
      <div style={{ display: "flex", gap: "15px", justifyContent: "flex-end" }}>
        <button className="btn-primary" onClick={onBookClick}>
          Book a Service
        </button>
        <button
          className={`btn-secondary ${isDownloading ? "downloading" : ""}`}
          onClick={() => {
            if (isDownloading) return;
            setIsDownloading(true);
            setTimeout(() => {
              const link = document.createElement("a");
              link.href = "/Motovillage_Brochure.pdf";
              link.download = "Motovillage_Brochure.pdf";
              link.click();
              setIsDownloading(false);
            }, 2500);
          }}
        >
          {isDownloading ? (
            <>
              <span className="btn-secondary-spinner"></span>
              <span>Downloading...</span>
            </>
          ) : (
            "Explore Services"
          )}
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "15px", marginTop: "35px", paddingTop: "25px", borderTop: "1px solid rgba(255, 255, 255, 0.15)", textAlign: "center" }}>
        <div>
          <div style={{ fontSize: "1.4rem", fontWeight: 700, color: "var(--color-orange)" }}>22k+</div>
          <div style={{ fontSize: "0.65rem", color: "#FFFFFF", textTransform: "uppercase", letterSpacing: "1px" }}>Happy Clients</div>
        </div>
        <div>
          <div style={{ fontSize: "1.4rem", fontWeight: 700, color: "var(--color-white)" }}>7+ Yrs</div>
          <div style={{ fontSize: "0.65rem", color: "#FFFFFF", textTransform: "uppercase", letterSpacing: "1px" }}>Field Exp</div>
        </div>
        <div>
          <div style={{ fontSize: "1.4rem", fontWeight: 700, color: "var(--color-white)" }}>10+ Yrs</div>
          <div style={{ fontSize: "0.65rem", color: "#FFFFFF", textTransform: "uppercase", letterSpacing: "1px" }}>Knowledge</div>
        </div>
        <div>
          <div style={{ fontSize: "1.4rem", fontWeight: 700, color: "var(--color-white)" }}>30+</div>
          <div style={{ fontSize: "0.65rem", color: "#FFFFFF", textTransform: "uppercase", letterSpacing: "1px" }}>Services</div>
        </div>
      </div>
    </GlassCard>
  );
}
