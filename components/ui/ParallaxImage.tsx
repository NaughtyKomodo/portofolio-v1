"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, ReactNode } from "react";

export function ParallaxImage({ children, offset = 50 }: { children: ReactNode; offset?: number }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className="overflow-hidden relative w-full h-full">
      <motion.div style={{ y }} className="w-full h-[120%] -top-[10%] relative">
        {children}
      </motion.div>
    </div>
  );
}
