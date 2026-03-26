"use client";

import { useEffect } from "react";

export default function InteractiveLabClient() {
  useEffect(() => {
    const hero = document.getElementById("hero-lab-section");
    const character = document.getElementById("main-character") as HTMLImageElement | null;
    const statusText = document.getElementById("anim-status");
    const deskWrap = document.getElementById("desk-wrap");
    const deskImg = document.getElementById("desk-img") as HTMLImageElement | null;
    const heroBg = document.getElementById("hero-bg") as HTMLImageElement | null;
    if (!hero || !character) return;

    let lastX = 0;
    let stopTimeout: ReturnType<typeof setTimeout>;
    let rafId: number | null = null;
    let lastRatio = 0.5;
    let configLeftPercent = 50;
    let cancelled = false;

    // Helper untuk membuat URL Next.js Optimizer yang identik dengan Server Preload
    const getOptUrl = (src: string) => `/_next/image?url=${encodeURIComponent(src)}&w=1080&q=75`;

    function updateCharSrc(rawSrc: string) {
      if (!character || character.getAttribute("data-current-src") === rawSrc) return;
      character.setAttribute("data-current-src", rawSrc);
      character.removeAttribute("srcset");
      character.removeAttribute("sizes");
      // Request format ini sekarang sama persis dengan yang di-preload oleh server
      character.src = getOptUrl(rawSrc);
    }

    function preloadAssets(
      paths: Record<string, unknown>,
    ): Promise<void> {
      const flat: string[] = [];
      (function collect(obj: Record<string, unknown>) {
        for (const k in obj) {
          if (typeof obj[k] === "string") flat.push(obj[k] as string);
          else if (typeof obj[k] === "object" && obj[k] !== null)
            collect(obj[k] as Record<string, unknown>);
        }
      })(paths);

      const promises = flat.map(
        (src) =>
          new Promise<void>((resolve) => {
            const img = new Image();
            img.onload = () => resolve();
            img.onerror = () => resolve();
            // FIX: Preload ke URL yang sudah di-optimize
            img.src = getOptUrl(src);
          }),
      );
      return Promise.all(promises).then(() => { });
    }

    function setCharacterDisplaySize() {
      if (!hero || !character) return;
      const rect = hero.getBoundingClientRect();
      const isMobile = window.innerWidth <= 900;
      const ratio = isMobile ? 0.45 : 0.6;
      const desiredHeight = Math.max(120, Math.round(rect.height * ratio));
      character.style.height = desiredHeight + "px";
      character.style.width = "auto";
      character.style.bottom = "12%";
      character.style.left = configLeftPercent + "%";
      character.style.transform = "translateX(-50%)";
    }

    function setDeskDisplay() {
      if (!hero || !deskWrap || !deskImg) return;
      const rect = hero.getBoundingClientRect();
      if (heroBg) {
        const bgRect = heroBg.getBoundingClientRect();
        const px = Math.max(bgRect.width, rect.width);
        deskImg.style.width = px + "px";
        deskWrap.style.width = px + "px";
        deskWrap.style.left = "50%";
      } else {
        deskImg.style.width = "109.4%";
        deskWrap.style.width =
          Math.max(rect.width * (109.4 / 100), rect.width) + "px";
        deskWrap.style.left = "50%";
      }
      deskImg.style.transform = `translateY(35%)`;
      deskWrap.style.bottom = (-40) + "px";
      deskWrap.style.maxWidth = "none";
    }

    function handleMove(e: { clientX: number; clientY: number }) {
      if (window.innerWidth <= 900) return;

      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (!hero || !character) return;
        const rect = hero.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        if (y < 0 || y > rect.height) return;

        character.style.left = `${x}px`;

        const moveRight = character.getAttribute("data-move-right");
        const moveLeft = character.getAttribute("data-move-left");
        const idleCoding = character.getAttribute("data-idle-coding");
        const idleAndroid = character.getAttribute("data-idle-android");
        const idleServer = character.getAttribute("data-idle-server");
        const idleVr = character.getAttribute("data-idle-vr");

        if (x > lastX + 5) {
          if (moveRight) updateCharSrc(moveRight);
          if (statusText) statusText.innerText = "Scanning Assets ->";
        } else if (x < lastX - 5) {
          if (moveLeft) updateCharSrc(moveLeft);
          if (statusText) statusText.innerText = "<- Locating Node";
        }
        lastX = x;

        clearTimeout(stopTimeout);
        stopTimeout = setTimeout(() => {
          if (!character) return;
          const ratio = x / rect.width;
          if (ratio < 0.25 && idleVr) updateCharSrc(idleVr);
          else if (ratio < 0.5 && idleAndroid) updateCharSrc(idleAndroid);
          else if (ratio < 0.75 && idleCoding) updateCharSrc(idleCoding);
          else if (idleServer) updateCharSrc(idleServer);
          if (statusText) statusText.innerText = "System: Active Mode";
        }, 100);
      });
    }

    function onResize() {
      setCharacterDisplaySize();
      setDeskDisplay();
    }
    window.addEventListener("resize", onResize);

    const onMouseMove = (e: MouseEvent) => handleMove(e);
    hero.addEventListener("mousemove", onMouseMove);

    const isMobileView = window.innerWidth <= 900;
    let touchFns: any = null;
    if (!isMobileView) {
      const start = () => { };
      const move = (ev: Event) => {
        const te = ev as TouchEvent;
        if (!te.touches?.[0]) return;
        handleMove({ clientX: te.touches[0].clientX, clientY: te.touches[0].clientY });
      };
      const end = () => {
        if (!hero || !character) return;
        const rect = hero.getBoundingClientRect();
        const x = parseFloat(character.style.left) || rect.width * (configLeftPercent / 100);
        const ratio = x / rect.width;
        const idleCoding = character.getAttribute("data-idle-coding");
        const idleAndroid = character.getAttribute("data-idle-android");
        const idleServer = character.getAttribute("data-idle-server");
        const idleVr = character.getAttribute("data-idle-vr");
        if (ratio < 0.25 && idleVr) updateCharSrc(idleVr);
        else if (ratio < 0.5 && idleAndroid) updateCharSrc(idleAndroid);
        else if (ratio < 0.75 && idleCoding) updateCharSrc(idleCoding);
        else if (idleServer) updateCharSrc(idleServer);
        if (statusText) statusText.innerText = "System: Active Mode";
      };
      hero.addEventListener("touchstart", start, { passive: true });
      hero.addEventListener("touchmove", move, { passive: true });
      hero.addEventListener("touchend", end, { passive: true });
      touchFns = { start, move, end };
    }

    const projectsLeft = document.querySelector(".projects-left");
    let projectsScrollRaf: number | null = null;
    function onProjectsScroll() {
      if (projectsScrollRaf) cancelAnimationFrame(projectsScrollRaf);
      projectsScrollRaf = requestAnimationFrame(() => {
        if (!projectsLeft || !hero) return;
        const s = (projectsLeft as HTMLElement).scrollLeft;
        const max = Math.max(1, projectsLeft.scrollWidth - projectsLeft.clientWidth);
        const ratio = Math.min(1, Math.max(0, s / max));
        const rect = hero.getBoundingClientRect();
        handleMove({ clientX: rect.left + ratio * rect.width, clientY: rect.top + rect.height / 2 });
      });
    }
    if (projectsLeft) projectsLeft.addEventListener("scroll", onProjectsScroll, { passive: true });

    hero.addEventListener("scroll", onHeroScroll, { passive: true });

    const ASSETS: any = {
      MOVE_LEFT: character.getAttribute("data-move-left") || "",
      MOVE_RIGHT: character.getAttribute("data-move-right") || "",
      IDLE: {
        CODING: character.getAttribute("data-idle-coding") || "",
        ANDROID: character.getAttribute("data-idle-android") || "",
        SERVER: character.getAttribute("data-idle-server") || "",
        VR: character.getAttribute("data-idle-vr") || "",
      },
    };

    preloadAssets(ASSETS).then(() => {
      if (window.innerWidth <= 900) configLeftPercent = 5;
      if (window.innerWidth <= 375) configLeftPercent = 6;
      setCharacterDisplaySize();
      setDeskDisplay();
      character.style.left = configLeftPercent + "%";
    });

    return () => {
      cancelled = true;
      window.removeEventListener("resize", onResize);
      hero.removeEventListener("mousemove", onMouseMove);
      hero.removeEventListener("scroll", onHeroScroll as EventListener);
      if (touchFns) {
        hero.removeEventListener("touchstart", touchFns.start);
        hero.removeEventListener("touchmove", touchFns.move);
        hero.removeEventListener("touchend", touchFns.end);
      }
      if (projectsLeft) projectsLeft.removeEventListener("scroll", onProjectsScroll);
      clearTimeout(stopTimeout);
      if (rafId) cancelAnimationFrame(rafId);
    };

    function onHeroScroll(this: HTMLElement, ev: Event) {
      if (window.innerWidth > 900) return;
      const heroPan = hero!.querySelector("#hero-pan");
      if (!heroPan || !character) return;
      const s = (hero as HTMLElement).scrollLeft;
      const max = Math.max(1, (heroPan as HTMLElement).scrollWidth - (hero as HTMLElement).clientWidth);
      const ratio = Math.min(1, Math.max(0, s / max));
      const viewportCenter = s + (hero as HTMLElement).clientWidth / 2;
      character.style.left = viewportCenter + "px";
      character.style.transform = "translateX(-50%)";

      if (ratio > lastRatio + 0.005) {
        const moveRight = character.getAttribute("data-move-right");
        if (moveRight) updateCharSrc(moveRight);
        if (statusText) statusText.innerText = "Scanning Assets ->";
      } else if (ratio < lastRatio - 0.005) {
        const moveLeft = character.getAttribute("data-move-left");
        if (moveLeft) updateCharSrc(moveLeft);
        if (statusText) statusText.innerText = "<- Locating Node";
      }
      lastRatio = ratio;

      clearTimeout(stopTimeout);
      stopTimeout = setTimeout(() => {
        if (!character) return;
        const idleVr = character.getAttribute("data-idle-vr");
        const idleAndroid = character.getAttribute("data-idle-android");
        const idleCoding = character.getAttribute("data-idle-coding");
        const idleServer = character.getAttribute("data-idle-server");
        if (lastRatio < 0.25 && idleVr) updateCharSrc(idleVr);
        else if (lastRatio < 0.5 && idleAndroid) updateCharSrc(idleAndroid);
        else if (lastRatio < 0.75 && idleCoding) updateCharSrc(idleCoding);
        else if (idleServer) updateCharSrc(idleServer);
        if (statusText) statusText.innerText = "System: Active Mode";
      }, 260);
    }
  }, []);

  return null;
}