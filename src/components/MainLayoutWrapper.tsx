"use client";

import React, { useState, useEffect, useRef } from "react";
import PremiumLoader from "./PremiumLoader";
import DesktopHomepage from "./DesktopHomepage";
import useIsMobile from "../hooks/useIsMobile";
import { generateInterleavedIndices } from "../utils/mathUtils";

interface PathData {
  d: string;
  fill: string;
  transform: string;
}

interface MainLayoutWrapperProps {
  logoPaths: PathData[];
}





export default function MainLayoutWrapper({ logoPaths }: MainLayoutWrapperProps) {
  const isMobile = useIsMobile(1024);
  const [isLoaderComplete, setIsLoaderComplete] = useState(false);

  const preloadedImagesRef = useRef<{ [key: number]: ImageBitmap | HTMLImageElement }>({});
  const loadProgressRef = useRef(0);
  const preloadProgressRef = useRef(0);

  useEffect(() => {
    if (isMobile === null) return;

    let isActive = true;

    document.body.style.overflow = "hidden";
    document.body.style.height = "100vh";
    document.body.style.touchAction = "none";

    // Mobile detection — use same threshold as useIsMobile hook
    let indices = generateInterleavedIndices(isMobile ?? false);
    const limit = isMobile ? 4 : 12; // Mobile: 4 concurrent, Desktop: 12 concurrent workers
    let indexCursor = 0;
    let loadedCount = 0;
    let speedDecisionMade = false;

    const loadNext = async () => {
      if (!isActive) return;
      if (indexCursor >= indices.length) return;

      const frameIdx = indices[indexCursor++];
      const paddedNum = frameIdx <= 576 ? String(frameIdx).padStart(6, "0") : String(frameIdx);
      const paddedUrl = `/motovillagedesktop/motocar_${paddedNum}.webp`;

      try {
        const img = new Image();
        img.decoding = "async";
        await new Promise<void>((resolve, reject) => {
          const timer = setTimeout(() => { img.src = ""; reject(new Error("Timeout")); }, 5000);
          img.onload = () => { clearTimeout(timer); resolve(); };
          img.onerror = () => { clearTimeout(timer); reject(new Error("Failed")); };
          img.src = paddedUrl;
        });

        if (!isActive) return;

        const bitmap = await createImageBitmap(img);
        preloadedImagesRef.current[frameIdx] = bitmap;
        loadedCount++;
        loadProgressRef.current = loadedCount / indices.length;

        // Dynamic Network Speed-Based Loading Decision (at 30 frames)
        if (loadedCount === 30 && !speedDecisionMade) {
          speedDecisionMade = true;
          // Safely access navigator.connection (Chromium only, fallback to 10 for Safari/Firefox)
          const connection = (navigator as Navigator & { connection?: { downlink?: number } }).connection;
          const downlink = connection?.downlink ?? 10;

          if (downlink < 1.1) {
            // Slow connection (downlink < 1.1 Mbps): keep only every 6th frame
            const remaining = indices.slice(indexCursor).filter(idx => idx % 6 === 1);
            indices = indices.slice(0, indexCursor).concat(remaining);
          } else if (downlink < 3.3) {
            // Medium connection (downlink 1.1 - 3.3 Mbps): keep only every 3rd frame
            const remaining = indices.slice(indexCursor).filter(idx => idx % 3 === 1);
            indices = indices.slice(0, indexCursor).concat(remaining);
          }
        }

        if (loadedCount % 10 === 0 || loadedCount === indices.length) {
          const rawProgress = Math.round((loadedCount / indices.length) * 105);
          preloadProgressRef.current = Math.min(100, rawProgress);
        }

        loadNext();
      } catch {
        if (!isActive) return;
        loadedCount++;
        loadNext();
      }
    };

    for (let i = 0; i < limit; i++) {
      loadNext();
    }

    return () => {
      isActive = false;
      document.body.style.overflow = "unset";
      document.body.style.height = "auto";
      document.body.style.touchAction = "auto";
    };
  }, [isMobile]);

  useEffect(() => {
    if (isLoaderComplete) {
      document.body.style.overflow = "unset";
      document.body.style.height = "auto";
      document.body.style.touchAction = "auto";
    }
  }, [isLoaderComplete]);

  // ── DESKTOP & MOBILE SHARED LOGIC ──
  return (
    <main
      style={{
        position: "relative",
        width: "100%",
        minHeight: "100vh",
        background: "#000000",
      }}
    >
      <DesktopHomepage
        logoPaths={logoPaths}
        isVisible={true}
        preloadedImages={preloadedImagesRef}
        isLoaderComplete={isLoaderComplete}
        loadProgressRef={loadProgressRef}
        isMobile={isMobile ?? false}
      />

      {!isLoaderComplete && (
        <PremiumLoader
          paths={logoPaths}
          onComplete={() => setIsLoaderComplete(true)}
          preloadProgressRef={preloadProgressRef}
        />
      )}
    </main>
  );
}
