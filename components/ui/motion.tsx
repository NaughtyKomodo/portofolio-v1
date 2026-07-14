"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ReactNode, useRef } from "react";
import { cn } from "@/lib/utils";

interface MotionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  style?: React.CSSProperties;
}

export function FadeIn({ children, className, delay = 0, duration = 0.8, style }: MotionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration, delay, ease: "easeOut" }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

export function FadeInLeft({ children, className, delay = 0, duration = 0.8 }: MotionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerContainer({ children, className, delayChildren = 0, staggerChildren = 0.2 }: { children: ReactNode, className?: string, delayChildren?: number, staggerChildren?: number }) {
  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren,
        delayChildren
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ScrollReveal({ children, className, delay = 0, ...props }: MotionProps & { [key: string]: any }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay, duration: 0.8, ease: "easeOut" }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

// AFS Studio custom sticky scroll reveal implementation
export function StickyScrollReveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const springProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const opacity = useTransform(springProgress, [0.1, 0.5, 0.9], [0, 1, 0]);
  const y = useTransform(springProgress, [0.1, 0.5, 0.9], [100, 0, -100]);

  return (
    <motion.div ref={ref} style={{ opacity, y }} className={cn("relative", className)}>
      {children}
    </motion.div>
  );
}

// AFS Studio signature glass-reveal scrub interaction
export function GlasswingScrubReveal({
  children,
  className,
  bgClassName = "bg-[#f2efe9]"
}: {
  children: ReactNode;
  className?: string;
  bgClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "start 40%"]
  });

  const width = useTransform(scrollYProgress, [0, 1], ["92%", "100%"]);
  const margin = useTransform(scrollYProgress, [0, 1], ["59px", "0px"]);
  const borderRadius = useTransform(scrollYProgress, [0, 1], ["24px", "0px"]);
  const paddingY = useTransform(scrollYProgress, [0.05, 1], ["0rem", "4rem"]);

  return (
    <div ref={ref} className={cn("w-full flex justify-center relative", className)}>
      <motion.div 
        style={{ width, marginTop: margin, marginBottom: margin, borderRadius }}
        className={cn("overflow-hidden max-w-[1440px] mx-auto", bgClassName)}
      >
        <motion.div style={{ paddingTop: paddingY, paddingBottom: paddingY }} className="w-full h-full px-[clamp(2rem,5vw,4rem)]">
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}
