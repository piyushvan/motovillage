import React from "react";
import "../../styles/workshop-store.css";

interface ToolCardProps {
  active: boolean;
  onToggle: () => void;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  detail: string;
}

export function ToolCard({ active, onToggle, icon, title, subtitle, detail }: ToolCardProps) {
  return (
    <div
      className={`store-tool-card ${active ? "active" : ""}`}
      onClick={onToggle}
    >
      <div className="store-tool-card-header">
        <div className="store-tool-card-icon-container">
          {icon}
        </div>
        <div className="store-tool-card-info">
          <h4 className="store-tool-card-title">
            {title}
          </h4>
          <p className="store-tool-card-subtitle">
            {subtitle}
          </p>
        </div>
        <div className={`store-tool-card-arrow ${active ? "active" : ""}`}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </div>

      <div
        className="store-tool-card-detail-wrapper"
        style={{
          maxHeight: active ? "120px" : "0px",
          opacity: active ? 1 : 0,
        }}
      >
        <div className="store-tool-card-detail-inner">
          {detail}
        </div>
      </div>
    </div>
  );
}
