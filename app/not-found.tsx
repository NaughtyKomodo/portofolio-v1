"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Ghost, Construction } from "lucide-react";
import { useEffect, useState } from "react";
import { notFoundContent } from "@/data/portfolio-data";

export default function NotFound() {
  const [mounted, setMounted] = useState(false);
  const [timestamp, setTimestamp] = useState("");

  useEffect(() => {
    setMounted(true);
    setTimestamp(new Date().toISOString());
  }, []);

  return (
    <div className="min-h-screen bg-[#f4f4f0] flex flex-col items-center justify-center p-6 text-center overflow-hidden relative">
      {/* Cinematic Background Circles */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute w-[800px] h-[800px] border border-black/[0.02] rounded-full pointer-events-none"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-xl"
      >
        <div className="flex justify-center mb-8">
          <motion.div
            animate={{
              y: [0, -20, 0],
              rotate: [0, 10, -10, 0]
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="text-black opacity-20"
          >
            <Ghost className="w-24 h-24" />
          </motion.div>
        </div>

        <h1 className="text-[clamp(4rem,15vw,12rem)] font-light tracking-tighter serif-font leading-none text-black mb-4">
          {notFoundContent.code}
        </h1>

        <div className="space-y-6 mb-12">
          <h2 className="text-2xl md:text-4xl font-medium tracking-tight text-gray-900 italic serif-font">
            {notFoundContent.title}
          </h2>
          <p className="text-gray-500 max-w-md mx-auto font-light leading-relaxed">
            {notFoundContent.description}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link
            href="/"
            className="group relative inline-flex items-center gap-3 bg-black text-white px-10 py-5 rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:bg-gray-800 transition-all active:scale-95 shadow-2xl shadow-black/20"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-2 transition-transform" />
            {notFoundContent.buttonText}
          </Link>

          <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-gray-400 font-bold italic">
            <Construction className="w-3 h-3" />
            {notFoundContent.underConstruction}
          </div>
        </div>
      </motion.div>

      {/* Floating System Log - Hydration Safe */}
      {mounted && (
        <div className="absolute bottom-10 left-10 hidden lg:block opacity-30 font-mono text-[9px] text-gray-400 text-left space-y-1">
          <p className="text-black font-bold uppercase tracking-wider mb-2">{notFoundContent.diagnostics.label}</p>
          <p>ERROR_TYPE: {notFoundContent.diagnostics.errorType}</p>
          <p>REASON: {notFoundContent.diagnostics.reason}</p>
          <p>TIMESTAMP: {timestamp}</p>
          <p>COORDINATES: {notFoundContent.diagnostics.coordinates}</p>
        </div>
      )}

      {/* Funny Bottom Quote */}
      <div className="absolute bottom-8 w-full text-center text-[11px] text-black font-light italic">
        {notFoundContent.quote}
      </div>
    </div>
  );
}
