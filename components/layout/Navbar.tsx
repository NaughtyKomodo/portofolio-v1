"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import { navLinks, siteConfig } from "@/data/portfolio-data";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useLenis } from "@/components/ui/SmoothScroll";
import { usePathname } from "next/navigation";

const TYPE_SPEED = 90;
const ERASE_SPEED = 50;
const DELAY = 1600;

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { scrollYProgress } = useScroll();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const lenis = useLenis();

  // Typing Effect State
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [displayedRole, setDisplayedRole] = useState("");

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
      lenis?.stop();
    } else {
      document.body.style.overflow = "";
      lenis?.start();
    }
    return () => {
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [isMobileMenuOpen, lenis]);

  // Typing Effect Logic
  useEffect(() => {
    const currentRole = siteConfig.labels.navbarRoles[roleIndex];
    let timer: NodeJS.Timeout;

    if (!isDeleting) {
      if (charIndex < currentRole.length) {
        timer = setTimeout(() => {
          setDisplayedRole(currentRole.substring(0, charIndex + 1));
          setCharIndex(charIndex + 1);
        }, TYPE_SPEED);
      } else {
        timer = setTimeout(() => setIsDeleting(true), DELAY);
      }
    } else {
      if (charIndex > 0) {
        timer = setTimeout(() => {
          setDisplayedRole(currentRole.substring(0, charIndex - 1));
          setCharIndex(charIndex - 1);
        }, ERASE_SPEED);
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % siteConfig.labels.navbarRoles.length);
      }
    }

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex]);

  // Realtime WIB Clock Edition Metadata (No hours/minutes)
  const [editionInfo, setEditionInfo] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const days = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"];
      const months = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"];

      const dayName = days[now.getDay()];
      const dateNum = now.getDate();
      const monthName = months[now.getMonth()];
      const year = now.getFullYear();

      setEditionInfo(`${dayName}, ${monthName} ${dateNum}, ${year}`);
    };

    updateTime();
    // Update once a day or keep interval
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 w-full z-[100] bg-[#F9F9F7] border-b border-[#111111]">
        {/* Top Editorial Masthead bar (Desktop only) with perfect grid centering (All pages) */}
        <div className="hidden md:grid grid-cols-3 border-b border-[#111111] px-6 py-2 items-center text-[10px] font-mono uppercase tracking-widest text-[#111111] w-full">
          <div className="text-left">VOL. I | NO. 1</div>
          <div className="text-center font-bold">{editionInfo || "LOADING DATE..."}</div>
          <div className="text-right font-serif italic">"All the Code That's Fit to Ship"</div>
        </div>


        <div className="max-w-[1440px] mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/" className="text-xl md:text-2xl font-serif font-black tracking-tighter group text-[#111111]">
            <span className="group-hover:text-[#CC0000] transition-colors">{siteConfig.metadata.author}</span>
            {isHome && (
              <span className="font-mono text-xs uppercase tracking-widest font-normal ml-3 border-l border-[#111111] pl-3 text-neutral-600">
                {displayedRole}
                <span className="inline-block ml-0.5 animate-blink opacity-100 text-[#CC0000]">▌</span>
              </span>
            )}
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex space-x-8 text-xs font-mono tracking-widest uppercase font-bold">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="hover:text-[#CC0000] underline-offset-4 hover:underline decoration-[#CC0000] decoration-2 transition-all"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <Link
              href={siteConfig.links.whatsapp}
              className="text-xs font-mono font-bold tracking-widest uppercase border border-[#111111] px-5 py-2.5 bg-[#111111] text-[#F9F9F7] hover:bg-transparent hover:text-[#111111] transition-all duration-200"
              style={{ borderRadius: 0 }}
            >
              {siteConfig.labels.contact}
            </Link>
          </div>

          {/* Hamburger Button */}
          <button
            className="md:hidden p-2 text-[#111111] border border-[#111111] h-10 w-10 flex items-center justify-center hover:bg-[#111111] hover:text-[#F9F9F7] transition-all"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Menu"
          >
            <Menu className="w-6 h-6 stroke-1.5" />
          </button>
        </div>

        {/* Reading Progress Bar */}
        <motion.div
          className="h-[2px] bg-[#CC0000] origin-left"
          style={{ scaleX: scrollYProgress }}
        />
      </nav>

      {/* Full-screen Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-[#F9F9F7] text-[#111111] overflow-y-auto"
          >
            <div className="flex flex-col h-full">
              {/* Header inside menu */}
              <div className="flex justify-between items-center px-6 py-6 border-b border-[#111111]">
                <span className="font-serif text-2xl font-black tracking-tight">{siteConfig.metadata.author}.</span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 border border-[#111111] h-10 w-10 flex items-center justify-center hover:bg-[#CC0000] hover:text-white transition-all"
                  aria-label="Close"
                >
                  <X className="w-6 h-6 stroke-1.5" />
                </button>
              </div>

              {/* Links */}
              <div className="flex-grow flex flex-col justify-center px-8 space-y-6">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.1 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-4xl font-serif font-bold hover:text-[#CC0000] transition-colors block border-b border-[#111111] pb-2"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}

                {/* Mobile Contact Button */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="pt-6"
                >
                  <Link
                    href={siteConfig.links.whatsapp}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full text-center inline-block text-xs font-mono font-bold tracking-[0.2em] uppercase border border-[#111111] bg-[#111111] text-[#F9F9F7] py-4 hover:bg-transparent hover:text-[#111111] transition-all"
                  >
                    {siteConfig.labels.contactMe}
                  </Link>
                </motion.div>
              </div>

              {/* Footer inside menu */}
              <div className="px-8 py-10 text-xs font-mono tracking-[0.2em] text-neutral-500 border-t border-[#111111]">
                {siteConfig.labels.footerCopyright}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

