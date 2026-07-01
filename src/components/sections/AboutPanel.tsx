"use client";

import React from "react";
import { GlassCard } from "../ui/GlassCard";
import { siteContent } from "../../data/content";

interface AboutPanelProps {
  panelRef: React.RefObject<HTMLDivElement | null>;
}

export function AboutPanel({ panelRef }: AboutPanelProps) {
  return (
    <GlassCard
      cardRef={panelRef}
      className="homepage-section-about panel-right"
      tagline={siteContent.about.tagline}
      headingNormal={siteContent.about.headingNormal}
      headingHighlight={siteContent.about.headingHighlight}
      headingEnd={siteContent.about.headingEnd}
    >
      <p style={{ color: "#FFFFFF", fontSize: "0.95rem", lineHeight: 1.6, marginBottom: "25px" }}>
        {siteContent.about.description}
      </p>
      <div style={{ color: "#FFFFFF", fontSize: "0.9rem", fontStyle: "italic", marginBottom: "30px", borderRight: "3px solid var(--color-orange)", paddingRight: "15px", lineHeight: 1.5 }}>
        {siteContent.about.quote}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "24px 20px", marginTop: "25px", paddingTop: "25px", borderTop: "1px solid rgba(255, 255, 255, 0.15)", textAlign: "right" }}>
        <div>
          <div style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--color-orange)", marginBottom: "6px", display: "flex", alignItems: "center", justifyContent: "flex-end", gap: "8px" }}>
            <span>TRUST</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-orange)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>
          </div>
          <div style={{ fontSize: "0.75rem", color: "#FFFFFF" }}>Relationships, not just repairs.</div>
        </div>
        <div>
          <div style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--color-white)", marginBottom: "6px", display: "flex", alignItems: "center", justifyContent: "flex-end", gap: "8px" }}>
            <span>QUALITY</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-white)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" /></svg>
          </div>
          <div style={{ fontSize: "0.75rem", color: "#FFFFFF" }}>Precision in every service.</div>
        </div>
      </div>
    </GlassCard>
  );
}
