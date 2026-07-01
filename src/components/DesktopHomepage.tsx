"use client";

import React, { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
import dynamic from "next/dynamic";
import { siteContent } from "../data/content";
import Navbar from "./Navbar";
import { GlassCard } from "./ui/GlassCard";
import { HeroPanel } from "./sections/HeroPanel";
import { AboutPanel } from "./sections/AboutPanel";
import { StoryPanel } from "./sections/StoryPanel";
import { VisionPanel } from "./sections/VisionPanel";
import { ServicesOverlay } from "./sections/ServicesOverlay";
import { calcFade, calcSmoothFade, calcSlide } from "../utils/mathUtils";

const WorkshopStore = dynamic(() => import("./WorkshopStore"), { ssr: false });
const GallerySection = dynamic(() => import("./GallerySection"), { ssr: false });
const ContactSection = dynamic(() => import("./ContactSection"), { ssr: false });
const WorkshopCardModal = dynamic(() => import("./modals/WorkshopCardModal").then((mod) => mod.WorkshopCardModal), { ssr: false });
const BookServiceModal = dynamic(() => import("./modals/BookServiceModal").then((mod) => mod.BookServiceModal), { ssr: false });

interface PathData {
  d: string;
  fill: string;
  transform: string;
}

interface HomepageProps {
  logoPaths: PathData[];
  isVisible: boolean;
  preloadedImages: React.MutableRefObject<{ [key: number]: ImageBitmap | HTMLImageElement }>;
  isLoaderComplete?: boolean;
  loadProgressRef?: React.MutableRefObject<number>;
  isMobile?: boolean;
}

interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  detailedDesc: string;
  process?: string[];
  benefits: string[];
  idealCustomers: string;
  icon: string;
}




