"use client";

import { ReactNode, useEffect, useRef, createContext, useContext, useState } from "react";
import Lenis from "lenis";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

const LenisContext = createContext<Lenis | null>(null);

export function useLenis() {
  const context = useContext(LenisContext);
  return context;
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis once
  useEffect(() => {
    const instance = new Lenis({
      duration: 1.1,
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 1.1,
      touchMultiplier: 1.5,
      infinite: false,
    });

    lenisRef.current = instance;
    setLenis(instance); // Using state triggers re-render for context consumers

    function raf(time: number) {
      instance.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Disable browser default scroll restoration
    if (typeof window !== "undefined") {
      window.history.scrollRestoration = "manual";
    }

    const onResize = () => {
      instance.resize();
    };
    window.addEventListener("resize", onResize);

    return () => {
      instance.destroy();
      lenisRef.current = null;
      setLenis(null);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // Handle scroll to top on pathname change separately
  useEffect(() => {
    if (lenisRef.current) {
      const instance = lenisRef.current;
      
      // If there is a hash (e.g., /#services), don't scroll to top
      if (window.location.hash) return;

      // Stop Lenis to prevent it from handling any scroll events during transition
      instance.stop();
      
      // Reset scroll positions
      window.scrollTo(0, 0);
      instance.scrollTo(0, { immediate: true });
      
      // Primary reset with slight delay to capture DOM updates
      const timer = setTimeout(() => {
        window.scrollTo(0, 0);
        instance.scrollTo(0, { immediate: true });
        instance.start();
        instance.resize();
      }, 100);

      return () => {
        clearTimeout(timer);
        instance.start();
      };
    }
  }, [pathname]);

  return (
    <LenisContext.Provider value={lenis}>
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative"
      >
        {children}
      </motion.main>
    </LenisContext.Provider>
  );
}
