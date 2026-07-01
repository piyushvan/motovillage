import React, { memo } from "react";

interface PathData {
  d: string;
  fill: string;
  transform: string;
}

interface BrandLogoProps {
  logoPaths: PathData[];
  height?: string;
  style?: React.CSSProperties;
}

export const BrandLogo = memo(({ logoPaths, height = "60px", style }: BrandLogoProps) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 2172 724"
    style={{ height, width: "auto", display: "block", ...style }}
  >
    {logoPaths.map((p: PathData, idx: number) => {
      if (p.transform.includes("translate(0,0)")) return null;
      return (
        <path
          key={`brand-logo-path-${idx}`}
          d={p.d}
          fill={p.fill}
          transform={p.transform}
        />
      );
    })}
  </svg>
));

BrandLogo.displayName = "BrandLogo";
