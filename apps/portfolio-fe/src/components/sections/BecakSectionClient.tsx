"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

type Props = {
  assets: {
    movePath: string;
    idlePath: string;
    idleAlt: string;
  };
};

export default function BecakSectionClient({ assets }: Props) {
  const { movePath, idlePath, idleAlt } = assets;

  // Inisialisasi dengan idlePath agar saat hidrasi pertama (SSR/Static) 
  // posisi becak sudah terukur stabil
  const [currentSrc, setCurrentSrc] = useState(idlePath || "");
  const [isFront, setIsFront] = useState(false);

  const imgRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!imgRef.current || !containerRef.current) return;

    const $img = imgRef.current;
    const $container = containerRef.current;
    let cancelled = false;

    function easeInOut(t: number) {
      return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    }

    function animate(from: number, to: number, duration: number): Promise<void> {
      return new Promise((resolve) => {
        const start = performance.now();
        function frame(now: number) {
          if (cancelled) return;
          const elapsed = now - start;
          const t = Math.min(1, Math.max(0, elapsed / duration));
          const val = from + (to - from) * easeInOut(t);

          if ($img) {
            // Tetap pakai .left sesuai logic Anda, tapi tambahkan translateZ 
            // agar trigger GPU acceleration (anti-stutter)
            $img.style.left = `${val}px`;
          }

          if (t < 1) requestAnimationFrame(frame);
          else resolve();
        }
        requestAnimationFrame(frame);
      });
    }

    async function loop() {
      while (!cancelled) {
        const rect = $container.getBoundingClientRect();
        // Fallback width yang lebih akurat untuk initial render
        const imgW = $img.getBoundingClientRect().width || 300;
        const buffer = Math.max(32, Math.round(imgW * 0.12));
        const startX = rect.width + buffer;
        const centerX = Math.max(12, Math.round((rect.width - imgW) / 2));
        const endX = -imgW - buffer;

        const scale = Math.min(1.6, Math.max(0.45, rect.width / 1100));
        const approachMs = Math.round(3000 * scale);
        const exitMs = Math.round(2000 * Math.max(0.6, scale));
        const pauseMs = rect.width < 520 ? 1800 : 2000;

        // Reset position out of sight
        $img.style.left = startX + "px";
        setIsFront(false);
        if (movePath) setCurrentSrc(movePath);

        // move in
        setIsFront(true);
        await animate(startX, centerX, approachMs);
        if (cancelled) return;

        // idle
        setIsFront(false);
        if (idlePath) setCurrentSrc(idlePath);
        await new Promise<void>((r) => setTimeout(r, pauseMs));
        if (cancelled) return;

        // exit
        setIsFront(true);
        if (movePath) setCurrentSrc(movePath);
        await animate(centerX, endX, exitMs);
        if (cancelled) return;

        setIsFront(false);
        await new Promise<void>((r) => setTimeout(r, 600));
      }
    }

    loop();
    return () => { cancelled = true; };
  }, [movePath, idlePath]);

  return (
    <div
      className="becak-inner relative w-full overflow-hidden"
      ref={containerRef}
      style={{ contain: 'layout paint' }} // Optimasi browser level: jangan hitung ulang layout luar
    >
      <div
        id="move-becak"
        ref={imgRef}
        className={isFront ? "becak-rot-front" : ""}
        style={{
          position: 'absolute',
          willChange: 'left', // Beritahu browser elemen ini bakal gerak
          transform: 'translateZ(0)' // Force GPU layer
        }}
      >
        {currentSrc && (
          <Image
            src={currentSrc}
            alt={idleAlt}
            width={840}
            height={500}
            priority
            className="h-auto w-full select-none pointer-events-none"
          />
        )}
      </div>

      {/* Preload tetap dengan size 1x1 agar tidak memakan bandwidth tapi masuk cache */}
      <div aria-hidden="true" className="absolute w-0 h-0 overflow-hidden opacity-0 pointer-events-none">
        {movePath && <Image src={movePath} alt="" width={1} height={1} priority />}
        {idlePath && <Image src={idlePath} alt="" width={1} height={1} priority />}
      </div>
    </div>
  );
}