"use client";

import React from "react";
import { ServiceIcon } from "../icons/ServiceIcon";
import { servicesData } from "../../data/content";

interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  detailedDesc: string;
  benefits: string[];
  process?: string[];
  idealCustomers: string;
  icon: string;
}

interface ServicesOverlayProps {
  panelRef: React.RefObject<HTMLDivElement | null>;
  detailsRef: React.RefObject<HTMLDivElement | null>;
  gridRef: React.RefObject<HTMLDivElement | null>;
  selectedService: ServiceItem | null;
  setSelectedService: (service: ServiceItem | null) => void;
  onBookClick: () => void;
}

export function ServicesOverlay({
  panelRef,
  detailsRef,
  gridRef,
  selectedService,
  setSelectedService,
  onBookClick,
}: ServicesOverlayProps) {
  return (
    <div
      ref={panelRef}
      id="services"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundImage: "url('/servicedesctopback.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        transform: "translateY(100vh)",
        opacity: 0,
        pointerEvents: "none",
        zIndex: 3,
        display: "flex",
        visibility: "hidden",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 8%",
        boxSizing: "border-box",
        willChange: "transform, opacity",
      }}
    >
      <div
        ref={detailsRef}
        className={`services-details-glass homepage-services-details ${selectedService ? "active" : ""}`}
        style={{
          width: "44%",
          height: "80vh",
          padding: "40px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          textAlign: "left",
          opacity: 0,
          transform: "translateX(-30px)",
          boxSizing: "border-box",
          overflow: "hidden",
          willChange: "transform, opacity",
        }}
      >
        {selectedService ? (
          <div style={{ display: "flex", flexDirection: "column", height: "100%", minHeight: 0 }}>
            {/* Header */}
            <div style={{ display: "flex", alignItems: "center", gap: "15px", marginBottom: "20px", flexShrink: 0, position: "relative" }}>
              <div style={{ background: "rgba(255, 90, 0, 0.1)", border: "1px solid var(--color-orange)", borderRadius: "12px", padding: "12px", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 15px rgba(255, 90, 0, 0.15)" }}>
                <ServiceIcon name={selectedService.icon} size={32} color="var(--color-orange)" />
              </div>
              <div style={{ flex: 1 }}>
                <h2 style={{ fontSize: "1.8rem", fontWeight: 900, textTransform: "uppercase", color: "var(--color-white)", margin: 0, letterSpacing: "0.5px" }}>
                  {selectedService.title}
                </h2>
                <span style={{ fontSize: "0.75rem", color: "var(--color-orange)", fontFamily: "var(--font-mono)", letterSpacing: "2px", fontWeight: 700 }}>MOTOVILLAGE PREMIER</span>
              </div>
              {/* Mobile Close Button */}
              <button
                className="mobile-close-btn"
                aria-label="Close service details"
                onClick={() => setSelectedService(null)}
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "none",
                  borderRadius: "50%",
                  width: "28px",
                  height: "28px",
                  display: "none",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#FFFFFF",
                  cursor: "pointer",
                  position: "absolute",
                  right: 0,
                  top: 0
                }}
              >
                ✕
              </button>
            </div>

            {/* Scrollable details body */}
            <div data-lenis-prevent style={{ flex: 1, overflowY: "auto", maxHeight: "calc(80vh - 250px)", paddingRight: "10px", marginBottom: "20px", paddingBottom: "25px" }} className="scroll-container-details">
              <p style={{ color: "#FFFFFF", fontSize: "0.92rem", lineHeight: 1.6, marginBottom: "20px", opacity: 0.9 }}>
                {selectedService.detailedDesc}
              </p>

              {selectedService.process && (
                <div style={{ marginBottom: "20px" }}>
                  <div style={{ fontSize: "0.8rem", fontWeight: 800, color: "var(--color-orange)", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "10px" }}>SERVICE PROCESS</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "8px" }}>
                    {selectedService.process.map((step: string, idx: number) => (
                      <div key={idx} style={{ display: "flex", gap: "10px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "8px", padding: "8px 12px", alignItems: "center" }}>
                        <span style={{ color: "var(--color-orange)", fontWeight: 900, fontSize: "0.85rem" }}>0{idx + 1}</span>
                        <span style={{ color: "#FFFFFF", fontSize: "0.8rem", opacity: 0.85 }}>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div style={{ marginBottom: "10px" }}>
                <div style={{ fontSize: "0.8rem", fontWeight: 800, color: "var(--color-orange)", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "10px" }}>BENEFITS</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {selectedService.benefits.map((b: string, idx: number) => (
                    <span key={idx} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "20px", padding: "5px 12px", fontSize: "0.7rem", color: "#FFFFFF", fontWeight: 600, letterSpacing: "0.5px" }}>
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div style={{ display: "flex", gap: "15px", marginTop: "auto", flexShrink: 0 }}>
              <button
                className="btn-primary"
                onClick={onBookClick}
                style={{ flex: 1, padding: "12px 20px", fontSize: "0.8rem", border: "none", cursor: "pointer", fontWeight: 700, borderRadius: "8px" }}
              >
                Book Service
              </button>
              <button
                onClick={() => setSelectedService(null)}
                style={{
                  background: "rgba(255, 255, 255, 0.08)",
                  border: "1px solid rgba(255, 255, 255, 0.15)",
                  borderRadius: "8px",
                  color: "#FFFFFF",
                  padding: "12px 20px",
                  fontSize: "0.8rem",
                  cursor: "pointer",
                  fontWeight: 700,
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.08)";
                }}
              >
                Back
              </button>
            </div>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
            <div style={{ color: "var(--color-orange)", fontFamily: "var(--font-mono)", fontSize: "0.91rem", fontWeight: 800, letterSpacing: "4px", textTransform: "uppercase", marginBottom: "15px" }}>
              SERVICES & DETAILING
            </div>
            <h1 style={{ fontSize: "2.4rem", fontWeight: 900, textTransform: "uppercase", color: "var(--color-white)", lineHeight: 1.15, marginBottom: "25px" }}>
              Gujarat&apos;s Premier <br /> Car Care Hub
            </h1>
            <p style={{ color: "#FFFFFF", fontSize: "0.92rem", lineHeight: 1.6, opacity: 0.7, marginBottom: "35px" }}>
              Select any service category from the interactive board on the right to view complete details, processes, engineering standards, and custom packages.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--color-orange)", fontSize: "0.85rem", fontWeight: 700 }}>
              <span>Click a service card to begin</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ animation: "bounceRight 1.5s infinite" }}>
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </div>
          </div>
        )}
      </div>

      {/* Right Side: Interactive Board (4x3 Grid) */}
      <div
        ref={gridRef}
        className="homepage-services-grid"
        style={{
          width: "48%",
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "18px",
          opacity: 0,
          transform: "translateX(30px)",
          willChange: "transform, opacity",
        }}
      >
        {servicesData.map((item) => {
          const isSelected = selectedService?.id === item.id;
          return (
            <div
              key={item.id}
              className={`service-grid-card ${isSelected ? "selected" : ""}`}
              onClick={() => setSelectedService(item)}
            >
              <div className="service-card-icon-container" style={{ transition: "transform 0.3s ease" }}>
                <ServiceIcon name={item.icon} size={28} color={isSelected ? "#FFFFFF" : "rgba(255,255,255,0.7)"} />
              </div>
              <div className="service-card-title">
                {item.title}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
