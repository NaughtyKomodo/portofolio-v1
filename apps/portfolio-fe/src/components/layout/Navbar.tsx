"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

/* ===================================================================
   ABID NAVBAR
   Client component — handles scroll-based colour switch and
   mobile hamburger menu with Escape key support.
   =================================================================== */

export default function AbidNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  /* ---- scroll detection: switch nav colour past the hero ---- */
  useEffect(() => {
    function onScroll() {
      const hero = document.querySelector("header.site-hero");
      const heroHeight = hero?.getBoundingClientRect().height ?? 320;
      setScrolled(window.scrollY > heroHeight - 80);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ---- close mobile menu on Escape ---- */
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && menuOpen) setMenuOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  /* ---- lock body scroll when mobile menu is open ---- */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <nav
      className={`main-nav fixed w-full z-50 px-4 py-1.5 md:py-2 md:px-12 flex justify-between items-center text-black ${scrolled ? "scrolled" : ""}`}
    >
      {/* Brand */}
      <Link href="/" className="font-extrabold text-base md:text-2xl tracking-tighter uppercase leading-none">
        ABID FAIZ SALADIN
      </Link>

      {/* Desktop links */}
      <div className="hidden md:flex gap-6 md:gap-12 font-extrabold text-[14px] uppercase tracking-[0.16em] items-center flex-nowrap whitespace-nowrap">
        <a
          href="#hero-lab-section"
          onClick={(e) => {
            e.preventDefault();
            const el = document.getElementById("hero-lab-section");
            if (el) {
              const y = el.getBoundingClientRect().top + window.scrollY - 120;
              window.scrollTo({ top: y, behavior: "smooth" });
            }
          }}
          className="text-[14px] font-extrabold uppercase tracking-[0.16em] hover:abid-yellow transition-all"
        >
          LAB
        </a>
        <a
          href="#projects"
          onClick={(e) => {
            e.preventDefault();
            const el = document.getElementById("projects");
            if (el) {
              const y = el.getBoundingClientRect().top + window.scrollY + 60;
              window.scrollTo({ top: y, behavior: "smooth" });
            }
          }}
          className="text-[14px] font-extrabold uppercase tracking-[0.16em] hover:abid-yellow transition-all"
        >
          PROJECTS
        </a>
        <button
          type="button"
          onClick={() => {
            const skillsEl = document.getElementById("skills");
            if (skillsEl) {
              const y = skillsEl.getBoundingClientRect().top + window.scrollY;
              window.scrollTo({ top: y, behavior: "smooth" });
              setTimeout(() => (window.location.href = "mailto:abid.faiz2003@gmail.com"), 600);
            } else {
              window.location.href = "mailto:abid.faiz2003@gmail.com";
            }
          }}
          className="text-[12.5px] font-extrabold uppercase tracking-[0.16em] hover:abid-yellow transition-all bg-transparent border-none p-0 cursor-pointer inline-block"
        >
          CONTACT
        </button>
        <a
          href="https://wa.me/6287786681179"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-white px-4 py-2 rounded-md font-semibold transition-colors bg-blue-600/35 hover:bg-blue-600/45 backdrop-blur-sm border border-white/20 shadow-sm"
        >
          Order
        </a>
      </div>

      {/* Mobile hamburger */}
      <button
        id="mobile-hamburger"
        aria-label="Open menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(true)}
        className="md:hidden flex items-center justify-center w-8 h-8 bg-white border-2 border-black rounded-sm"
      >
        <svg
          width="16"
          height="12"
          viewBox="0 0 20 14"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ color: "currentColor" }}
        >
          <path d="M0 1.5H20" stroke="currentColor" strokeWidth="2.5" />
          <path d="M0 7H20" stroke="currentColor" strokeWidth="2.5" />
          <path d="M0 12.5H20" stroke="currentColor" strokeWidth="2.5" />
        </svg>
      </button>

      {/* Mobile menu overlay */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-[60] ${menuOpen ? "" : "hidden"} bg-white p-6 md:hidden`}
        role="dialog"
        aria-modal="true"
      >
        <div className="flex justify-between items-center mb-6">
          <div className="font-extrabold text-xl uppercase">
            ABID FAIZ SALADIN
          </div>
          <button
            id="mobile-close"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
            className="w-10 h-10 bg-black text-white flex items-center justify-center"
          >
            ✕
          </button>
        </div>
        <nav className="flex flex-col gap-4 mt-8">
          <a
            href="#hero-lab-section"
            onClick={(e) => {
              e.preventDefault();
              setMenuOpen(false);
              const el = document.getElementById("hero-lab-section");
              if (el) {
                const y = el.getBoundingClientRect().top + window.scrollY - 120;
                window.scrollTo({ top: y, behavior: "smooth" });
              }
            }}
            className="text-[14px] font-extrabold uppercase tracking-[0.16em] py-2 w-full text-left"
          >
            LAB
          </a>
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              setMenuOpen(false);
              const el = document.getElementById("projects");
              if (el) {
                const y = el.getBoundingClientRect().top + window.scrollY + 60;
                window.scrollTo({ top: y, behavior: "smooth" });
              }
            }}
            className="text-[14px] font-extrabold uppercase tracking-[0.16em] py-2 w-full text-left"
          >
            PROJECTS
          </a>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              const skillsEl = document.getElementById("skills");
              if (skillsEl) {
                const y = skillsEl.getBoundingClientRect().top + window.scrollY;
                window.scrollTo({ top: y, behavior: "smooth" });
                setTimeout(() => (window.location.href = "mailto:abid.faiz2003@gmail.com"), 600);
              } else {
                window.location.href = "mailto:abid.faiz2003@gmail.com";
              }
            }}
            className="text-[12.5px] font-extrabold uppercase tracking-[0.16em] py-2 bg-transparent border-none p-0 cursor-pointer w-full text-left"
          >
            CONTACT
          </button>
          <a
            href="https://wa.me/6287786681179"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[14px] font-extrabold uppercase tracking-[0.16em] py-2 w-full text-left text-white px-3 rounded-md bg-blue-600/35 backdrop-blur-sm border border-white/20"
          >
            Order
          </a>
        </nav>
      </div>
    </nav>
  );
}
