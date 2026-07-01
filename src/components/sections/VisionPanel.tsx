"use client";

import React from "react";
import { GlassCard } from "../ui/GlassCard";
import { siteContent } from "../../data/content";

interface VisionPanelProps {
  panelRef: React.RefObject<HTMLDivElement | null>;
}

export function VisionPanel({ panelRef }: VisionPanelProps) {
  return (
    <GlassCard
      cardRef={panelRef}
      className="homepage-section-vision panel-right"
      tagline={siteContent.vision.tagline}
      headingNormal={siteContent.vision.headingNormal}
      headingHighlight={siteContent.vision.headingHighlight}
      headingEnd={siteContent.vision.headingEnd}
    >
      <div style={{ marginBottom: "30px" }}>
        <div style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--color-orange)", marginBottom: "8px", display: "flex", alignItems: "center", justifyContent: "flex-end", gap: "8px" }}>
          <span>OUR VISION</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-orange)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" /></svg>
        </div>
        <p style={{ color: "#FFFFFF", fontSize: "0.92rem", lineHeight: 1.6, fontStyle: "italic" }}>
          {siteContent.vision.visionStatement}
        </p>
      </div>

      <div style={{ borderTop: "1px solid rgba(255, 255, 255, 0.15)", paddingTop: "25px" }}>
        <div style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--color-orange)", marginBottom: "8px", display: "flex", alignItems: "center", justifyContent: "flex-end", gap: "8px" }}>
          <span>OUR MISSION</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-orange)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>
        </div>
        <p style={{ color: "#FFFFFF", fontSize: "0.92rem", lineHeight: 1.6, fontStyle: "italic" }}>
          {siteContent.vision.missionStatement}
        </p>
      </div>
    </GlassCard>
  );
}
