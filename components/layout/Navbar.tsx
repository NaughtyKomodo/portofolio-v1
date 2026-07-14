"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import { navLinks, siteConfig } from "@/data/portfolio-data";
import Link from "next/link";
import { Menu, X, Linkedin } from "lucide-react";
import { useLenis } from "@/components/ui/SmoothScroll";

const TYPE_SPEED = 90;
const ERASE_SPEED = 50;
const DELAY = 1600;

export function Navbar() {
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

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 w-full z-[100] bg-[#f4f4f0]/95 backdrop-blur-md border-b border-black/5">
        <div className="max-w-[1440px] mx-auto px-6 py-3 md:py-4 flex justify-between items-center">
          <Link href="/" className="text-lg md:text-xl serif-font font-medium tracking-tight group">
            <span className="group-hover:opacity-60 transition-opacity">{siteConfig.metadata.author} - </span>
            <span className="text-black">{displayedRole}</span>
            <span className="inline-block ml-0.5 animate-blink opacity-60">▌</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-12">
            <div className="flex space-x-10 text-[13px] font-medium tracking-wide uppercase text-gray-600">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="hover:text-black transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <Link
              href={siteConfig.links.whatsapp}
              className="text-[13px] font-bold tracking-widest uppercase border border-black px-6 py-2.5 hover:bg-black hover:text-white transition-all duration-300"
            >
              {siteConfig.labels.contact}
            </Link>
          </div>

          {/* Hamburger Button */}
          <button
            className="md:hidden p-2 text-black"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Reading Progress Bar */}
        <motion.div
          className="h-[1.5px] bg-black/80 origin-left"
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
            className="fixed inset-0 z-[200] bg-[#f4f4f0] text-black overflow-y-auto"
          >
            <div className="flex flex-col h-full">
              {/* Header inside menu */}
              <div className="flex justify-between items-center px-6 py-6 border-b border-black/5">
                <span className="serif-font text-xl font-medium tracking-tight">{siteConfig.metadata.author}.</span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2"
                >
                  <X className="w-8 h-8" />
                </button>
              </div>

              {/* Links */}
              <div className="flex-grow flex flex-col justify-center px-8 space-y-8">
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
                      className="text-5xl md:text-6xl font-light serif-font hover:opacity-50 transition-opacity block"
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
                    className="inline-block text-[13px] font-bold tracking-[0.2em] uppercase border border-black px-10 py-4 hover:bg-black hover:text-white transition-all"
                  >
                    {siteConfig.labels.contactMe}
                  </Link>
                </motion.div>
              </div>

              {/* Footer inside menu */}
              <div className="px-8 py-10 text-xs uppercase tracking-[0.2em] opacity-40 font-bold border-t border-black/5">
                {siteConfig.labels.footerCopyright}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
