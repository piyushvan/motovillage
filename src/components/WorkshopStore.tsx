"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { ToolCard } from "./ui/ToolCard";
import "../styles/workshop-store.css";

gsap.registerPlugin(ScrollTrigger);

// ─────────────────────────────────────────────────────────────
// WorkshopStore — self-contained scroll-animated section
// ─────────────────────────────────────────────────────────────

export interface WorkshopStoreProps {
  isMobile?: boolean;
}

const WorkshopStore: React.FC<WorkshopStoreProps> = ({ isMobile }) => {
  // ── Refs for direct DOM style mutations (no React re-render on scroll) ──
  const containerRef = useRef<HTMLDivElement>(null);
  const storeDetailsRef = useRef<HTMLDivElement>(null);
  const storeGridRef = useRef<HTMLDivElement>(null);
  const revealedImgRef = useRef<HTMLImageElement>(null);
  const revealerBarRef = useRef<HTMLDivElement>(null);

  // ── State ──
  const [activeCard, setActiveCard] = useState<string | null>(null);

  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: ".homepage-wrapper",
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        const progress = self.progress;
        let slideOffset = 100; // vh — starts offscreen bottom
        let opacity = 0;
        let revealPct = 0;

        // Adjusted scroll ranges for Motovillage timeline (interchanged, now at 0.61905 -> 0.72):
        //   0.61905 → 0.64286 : slide in (enter)
        //   0.64286 → 0.72 : visible + image reveal
        //   0.72 → 0.74381 : slide out (exit)
        if (isMobile) {
          if (progress > 0.61905) {
            if (progress <= 0.64286) {
              const t = (progress - 0.61905) / 0.02381;
              const easeT = t * t * (3 - 2 * t); // Smoothstep easing
              slideOffset = 100 - 100 * easeT;
              opacity = easeT;
              revealPct = 0;
            } else {
              const scrollT = Math.min(1, (progress - 0.64286) / (0.91 - 0.64286));
              slideOffset = -scrollT * 300;
              opacity = slideOffset < 0 ? 1 : Math.max(0, 1 - slideOffset / 100);
              revealPct = Math.max(0, Math.min(100, scrollT * 600)); // Reveal faster on scroll
            }
          }
        } else {
          if (progress > 0.61905) {
            if (progress <= 0.64286) {
              const t = (progress - 0.61905) / 0.02381;
              const easeT = t * t * (3 - 2 * t); // Smoothstep easing
              slideOffset = 100 - 100 * easeT;
              opacity = easeT;
            } else if (progress <= 0.72) {
              slideOffset = 0;
              opacity = 1;
              revealPct = Math.max(0, Math.min(100, ((progress - 0.64286) / 0.07714) * 100));
            } else if (progress <= 0.74381) {
              const t = (progress - 0.72) / 0.02381;
              const easeT = t * t * (3 - 2 * t); // Smoothstep easing
              slideOffset = -100 * easeT;
              opacity = 1 - easeT;
              revealPct = 100;
            } else {
              slideOffset = -100;
              opacity = 0;
              revealPct = 100;
            }
          }
        }

        const storeDetailsSlide = (slideOffset / 100) * 30;

        if (containerRef.current) {
          containerRef.current.style.transform = `translateY(${slideOffset}vh)`;
          containerRef.current.style.opacity = `${opacity}`;
          containerRef.current.style.pointerEvents = opacity > 0.05 ? "auto" : "none";
          containerRef.current.style.visibility = opacity > 0.01 ? "visible" : "hidden";
        }

        if (storeDetailsRef.current) {
          storeDetailsRef.current.style.opacity = `${opacity}`;
          storeDetailsRef.current.style.transform = isMobile
            ? `translateY(${slideOffset * 0.3}px)`
            : `translateX(${-storeDetailsSlide}px)`;
        }

        if (storeGridRef.current) {
          storeGridRef.current.style.opacity = `${opacity}`;
          storeGridRef.current.style.transform = isMobile
            ? `translateY(${slideOffset * 0.3}px)`
            : `translateX(${storeDetailsSlide}px)`;
        }

        if (revealedImgRef.current) {
          revealedImgRef.current.style.clipPath = `polygon(0 0, ${revealPct}% 0, ${revealPct}% 100%, 0 100%)`;
        }

        if (revealerBarRef.current) {
          revealerBarRef.current.style.left = `${revealPct}%`;
        }
      }
    });

    return () => st.kill();
  }, [isMobile]);

  return (
    <div
      ref={containerRef}
      id="workshop-store"
      className="workshop-store-container"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "#08080a",
        transform: "translateY(100vh)",
        opacity: 0,
        pointerEvents: "none",
        zIndex: 5,
        visibility: "hidden",
        willChange: "transform, opacity",
      }}
    >
      {/* ── LEFT: Store Info & Tool Cards ── */}
      <div
        ref={storeDetailsRef}
        className="store-details-glass workshop-store-left"
        style={{
          padding: "24px 30px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          textAlign: "left",
          opacity: 0,
          transform: "translateX(-30px)",
          boxSizing: "border-box",
          borderRadius: "24px",
          border: "1px solid rgba(255, 255, 255, 0.05)",
          background: "rgba(8, 8, 10, 0.75)",
          backdropFilter: "blur(20px)",
          willChange: "transform, opacity",
        }}
      >
        {/* Header */}
        <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
          <span
            style={{
              fontSize: "0.75rem",
              color: "var(--brand-orange)",
              fontFamily: "var(--font-mono)",
              letterSpacing: "3px",
              fontWeight: 800,
            }}
          >
            EQUIPMENT & PARTS
          </span>
          <h2
            style={{
              fontSize: "2.4rem",
              fontWeight: 900,
              textTransform: "uppercase",
              color: "var(--text-primary)",
              margin: "5px 0 15px 0",
              lineHeight: 1.1,
              letterSpacing: "-0.5px",
            }}
          >
            Workshop <span style={{ color: "var(--brand-orange)" }}>Store</span>
          </h2>
          <p style={{ fontSize: "0.95rem", color: "rgba(255, 255, 255, 0.6)", lineHeight: "1.6", margin: 0 }}>
            Our state-of-the-art diagnostic and mechanical parts store. Motor Village houses
            premium performance components, specialized gearboxes, high-grade suspension
            elements, and precision tuning tools used by our certified master technicians.
          </p>
        </div>

        {/* Tool Cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", margin: "15px 0", flex: 1, justifyContent: "center" }}>
          {/* Card 1 — ECU Diagnostics */}
          <ToolCard
            active={activeCard === "ecu"}
            onToggle={() => setActiveCard(activeCard === "ecu" ? null : "ecu")}
            icon={
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
              </svg>
            }
            title="ECU Diagnostics & Tuning"
            subtitle="Live engine remapping & telemetry sensors."
            detail="Real-time engine mapping, sensor calibration, dyno telemetry diagnostics, and customized fuel/air curve adjustments for track and street setups."
          />

          {/* Card 2 — Performance Upgrades */}
          <ToolCard
            active={activeCard === "upgrades"}
            onToggle={() => setActiveCard(activeCard === "upgrades" ? null : "upgrades")}
            icon={
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            }
            title="Performance Upgrades"
            subtitle="Stage-grade suspension, exhausts, and gear setups."
            detail="Installation of stage-grade coilover suspension, lightweight carbon fiber body panels, custom high-flow exhaust systems, and high-performance racing gear ratios."
          />

          {/* Card 3 — Precision Tools */}
          <ToolCard
            active={activeCard === "tools"}
            onToggle={() => setActiveCard(activeCard === "tools" ? null : "tools")}
            icon={
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            }
            title="Precision Tools Store"
            subtitle="Calibrated wrench boards and hydraulic pump testers."
            detail="Calibrated digital torque wrenches, high-pressure hydraulic pump testers, specialized valve spring compressors, and advanced fluid flush systems."
          />
        </div>
      </div>

      {/* ── RIGHT: Before-After Image Revealer ── */}
      <div
        ref={storeGridRef}
        className="workshop-store-right"
        style={{
          position: "relative",
          borderRadius: "24px",
          overflow: "hidden",
          boxShadow: "0 20px 50px rgba(0, 0, 0, 0.5)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          opacity: 0,
          transform: "translateX(30px)",
          willChange: "transform, opacity",
        }}
      >
        {/* Base image */}
        <Image
          src="/workshopstore.png"
          alt="Workshop Store"
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          style={{
            objectFit: "cover",
            position: "absolute",
            top: 0,
            left: 0,
            zIndex: 1,
          }}
        />

        {/* Overlay image — revealed by clip-path */}
        <Image
          ref={revealedImgRef}
          src="/workshopstoreA.png"
          alt="Workshop Store Details"
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          style={{
            objectFit: "cover",
            position: "absolute",
            top: 0,
            left: 0,
            zIndex: 2,
            clipPath: "polygon(0 0, 0% 0, 0% 100%, 0 100%)",
            willChange: "clip-path",
          }}
        />

        {/* Orange revealer bar */}
        <div
          ref={revealerBarRef}
          style={{
            position: "absolute",
            top: 0,
            left: "0%",
            width: "2px",
            height: "100%",
            background: "var(--brand-orange)",
            boxShadow: "0 0 15px var(--brand-orange), 0 0 30px var(--brand-orange)",
            zIndex: 3,
            pointerEvents: "none",
            willChange: "left",
            display: "block",
          }}
        />
      </div>
    </div>
  );
};

export default WorkshopStore;
