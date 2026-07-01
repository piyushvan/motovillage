import React from "react";

interface ProcessStep {
  name: string;
  desc: string;
}

interface ServiceDetail {
  title: string;
  subtitle: string;
  process: ProcessStep[];
  benefits: string[];
}

interface WorkshopCardModalProps {
  expandedCard: number | null;
  onClose: () => void;
}

const WORKSHOP_SERVICES_DATA: ServiceDetail[] = [
  {
    title: "Mechanical & Electrical Work",
    subtitle: "Diagnostics & Repairs",
    process: [
      { name: "Multi-Point Vehicle Inspection", desc: "Check engine, suspension, brakes, and electrical connections." },
      { name: "Advanced Computerized Diagnostics", desc: "Scan for error codes in the ECM, sensors, and electrical systems." },
      { name: "System Diagnostics & Repair", desc: "Precision mechanical repairs and wiring restoration." },
      { name: "Genuine Parts Replacement", desc: "Install high-quality, authorized replacement parts." },
      { name: "System Calibration & Testing", desc: "Verify proper operation and reset warning lights." }
    ],
    benefits: [
      "Improved Engine & Vehicle Performance",
      "Enhanced Drive Safety & Reliability",
      "Accurate & Fast Diagnostics (Zero Guesswork)",
      "Safer and Fully Integrated Electrical Systems",
      "Lower Long-Term Maintenance Costs & Higher Resale Value"
    ]
  },
  {
    title: "Alignment Work",
    subtitle: "3D Wheel Alignment",
    process: [
      { name: "Steering & Suspension Inspection", desc: "Check for worn bushings, tie rods, or ball joints." },
      { name: "Tire Inspection & Pressure Check", desc: "Inspect tread depth, wear patterns, and adjust tire pressure." },
      { name: "3D Laser Alignment Measurement", desc: "Map wheel angles using high-precision laser sensors." },
      { name: "Angle Calibration", desc: "Adjust camber, caster, and toe settings to factory specifications." },
      { name: "Steering Wheel Centering & Test Drive", desc: "Verify perfect straight-line tracking and control." }
    ],
    benefits: [
      "Prevents Uneven & Premature Tire Wear",
      "Improves Fuel Efficiency & Reduces Rolling Resistance",
      "Corrects Steering Pull for Effortless Straight-Line Driving",
      "Enhances Overall Vehicle Handling and Safety",
      "Protects Steering & Suspension Components from Excessive Stress"
    ]
  },
  {
    title: "Paint Work",
    subtitle: "Denting & Painting",
    process: [
      { name: "Dent Repair & Panel Alignment", desc: "Restore original shape and align body panels." },
      { name: "Surface Preparation", desc: "Sanding, priming, and masking surrounding areas." },
      { name: "Computerized Paint Matching", desc: "Match original color codes and mix paint with high accuracy." },
      { name: "Multi-Layer Paint Application", desc: "Basecoat, color coat, and clear coat applied in a dust-free booth." },
      { name: "Curing & Surface Refinishing", desc: "Professional heating, sanding, and high-gloss polishing." }
    ],
    benefits: [
      "Flawless, Factory-Matched Color & Finish",
      "Complete Restoration of Accident Damage",
      "High-Gloss, Long-Lasting Surface Shine",
      "Complete Protection Against Rust & Weathering",
      "Preserves the Vehicle's Market & Resale Value"
    ]
  },
  {
    title: "PPF & Ceramic Coating",
    subtitle: "Paint Protection Studio",
    process: [
      { name: "Deep Decontamination Wash", desc: "Complete foam wash, clay bar treatment, and surface refinement." },
      { name: "Paint Correction (Polishing)", desc: "Remove minor scratches, swirl marks, and paint oxidation." },
      { name: "Surface Prep & Alcohol Wipe", desc: "Clean all oils and residue to ensure optimal bonding." },
      { name: "Ceramic Coating / PPF Application", desc: "Apply premium coating layers or precisely install PPF sheets." },
      { name: "Curing & Quality Check", desc: "Heat-cure the surfaces and perform a meticulous light inspection." }
    ],
    benefits: [
      "Maximum Protection Against Stone Chips, Scratches & UV Rays",
      "Self-Healing Surface (PPF automatically heals minor scratches under heat)",
      "Hydrophobic Water & Dirt Repellence (Saves time on washing)",
      "Superior Deep-Gloss Showroom Finish",
      "Long-Term Paint Protection & Increased Resale Value"
    ]
  }
];

export const WorkshopCardModal: React.FC<WorkshopCardModalProps> = ({ expandedCard, onClose }) => {
  if (expandedCard === null) return null;

  const service = WORKSHOP_SERVICES_DATA[expandedCard - 1];
  if (!service) return null;

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
    >
      <div
        className="modal-content-wrapper"
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
      >
        {/* Close Button */}
        <button
          className="modal-close-btn"
          aria-label="Close workshop details"
          onClick={onClose}
        >
          ✕
        </button>

        <div className="modal-top-tag">
          {service.title}
        </div>
        <h2 className="modal-subtitle-text">
          {service.subtitle}
        </h2>

        <div className="modal-grid-layout">
          {/* Process Steps */}
          <div>
            <h3 className="modal-section-title">
              Service Process
            </h3>
            <div className="modal-steps-container">
              {service.process.map((step, idx) => (
                <div key={idx} style={{ display: "flex", gap: "15px", alignItems: "flex-start" }}>
                  <div className="modal-step-number">
                    {String(idx + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <h4 className="modal-step-title">
                      {step.name}
                    </h4>
                    <p className="modal-step-desc">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Benefits */}
          <div>
            <h3 className="modal-section-title">
              Key Benefits
            </h3>
            <div className="modal-benefits-container">
              {service.benefits.map((benefit, idx) => (
                <div key={idx} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                  <span style={{ color: "var(--color-orange)", fontSize: "1.2rem", lineHeight: 1 }}>✓</span>
                  <p className="modal-benefit-text">
                    {benefit}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
