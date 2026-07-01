"use client";

import React from "react";
import { GlassCard } from "../ui/GlassCard";
import { siteContent } from "../../data/content";

interface StoryPanelProps {
  panelRef: React.RefObject<HTMLDivElement | null>;
}

export function StoryPanel({ panelRef }: StoryPanelProps) {
  return (
    <GlassCard
      cardRef={panelRef}
      className="homepage-section-story panel-left"
      tagline={siteContent.story.tagline}
      headingNormal={siteContent.story.headingNormal}
      headingHighlight={siteContent.story.headingHighlight}
      headingEnd={siteContent.story.headingEnd}
    >
      <p style={{ color: "#FFFFFF", fontSize: "0.92rem", lineHeight: 1.6, marginBottom: "20px" }}>
        {siteContent.story.description1}
      </p>
      <p style={{ color: "#FFFFFF", fontSize: "0.92rem", lineHeight: 1.6, marginBottom: "30px" }}>
        {siteContent.story.description2}
      </p>

      <div style={{ color: "var(--color-orange)", fontFamily: "var(--font-mono)", fontSize: "0.85rem", letterSpacing: "4px", textTransform: "uppercase", marginBottom: "20px" }}>
        LEADERSHIP TEAM
      </div>

      {/* Directors Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "15px", borderTop: "1px solid rgba(255, 255, 255, 0.15)", paddingTop: "20px" }}>
        <div>
          <div style={{ fontSize: "1.05rem", fontWeight: 800, color: "var(--color-orange)" }}>Mayur Shingala</div>
          <div style={{ fontSize: "0.75rem", color: "var(--color-white)", marginTop: "2px" }}>Managing Director</div>
          <div style={{ fontSize: "0.65rem", color: "#FFFFFF", opacity: 0.8 }}>B.E. Automobile</div>
        </div>
        <div>
          <div style={{ fontSize: "1.05rem", fontWeight: 800, color: "var(--color-orange)" }}>Hardik Bhalala</div>
          <div style={{ fontSize: "0.75rem", color: "var(--color-white)", marginTop: "2px" }}>Managing Director</div>
          <div style={{ fontSize: "0.65rem", color: "#FFFFFF", opacity: 0.8 }}>B.E. Automobile</div>
        </div>
        <div>
          <div style={{ fontSize: "1.05rem", fontWeight: 800, color: "var(--color-orange)" }}>Denish Thummar</div>
          <div style={{ fontSize: "0.75rem", color: "var(--color-white)", marginTop: "2px" }}>Managing Director</div>
          <div style={{ fontSize: "0.65rem", color: "#FFFFFF", opacity: 0.8 }}>B.E. Automobile</div>
        </div>
      </div>
    </GlassCard>
  );
}
