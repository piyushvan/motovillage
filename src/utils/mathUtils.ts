export const calcFade = (f: number, inS: number, inE: number, outS: number, outE: number): number => {
  if (f < inS || f > outE) return 0;
  if (f >= inE && f <= outS) return 1;
  if (f >= inS && f < inE) return (f - inS) / (inE - inS);
  return 1 - (f - outS) / (outE - outS);
};

export const calcSmoothFade = (f: number, inS: number, inE: number, outS: number, outE: number): number => {
  if (f < inS || f > outE) return 0;
  if (f >= inE && f <= outS) return 1;
  const t = f < inE ? (f - inS) / (inE - inS) : (f - outS) / (outE - outS);
  const ease = t * t * (3 - 2 * t);
  return f < inE ? ease : 1 - ease;
};

export const calcSlide = (f: number, s: number, e: number, vS: number, vE: number): number => {
  if (f <= s) return vS;
  if (f >= e) return vE;
  return vS + (vE - vS) * ((f - s) / (e - s));
};

export const generateInterleavedIndices = (mobileMode = false): number[] => {
  const indices: number[] = [];
  const visited = new Set<number>();

  const add = (idx: number) => {
    if (idx >= 1 && idx <= 1466 && !visited.has(idx)) {
      indices.push(idx);
      visited.add(idx);
    }
  };

  if (mobileMode) {
    // Mobile Mode: 25 evenly-spaced skeleton keyframes across the full range
    // This guarantees getClosestLoadedImage always finds a frame within radius 30
    for (let i = 1; i <= 1466; i += 15) add(i);
    add(1466); // Always include the last frame
  } else {
    // Desktop Mode: full 1466 frames, interleaved progressively
    // Pass 1: Sparse (every 32nd frame)
    for (let i = 1; i <= 1466; i += 32) add(i);

    // Pass 2: every 16th frame
    for (let i = 17; i <= 1466; i += 32) add(i);

    // Pass 3: every 8th frame
    for (let i = 9; i <= 1466; i += 16) add(i);

    // Pass 4: every 4th frame
    for (let i = 5; i <= 1466; i += 8) add(i);

    // Pass 5: every 2nd frame
    for (let i = 3; i <= 1466; i += 4) add(i);

    // Pass 6: all remaining
    for (let i = 2; i <= 1466; i += 2) add(i);
  }

  return indices;
};

export const parseColorToRgb = (colorStr: string): { r: number; g: number; b: number } => {
  if (!colorStr) return { r: 255, g: 255, b: 255 };
  const cleanColor = colorStr.trim();
  if (cleanColor.startsWith("#")) {
    let hex = cleanColor.substring(1);
    if (hex.length === 3) {
      hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
    }
    const num = parseInt(hex, 16);
    if (isNaN(num)) return { r: 255, g: 255, b: 255 };
    return {
      r: (num >> 16) & 255,
      g: (num >> 8) & 255,
      b: num & 255,
    };
  }
  if (cleanColor.startsWith("rgb")) {
    const match = cleanColor.match(/\d+/g);
    if (match && match.length >= 3) {
      return {
        r: parseInt(match[0], 10),
        g: parseInt(match[1], 10),
        b: parseInt(match[2], 10),
      };
    }
  }
  return { r: 255, g: 255, b: 255 };
};