export default function DesktopHomepage({ logoPaths, isVisible, preloadedImages, isLoaderComplete = true, loadProgressRef, isMobile = false }: HomepageProps) {
  const preloadedRef = preloadedImages;
  const lenisRef = useRef<Lenis | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const currentFrameIndexRef = useRef<number>(1);
  const drawFrameRef = useRef<((idx: number) => void) | null>(null);

  // DOM Refs for direct style mutations to bypass React rendering bottleneck on scroll
  const heroRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const visionRef = useRef<HTMLDivElement>(null);
  const workshopRef1 = useRef<HTMLDivElement>(null);
  const workshopRef2 = useRef<HTMLDivElement>(null);
  const workshopRef3 = useRef<HTMLDivElement>(null);
  const workshopRef4 = useRef<HTMLDivElement>(null);
  const canvasWrapperRef = useRef<HTMLDivElement>(null);
  const desktopOverlayRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const servicesDetailsRef = useRef<HTMLDivElement>(null);
  const servicesGridRef = useRef<HTMLDivElement>(null);


  const navRef = useRef<HTMLElement>(null);
  const isScrolledRef = useRef(false);
  const isNavVisibleRef = useRef(true);
  const activeSectionRef = useRef("home");

  const lastDprRef = useRef(0);
  const lastCanvasWRef = useRef(0);
  const lastCanvasHRef = useRef(0);
  const isLoadingCompleteRef = useRef(false);

  const drawCacheRef = useRef<{
    drawWidth: number;
    drawHeight: number;
    offsetX: number;
    offsetY: number;
    lastW: number;
    lastH: number;
  } | null>(null);

  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [expandedCard, setExpandedCard] = useState<number | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const lastScrollY = useRef(0);
  const forceUpdateRef = useRef(false);
  const lastSuccessfulImageRef = useRef<ImageBitmap | HTMLImageElement | null>(null);
  const maxScrollRef = useRef(0);
  const isMobileViewRef = useRef(isMobile);
  const navLinksRef = useRef<NodeListOf<Element> | null>(null);

  // Mark that a style force-update is needed on next animation frame after any React render
  useEffect(() => {
    forceUpdateRef.current = true;
  });

  // Lock scrolling when workshop card modal or booking modal is open
  useEffect(() => {
    if (!lenisRef.current) return;
    if (expandedCard !== null || isBookingModalOpen) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [expandedCard, isBookingModalOpen]);

  // Trigger entry animation from the right side after loader is complete using GSAP directly
  useEffect(() => {
    if (isLoaderComplete && heroRef.current) {
      gsap.set(heroRef.current, { opacity: 0, visibility: "visible", pointerEvents: "none" });

      const tl = gsap.timeline();

      tl.to(heroRef.current, {
        opacity: 1,
        duration: 2.5,
        delay: 0.4,
        ease: "power2.out",
        onStart: () => {
          if (heroRef.current) heroRef.current.style.pointerEvents = "auto";
        }
      });
    }
  }, [isLoaderComplete]);

  useEffect(() => {
    if (!isVisible) return;
    isLoadingCompleteRef.current = isLoaderComplete;

    // 1. Initialize Canvas (Done dynamically in functions to prevent stale React closures)
    const initialCanvas = canvasRef.current;
    if (initialCanvas) {
      const initialCtx = initialCanvas.getContext("2d");
      if (initialCtx) {
        initialCtx.imageSmoothingEnabled = true;
        initialCtx.imageSmoothingQuality = "high";
      }
    }

    const resizeCanvas = (force = false) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const w = window.innerWidth;
      const h = window.innerHeight;
      const rawDpr = window.devicePixelRatio || 1;
      const dpr = Math.min(rawDpr, 2); // Cap at 2x — visually identical, 44% less GPU work on 3x phones

      // Cache document scroll limits and mobile view modes to prevent layout thrashing inside ticker loop
      maxScrollRef.current = document.documentElement.scrollHeight - h;
      isMobileViewRef.current = w <= 1024;
      navLinksRef.current = document.querySelectorAll(".nav-link-item, .mobile-nav-link");

      // Skip if nothing changed (mobile address bar toggle, etc.)
      if (!force && w === lastCanvasWRef.current && h === lastCanvasHRef.current && dpr === lastDprRef.current) return;

      lastCanvasWRef.current = w;
      lastCanvasHRef.current = h;
      lastDprRef.current = dpr;

      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.scale(dpr, dpr);

      // Set image smoothing *after* setting canvas size, as resizing the canvas resets the context state
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      if (drawFrameRef.current) {
        drawFrameRef.current(currentFrameIndexRef.current);
      }
    };

    const getFrameForProgress = (prog: number): number => {
      // Scale progress to the pinned part [0, 0.61905]
      const normalizedProgress = Math.min(1, prog / 0.61905);
      return Math.max(1, Math.min(1466, Math.floor(normalizedProgress * 1465) + 1));
    };

    const drawFrame = (index: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // Reset transform to identity and scale by dpr to prevent quadrant/scaling issues on rerenders
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      const dpr = lastDprRef.current || 1;
      ctx.scale(dpr, dpr);

      const getClosestLoadedImage = (idx: number) => {
        if (preloadedRef.current[idx] && preloadedRef.current[idx].width > 0) return preloadedRef.current[idx];

        // Scale search radius with load progress: 
        // 10% loaded = radius 8, 50% loaded = radius 32, 100% loaded = radius 64
        const loadProgress = loadProgressRef?.current ?? 1;
        const MAX_RADIUS = Math.max(8, Math.round(64 * loadProgress));

        const minIdx = 1;
        const maxIdx = 1466;

        for (let r = 1; r <= MAX_RADIUS; r++) {
          const left = idx - r;
          const right = idx + r;
          if (left >= minIdx && preloadedRef.current[left] && preloadedRef.current[left].width > 0) return preloadedRef.current[left];
          if (right <= maxIdx && preloadedRef.current[right] && preloadedRef.current[right].width > 0) return preloadedRef.current[right];
        }
        return null;
      };

      const img = getClosestLoadedImage(index);
      if (img && img.width > 0) {
        // Store as last successful image for fallback
        lastSuccessfulImageRef.current = img;
        const canvasWidth = canvas.width / (lastDprRef.current || 1);
        const canvasHeight = canvas.height / (lastDprRef.current || 1);

        // Recompute only if canvas size changed
        const cache = drawCacheRef.current;
        if (!cache || cache.lastW !== canvasWidth || cache.lastH !== canvasHeight) {
          const imgRatio = img.width / img.height;
          const canvasRatio = canvasWidth / canvasHeight;
          let drawWidth = canvasWidth, drawHeight = canvasHeight, offsetX = 0, offsetY = 0;
          if (imgRatio > canvasRatio) {
            drawWidth = canvasHeight * imgRatio;
            offsetX = (canvasWidth - drawWidth) / 2;
          } else {
            drawHeight = canvasWidth / imgRatio;
            offsetY = (canvasHeight - drawHeight) / 2;
          }
          drawCacheRef.current = { drawWidth, drawHeight, offsetX, offsetY, lastW: canvasWidth, lastH: canvasHeight };
        }

        const { drawWidth, drawHeight, offsetX, offsetY } = drawCacheRef.current!;
        ctx.clearRect(0, 0, canvasWidth, canvasHeight);
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      } else if (lastSuccessfulImageRef.current) {
        // LAYER 2: "Last Drawn Image" fallback — NEVER show a black screen
        const fallback = lastSuccessfulImageRef.current;
        if (drawCacheRef.current) {
          const { drawWidth, drawHeight, offsetX, offsetY } = drawCacheRef.current;
          const canvasWidth = canvas.width / (lastDprRef.current || 1);
          const canvasHeight = canvas.height / (lastDprRef.current || 1);
          ctx.clearRect(0, 0, canvasWidth, canvasHeight);
          ctx.drawImage(fallback, offsetX, offsetY, drawWidth, drawHeight);
        }
      }
    };

    drawFrameRef.current = drawFrame;
    drawFrame(currentFrameIndexRef.current);

    // Scroll interpolation variables stored in local closure
    let targetFrame = currentFrameIndexRef.current;
    let currentFrame = currentFrameIndexRef.current;
    let targetProgress = 0;
    let currentProgress = 0;
    let lastDrawnFrame = 0;

    const pruneCache = (currentIdx: number) => {
      // Only prune on mobile to save memory — keep max ~120 decoded frames
      if (!isMobile) return;
      const keys = Object.keys(preloadedRef.current).map(Number);
      if (keys.length > 130) {
        // Sort by distance from current position, delete furthest first
        const sorted = keys
          .map(k => ({ k, dist: Math.abs(k - currentIdx) }))
          .sort((a, b) => b.dist - a.dist);
        for (let i = 0; i < sorted.length - 120; i++) {
          const { k } = sorted[i];
          // Don't prune skeleton keyframes (every 60th) — they're our safety net
          if (k % 60 === 1 || k === 1466) continue;
          // Protect frames within the 200 forward and 50 reverse prefetch window
          if (k >= currentIdx - 50 && k <= currentIdx + 200) continue;
          const img = preloadedRef.current[k];
          if (img) {
            if ('close' in img && typeof img.close === 'function') {
              img.close(); // Free GPU memory immediately
            } else if ('src' in img) {
              img.src = ""; // Fallback for standard Image
            }
          }
          delete preloadedRef.current[k];
        }
      }
    };

    const handleScrollUpdate = (scrollY: number) => {
      const scrolled = scrollY > 50;
      if (scrolled !== isScrolledRef.current) {
        isScrolledRef.current = scrolled;
        navRef.current?.classList.toggle("scrolled", scrolled);
      }

      if (scrollY <= 100) {
        if (!isNavVisibleRef.current) {
          isNavVisibleRef.current = true;
          navRef.current?.classList.remove("nav-hidden");
        }
        lastScrollY.current = scrollY;
      } else {
        const diff = scrollY - lastScrollY.current;
        if (Math.abs(diff) > 5) {
          const shouldBeVisible = diff < 0;
          if (shouldBeVisible !== isNavVisibleRef.current) {
            isNavVisibleRef.current = shouldBeVisible;
            navRef.current?.classList.toggle("nav-hidden", !shouldBeVisible);
          }
          lastScrollY.current = scrollY;
        }
      }

      let maxScroll = maxScrollRef.current;
      if (maxScroll <= 0) {
        maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        maxScrollRef.current = maxScroll;
      }
      if (maxScroll <= 0) return;
      const progress = Math.max(0, Math.min(1, scrollY / maxScroll));
      targetProgress = progress;
      targetFrame = getFrameForProgress(progress);

      // Mobile Sliding Window Prefetching
      if (isMobile) {
        pruneCache(targetFrame);
        const dir = targetFrame > currentFrame ? 1 : -1;
        // Prefetch 200 frames ahead in the scroll direction
        for (let i = 1; i <= 200; i++) {
          const f = targetFrame + i * dir;
          if (f >= 1 && f <= 1466 && !preloadedRef.current[f]) {
            const paddedNum = f <= 576 ? String(f).padStart(6, "0") : String(f);
            const url = `/motovillagedesktop/motocar_${paddedNum}.webp`;
            const img = new Image();
            preloadedRef.current[f] = img; // Temporary placeholder to prevent duplicate fetching
            img.onload = async () => {
              try {
                const bitmap = await createImageBitmap(img);
                if (preloadedRef.current[f] === img) { // Ensure it wasn't pruned while loading
                  preloadedRef.current[f] = bitmap;
                  if (Math.abs(currentFrameIndexRef.current - f) < 5) forceUpdateRef.current = true;
                } else {
                  bitmap.close(); // Clean up if it was pruned
                }
              } catch {
                delete preloadedRef.current[f];
              }
            };
            img.onerror = () => { delete preloadedRef.current[f]; };
            img.src = url;
          }
        }
        // Prefetch 50 frames behind in the reverse direction
        for (let i = 1; i <= 50; i++) {
          const f = targetFrame - i * dir;
          if (f >= 1 && f <= 1466 && !preloadedRef.current[f]) {
            const paddedNum = f <= 576 ? String(f).padStart(6, "0") : String(f);
            const url = `/motovillagedesktop/motocar_${paddedNum}.webp`;
            const img = new Image();
            preloadedRef.current[f] = img; // Temporary placeholder to prevent duplicate fetching
            img.onload = async () => {
              try {
                const bitmap = await createImageBitmap(img);
                if (preloadedRef.current[f] === img) { // Ensure it wasn't pruned while loading
                  preloadedRef.current[f] = bitmap;
                  if (Math.abs(currentFrameIndexRef.current - f) < 5) forceUpdateRef.current = true;
                } else {
                  bitmap.close(); // Clean up if it was pruned
                }
              } catch {
                delete preloadedRef.current[f];
              }
            };
            img.onerror = () => { delete preloadedRef.current[f]; };
            img.src = url;
          }
        }
      }
    };

    // 2. Initialize Lenis
    const lenis = new Lenis({
      lerp: isMobile ? 0.05 : 0.07,
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: isMobile ? 0.4 : 1.2, // Slow down mobile touch scroll 3x
      autoRaf: false,
      syncTouch: false,
    });
    lenisRef.current = lenis;

    // Listen to Lenis scroll updates
    lenis.on("scroll", (e) => {
      handleScrollUpdate(e.scroll);
      ScrollTrigger.update(); // Force GSAP to sync with Lenis
    });

    // 3. Setup GSAP Ticker connection (exactly like classic SmoothScroll.tsx)
    // Run the scroll interpolation loop directly inside the ticker to ensure perfectly synced refresh-rate updates
    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);

      // Do not run canvas rendering until loader is complete — 
      // let all CPU go to image decoding during the loading phase
      if (!isLoadingCompleteRef.current) return;

      // Perform lerp animations for canvas frame and panels
      const frameDiff = targetFrame - currentFrame;
      const progDiff = targetProgress - currentProgress;
      const shouldUpdate = Math.abs(frameDiff) > 0.01 || Math.abs(progDiff) > 0.0001 || forceUpdateRef.current;
      if (shouldUpdate) {
        if (forceUpdateRef.current) {
          forceUpdateRef.current = false;
          lastDrawnFrame = -1; // Force canvas redraw to restore image after React render
        }
        currentFrame += frameDiff * 0.10; // Increased to 12% for responsive, smooth transitions
        currentProgress += progDiff * 0.10;

        const frameIdx = Math.max(1, Math.min(1466, Math.round(currentFrame)));
        const progress = currentProgress;

        if (frameIdx !== lastDrawnFrame) {
          drawFrame(frameIdx);
          lastDrawnFrame = frameIdx;
          currentFrameIndexRef.current = frameIdx; // Keep ref updated for resize handler
        }

        // Removed temporary frame counter logic

        const heroOp = calcFade(frameIdx, 0, 0, 40, 80);
        const aboutOp = calcFade(frameIdx, 110, 190, 230, 270);
        const storyOp = calcFade(frameIdx, 300, 380, 390, 430);
        const storyOffset = calcSlide(frameIdx, 390, 430, 0, -100);
        const visOp = calcFade(frameIdx, 430, 490, 556, 576);
        const visOffset = calcSlide(frameIdx, 430, 490, 100, 0);

        let exitOp = 1;
        if (progress > 0.61905) {
          exitOp = 1 - Math.min(1, (progress - 0.61905) / 0.02381);
        }

        const workshopOp1 = calcSmoothFade(frameIdx, 578, 628, 750, 800) * exitOp;
        const workshopOp2 = calcSmoothFade(frameIdx, 750, 800, 972, 1022) * exitOp;
        const workshopOp3 = calcSmoothFade(frameIdx, 972, 1022, 1194, 1244) * exitOp;
        const workshopOp4 = calcSmoothFade(frameIdx, 1194, 1244, 9999, 9999) * exitOp;

        let canvasOp = 1;
        if (frameIdx > 556 && frameIdx <= 576) canvasOp = 1 - 0.8 * ((frameIdx - 556) / 20);
        else if (frameIdx > 576 && frameIdx <= 596) canvasOp = 0.2 + 0.8 * ((frameIdx - 576) / 20);

        // Services slide-up section (interchanged, now at 0.72 -> 0.82)
        let servSlideOffset = 100;
        let servOp = 0;
        const isMobileView = isMobileViewRef.current;

        if (isMobileView) {
          if (progress > 0.61905) {
            if (progress <= 0.64286) {
              servSlideOffset = 100;
              servOp = 0;
            } else {
              const scrollT = Math.min(1, (progress - 0.64286) / (0.91 - 0.64286));
              servSlideOffset = 100 - scrollT * 300;
              servOp = servSlideOffset < 0 ? 1 : Math.max(0, 1 - servSlideOffset / 100);
            }
          }
        } else {
          if (progress > 0.72 && progress <= 0.74381) {
            const t = (progress - 0.72) / 0.02381;
            const easeT = t * t * (3 - 2 * t); // Smoothstep easing
            servSlideOffset = 100 - (100 * easeT);
            servOp = easeT;
          } else if (progress > 0.74381 && progress <= 0.79619) {
            servSlideOffset = 0;
            servOp = 1;
          } else if (progress > 0.79619 && progress <= 0.82) {
            const t = (progress - 0.79619) / 0.02381;
            const easeT = t * t * (3 - 2 * t); // Smoothstep easing
            servSlideOffset = -100 * easeT;
            servOp = 1 - easeT;
          } else if (progress > 0.82) {
            servSlideOffset = -100;
            servOp = 0;
          }
        }

        // Canvas / Desktop Content Overlay translate
        let canvasSlideOffset = 0;
        if (progress > 0.61905 && progress <= 0.64286) {
          const t = (progress - 0.61905) / 0.02381;
          const easeT = t * t * (3 - 2 * t); // Smoothstep easing
          canvasSlideOffset = -100 * easeT;
        } else if (progress > 0.64286) {
          canvasSlideOffset = -100;
        }

        // Direct DOM mutations to completely bypass React rendering cycle during scroll
        if (heroRef.current) {
          heroRef.current.style.opacity = `${heroOp}`;
          heroRef.current.style.visibility = heroOp > 0.01 ? "visible" : "hidden";
          heroRef.current.style.pointerEvents = heroOp > 0.01 ? "auto" : "none";
        }
        if (aboutRef.current) {
          aboutRef.current.style.opacity = `${aboutOp}`;
          aboutRef.current.style.visibility = aboutOp > 0.01 ? "visible" : "hidden";
          aboutRef.current.style.pointerEvents = aboutOp > 0.01 ? "auto" : "none";
        }
        if (storyRef.current) {
          storyRef.current.style.opacity = `${storyOp}`;
          storyRef.current.style.transform = `translateX(${storyOffset}px)`;
          storyRef.current.style.visibility = storyOp > 0.01 ? "visible" : "hidden";
          storyRef.current.style.pointerEvents = storyOp > 0.01 ? "auto" : "none";
        }
        if (visionRef.current) {
          visionRef.current.style.opacity = `${visOp}`;
          visionRef.current.style.transform = `translateX(${visOffset}px)`;
          visionRef.current.style.visibility = visOp > 0.01 ? "visible" : "hidden";
          visionRef.current.style.pointerEvents = visOp > 0.01 ? "auto" : "none";
        }
        if (workshopRef1.current) {
          workshopRef1.current.style.opacity = `${workshopOp1}`;
          workshopRef1.current.style.transform = `translateX(0px)`;
          workshopRef1.current.style.visibility = workshopOp1 > 0.01 ? "visible" : "hidden";
          workshopRef1.current.style.pointerEvents = workshopOp1 > 0.01 ? "auto" : "none";
        }
        if (workshopRef2.current) {
          workshopRef2.current.style.opacity = `${workshopOp2}`;
          workshopRef2.current.style.transform = `translateX(0px)`;
          workshopRef2.current.style.visibility = workshopOp2 > 0.01 ? "visible" : "hidden";
          workshopRef2.current.style.pointerEvents = workshopOp2 > 0.01 ? "auto" : "none";
        }
        if (workshopRef3.current) {
          workshopRef3.current.style.opacity = `${workshopOp3}`;
          workshopRef3.current.style.transform = `translateX(0px)`;
          workshopRef3.current.style.visibility = workshopOp3 > 0.01 ? "visible" : "hidden";
          workshopRef3.current.style.pointerEvents = workshopOp3 > 0.01 ? "auto" : "none";
        }
        if (workshopRef4.current) {
          workshopRef4.current.style.opacity = `${workshopOp4}`;
          workshopRef4.current.style.transform = `translateX(0px)`;
          workshopRef4.current.style.visibility = workshopOp4 > 0.01 ? "visible" : "hidden";
          workshopRef4.current.style.pointerEvents = workshopOp4 > 0.01 ? "auto" : "none";
        }
        if (canvasWrapperRef.current) {
          canvasWrapperRef.current.style.opacity = `${canvasOp}`;
          canvasWrapperRef.current.style.transform = `translateY(${canvasSlideOffset}vh)`;
          canvasWrapperRef.current.style.visibility = (canvasOp > 0.01 && canvasSlideOffset > -99.9) ? "visible" : "hidden";
        }
        if (desktopOverlayRef.current) {
          desktopOverlayRef.current.style.transform = `translateY(${canvasSlideOffset}vh)`;
          desktopOverlayRef.current.style.visibility = canvasSlideOffset <= -99.9 ? "hidden" : "visible";
        }
        if (servicesRef.current) {
          servicesRef.current.style.transform = `translateY(${servSlideOffset}vh)`;
          servicesRef.current.style.opacity = `${servOp}`;
          servicesRef.current.style.pointerEvents = servOp > 0.05 ? "auto" : "none";
          servicesRef.current.style.visibility = servOp > 0.01 ? "visible" : "hidden";
        }
        const slideX = isMobileView ? 0 : (servSlideOffset / 100) * 30;
        if (servicesDetailsRef.current) {
          servicesDetailsRef.current.style.opacity = `${servOp}`;
          servicesDetailsRef.current.style.transform = isMobileView ? "translateY(0)" : `translateX(${-slideX}px)`;
        }
        if (servicesGridRef.current) {
          servicesGridRef.current.style.opacity = `${servOp}`;
          servicesGridRef.current.style.transform = isMobileView ? "translateY(0)" : `translateX(${slideX}px)`;
        }



        let active = "home";
        if (progress >= 0.91) active = "contact";
        else if (progress >= 0.82) active = "gallery";
        else if (progress >= 0.72) active = "services";
        else if (progress >= 0.61905) active = "workshop";
        else if (progress >= 0.248) active = "workshop";
        else if (frameIdx >= 110) active = "about";
        else active = "home";

        if (active !== activeSectionRef.current) {
          activeSectionRef.current = active;
          // Update nav link active classes directly
          navLinksRef.current?.forEach((el) => {
            const href = el.getAttribute("href")?.replace("#", "") ?? "";
            el.classList.toggle("active", href === active);
          });
        }
      }
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(500, 33);

    // Initial sizing and scroll setup
    let resizeTimer: ReturnType<typeof setTimeout>;
    const debouncedResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resizeCanvas, 150);
    };
    window.addEventListener("resize", debouncedResize, { passive: true });
    resizeCanvas(true); // Force canvas setup on mount/re-initialization

    // Instant sync on refresh to prevent frame jump / fast-forward flicker
    const initScrollY = window.scrollY;
    const maxScrollInit = document.documentElement.scrollHeight - window.innerHeight;
    const initProgress = maxScrollInit > 0 ? Math.max(0, Math.min(1, initScrollY / maxScrollInit)) : 0;
    const initFrame = getFrameForProgress(initProgress);

    targetFrame = initFrame;
    currentFrame = initFrame;
    targetProgress = initProgress;
    currentProgress = initProgress;
    lastDrawnFrame = initFrame;
    currentFrameIndexRef.current = initFrame;

    drawFrame(initFrame);
    if (isLoaderComplete) {
      // Wait 100ms for MainLayoutWrapper to remove the 100vh lock on the body
      setTimeout(() => {
        maxScrollRef.current = document.documentElement.scrollHeight - window.innerHeight;
        ScrollTrigger.refresh();
      }, 100);

      // Redraw correct frame now that loader is done and canvas is fully visible
      const currentScrollY = window.scrollY;
      const maxS = document.documentElement.scrollHeight - window.innerHeight;
      const p = maxS > 0 ? Math.max(0, Math.min(1, currentScrollY / maxS)) : 0;
      const fIdx = getFrameForProgress(p);
      drawFrame(fIdx);
    }
    handleScrollUpdate(initScrollY);

    // Fade in the whole homepage wrapper
    gsap.to(".homepage-wrapper", { opacity: 1, duration: 0.8, ease: "power1.out" });

    return () => {
      lenis.destroy();
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", debouncedResize);
      gsap.ticker.remove(updateTicker);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isVisible, preloadedImages, isLoaderComplete]);



  if (!isVisible) return null;

  return (
    <div
      className="homepage-wrapper"
      style={{
        width: "100%",
        minHeight: "100vh",
        height: "1310vh", // outer scrollable track (matches sticky container height)
        overflow: "unset",
        background: "#000000",
        position: "relative",
        opacity: 0,
      }}
    >
      <Navbar logoPaths={logoPaths} lenisRef={lenisRef} navRef={navRef} onBookClick={() => setIsBookingModalOpen(true)} />

      {/* Sticky Pin Container for Pinned Animations */}
      <div style={{ position: "relative", height: "1310vh", width: "100%" }}>
        <div style={{ position: "sticky", top: 0, height: "100vh", width: "100%", overflow: "hidden" }}>
          <div
            ref={canvasWrapperRef}
            aria-hidden="true"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              overflow: "hidden",
              zIndex: 1,
              background: "#000000",
              transform: "translateY(0vh) translateZ(0)",
              willChange: "transform",
            }}
          >
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              style={{
                width: "100%",
                height: "100%",
                display: "block",
                objectFit: "cover",
                willChange: "contents",
                transform: "translateZ(0)",
                backfaceVisibility: "hidden",
              }}
            />
          </div>

          <div
            ref={desktopOverlayRef}
            className="desktop-content-overlay"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              zIndex: 2,
              pointerEvents: "none",
              display: "flex",
              alignItems: "center",
              transform: "translateY(0vh) translateZ(0)",
              willChange: "transform",
              justifyContent: "flex-start",
              paddingLeft: "8%",
              paddingRight: "8%",
            }}
          >
                        <HeroPanel panelRef={heroRef} onBookClick={() => setIsBookingModalOpen(true)} />

            <AboutPanel panelRef={aboutRef} />

            <StoryPanel panelRef={storyRef} />

            <VisionPanel panelRef={visionRef} />

            {([
              { ref: workshopRef1, id: 1, content: siteContent.workshop.card1 },
              { ref: workshopRef2, id: 2, content: siteContent.workshop.card2 },
              { ref: workshopRef3, id: 3, content: siteContent.workshop.card3 },
              { ref: workshopRef4, id: 4, content: siteContent.workshop.card4 },
            ]).map(({ ref, id, content }) => (
              <GlassCard
                key={id}
                cardRef={ref}
                className="homepage-section-workshop panel-right panel-shadow"
                tagline={content.tagline}
                headingNormal={content.normal ?? ""}
                headingHighlight={content.highlight}
                headingEnd=""
              >
                <p style={{ color: "var(--color-orange)", fontSize: "1.05rem", fontWeight: 700, lineHeight: 1.5, margin: 0 }}>
                  {content.subDesc}
                </p>
                <hr style={{ border: "none", borderTop: "1px solid rgba(255, 255, 255, 0.15)", margin: "20px 0" }} />
                <p style={{ color: "#E0E0E0", fontSize: "0.92rem", lineHeight: 1.6, marginBottom: "25px", opacity: 0.95 }}>
                  {content.description}
                </p>

                <button
                  onClick={() => setExpandedCard(id)}
                  style={{
                    background: "transparent",
                    border: "1px solid var(--color-orange)",
                    color: "var(--color-white)",
                    padding: "12px 28px",
                    fontSize: "0.85rem",
                    fontWeight: 800,
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    borderRadius: "4px",
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "var(--color-orange)";
                    e.currentTarget.style.color = "black";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.color = "var(--color-white)";
                  }}
                >
                  <span>Read More</span>
                  <span>→</span>
                </button>
              </GlassCard>
            ))}
          </div>

            <ServicesOverlay
              panelRef={servicesRef}
              detailsRef={servicesDetailsRef}
              gridRef={servicesGridRef}
              selectedService={selectedService}
              setSelectedService={setSelectedService}
              onBookClick={() => setIsBookingModalOpen(true)}
            />

          <WorkshopStore isMobile={isMobile} />

          <GallerySection isMobile={isMobile} />

          <ContactSection logoPaths={logoPaths} isMobile={isMobile} onBookClick={() => setIsBookingModalOpen(true)} />
        </div>
      </div>

      {/* Workshop Card Popup Modal */}
      <WorkshopCardModal expandedCard={expandedCard} onClose={() => setExpandedCard(null)} />

      {/* Book Service Popup Modal */}
      <BookServiceModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}
