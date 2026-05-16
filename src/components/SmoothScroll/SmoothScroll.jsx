import React, { createContext, useContext, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLocation } from 'react-router-dom';

const SmoothScrollContext = createContext(null);

export const useSmoothScroll = () => useContext(SmoothScrollContext);

export const SmoothScrollProvider = ({ children }) => {
  const lenisRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    // Respect reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // Initialize Lenis
    const isMobile = window.innerWidth < 768;
    
    const lenis = new Lenis({
      duration: isMobile ? 0.8 : 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: isMobile ? 1 : 1.2,
      smoothTouch: false, // Usually better to disable for natural mobile feel unless requested
    });

    lenisRef.current = lenis;

    // Sync with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // Global click handler for anchor links
    const handleAnchorClick = (e) => {
      const target = e.target.closest('a');
      if (!target) return;

      const href = target.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const id = href.substring(1);
        const element = document.getElementById(id);
        if (element) {
          lenis.scrollTo(element, {
            offset: -90,
            duration: 1.0
          });
          // Update URL hash without jump
          window.history.pushState(null, null, href);
        }
      } else if (href && href.includes('/#')) {
        // If it's a link to homepage section from another page
        const [path, hash] = href.split('#');
        if (window.location.pathname === path || (path === '/' && window.location.pathname === '')) {
          e.preventDefault();
          const element = document.getElementById(hash);
          if (element) {
            lenis.scrollTo(element, {
              offset: -90,
              duration: 1.0
            });
            window.history.pushState(null, null, `#${hash}`);
          }
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      gsap.ticker.remove(lenis.raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Handle route changes and initial hash navigation
  useEffect(() => {
    if (lenisRef.current && window.location.hash) {
      const id = window.location.hash.substring(1);
      const element = document.getElementById(id);
      if (element) {
        // Small delay to ensure content is rendered
        setTimeout(() => {
          lenisRef.current.scrollTo(element, {
            offset: -90,
            duration: 1.0,
            immediate: false
          });
        }, 100);
      }
    } else if (lenisRef.current) {
      // Scroll to top on route change if no hash
      lenisRef.current.scrollTo(0, { immediate: true });
    }
  }, [location]);

  return (
    <SmoothScrollContext.Provider value={lenisRef.current}>
      {children}
    </SmoothScrollContext.Provider>
  );
};
