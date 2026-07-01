"use client";
import React, { useState, useEffect } from "react";
import Lenis from "lenis";
import { BrandLogo } from "./ui/BrandLogo";

interface PathData { d: string; fill: string; transform: string; }

interface NavbarProps {
  logoPaths: PathData[];
  lenisRef: React.MutableRefObject<Lenis | null>;
  onBookClick: () => void;
  navRef: React.RefObject<HTMLElement | null>;
}

export default function Navbar({ logoPaths, lenisRef, onBookClick, navRef }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
      if (lenis) lenis.stop();
    } else {
      document.body.style.overflow = "";
      if (lenis) lenis.start();
    }
    return () => {
      document.body.style.overflow = "";
      if (lenis) lenis.start();
    };
  }, [isMobileMenuOpen, lenisRef]);

  const handleNavLinkClick = (e: React.MouseEvent<HTMLElement>, target: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    if (!lenisRef.current) return;
    
    const scrollMap: Record<string, number> = { home: 0, about: 0.08, workshop: 0.248, services: 0.72, gallery: 0.82, contact: 0.91 };
    const progress = scrollMap[target] ?? 0;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    lenisRef.current.scrollTo(maxScroll * progress, { duration: 1.6, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
  };

  const handleBook = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    onBookClick();
  };

  return (
    <>
      <header ref={navRef as React.RefObject<HTMLElement>} className="desktop-navbar-fixed">
        <div className="navbar-logo">
          <a href="#home" aria-label="Motovillage Home" onClick={(e) => handleNavLinkClick(e, "home")} style={{ display: "block" }}>
            <BrandLogo logoPaths={logoPaths} height="60px" />
          </a>
        </div>
        <nav className="navbar-links-center">
          {["home", "about", "workshop", "services", "gallery", "contact"].map((id) => (
            <a key={id} href={`#${id}`} className={`nav-link-item ${id === 'home' ? 'active' : ''}`} onClick={(e) => handleNavLinkClick(e, id)}>{id}</a>
          ))}
        </nav>
        <div className="navbar-cta-right">
          <button className="nav-btn-cta" onClick={handleBook}>Book Service</button>
        </div>
        <button className={`mobile-hamburger-btn ${isMobileMenuOpen ? "open" : ""}`} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
      </header>

      <div className={`mobile-nav-overlay ${isMobileMenuOpen ? "open" : ""}`}>
        {["home", "about", "workshop", "services", "gallery", "contact"].map((id) => (
          <a key={`mob-${id}`} href={`#${id}`} className="mobile-nav-link" onClick={(e) => handleNavLinkClick(e, id)}>{id}</a>
        ))}
        <button className="mobile-nav-btn-cta" onClick={handleBook}>Book Service</button>
      </div>
    </>
  );
}
