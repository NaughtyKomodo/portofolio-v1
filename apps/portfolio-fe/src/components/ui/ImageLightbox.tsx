"use client";

import { useState, useCallback, useEffect } from "react";
import styles from "@/app/projects/project-detail.module.css";
import Image from "next/image";

type Asset = {
    src: string;
    alt?: string;
    caption?: string;
    isPreview?: boolean;
};

type Props = {
    assets: Asset[];
    projectTitle: string;
};

export default function ImageLightbox({ assets, projectTitle }: Props) {
    const [currentIndex, setCurrentIndex] = useState<number | null>(null);
    const [touchStart, setTouchStart] = useState<number | null>(null);

    const closeLightbox = useCallback(() => setCurrentIndex(null), []);

    const showNext = useCallback((e?: React.MouseEvent) => {
        if (e) e.stopPropagation();
        if (currentIndex !== null) {
            setCurrentIndex((currentIndex + 1) % assets.length);
        }
    }, [currentIndex, assets.length]);

    const showPrev = useCallback((e?: React.MouseEvent) => {
        if (e) e.stopPropagation();
        if (currentIndex !== null) {
            setCurrentIndex((currentIndex - 1 + assets.length) % assets.length);
        }
    }, [currentIndex, assets.length]);

    const handleTouchStart = (e: React.TouchEvent) => {
        setTouchStart(e.targetTouches[0].clientX);
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
        if (touchStart === null) return;
        const touchEnd = e.changedTouches[0].clientX;
        const diff = touchStart - touchEnd;

        // Threshold of 50px
        if (diff > 50) {
            showNext();
        } else if (diff < -50) {
            showPrev();
        }
        setTouchStart(null);
    };

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (currentIndex === null) return;
            if (e.key === "Escape") closeLightbox();
            if (e.key === "ArrowRight") showNext();
            if (e.key === "ArrowLeft") showPrev();
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [currentIndex, closeLightbox, showNext, showPrev]);

    // Prevent scrolling on body when lightbox is active
    useEffect(() => {
        if (currentIndex !== null) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [currentIndex]);

    return (
        <>
            {/* The Grid of Images */}
            <section id="project-gallery" className={styles.polaroidGrid}>
                {assets.map((a: Asset, idx: number) => {
                    return (
                        <article
                            key={idx}
                            className={`${styles.polaroidItem} group cursor-pointer`}
                            onClick={() => setCurrentIndex(idx)}
                        >
                            <div className="relative w-full aspect-video bg-[#f0f0f0] overflow-hidden">
                                <Image
                                    src={a.src}
                                    alt={a.alt || ""}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/6 opacity-0 group-hover:opacity-40 transition-opacity duration-300 pointer-events-none" />
                            </div>

                            <div className={styles.polaroidMeta}>
                                <span className={styles.label}>
                                    {a.isPreview ? 'Preview Asset' : `Asset 0${idx + 1}`}
                                </span>
                                <p className={styles.caption}>
                                    {a.caption || (a.alt && a.alt !== projectTitle ? a.alt : "Untitled Asset")}
                                </p>
                            </div>
                        </article>
                    );
                })}
            </section>

            {/* The Lightbox Modal */}
            {currentIndex !== null && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md opacity-100 transition-opacity duration-300 animate-in fade-in"
                    onClick={closeLightbox}
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}
                    aria-modal="true"
                    role="dialog"
                >
                    {/* Close Button */}
                    <button
                        className="absolute top-6 right-6 z-[110] text-white/70 hover:text-yellow-400 transition-colors bg-transparent p-2 text-4xl"
                        onClick={(e) => {
                            e.stopPropagation();
                            closeLightbox();
                        }}
                        aria-label="Close Lightbox"
                    >
                        &times;
                    </button>

                    {/* Previous Button (Only show if > 1 asset) */}
                    {assets.length > 1 && (
                        <button
                            className="hidden md:block absolute left-4 md:left-12 z-[110] text-white/50 hover:text-yellow-400 text-5xl md:text-7xl p-4 transition-colors"
                            onClick={showPrev}
                            aria-label="Previous image"
                        >
                            &#8249;
                        </button>
                    )}

                    {/* Main Image Container */}
                    <div className="relative w-full max-w-7xl max-h-[85vh] px-8 flex flex-col items-center justify-center animate-in zoom-in-95 duration-300" onClick={(e) => e.stopPropagation()}>
                        <Image
                            src={assets[currentIndex].src}
                            alt={assets[currentIndex].alt || ""}
                            width={1920}
                            height={1080}
                            className="max-w-full max-h-[75vh] object-contain shadow-2xl drop-shadow-2xl"
                            priority
                        />

                        {/* Caption inside Lightbox */}
                        <div className="mt-6 text-center">
                            <p className="text-yellow-500 font-mono tracking-[0.3em] uppercase text-xs mb-2">
                                {assets[currentIndex].isPreview ? 'Preview Asset' : `Asset 0${currentIndex + 1} / 0${assets.length}`}
                            </p>
                            <p className="text-white/90 text-lg md:text-xl font-light italic">
                                {assets[currentIndex].caption || (assets[currentIndex].alt && assets[currentIndex].alt !== projectTitle ? assets[currentIndex].alt : projectTitle)}
                            </p>
                        </div>
                    </div>

                    {/* Next Button (Only show if > 1 asset) */}
                    {assets.length > 1 && (
                        <button
                            className="hidden md:block absolute right-4 md:right-12 z-[110] text-white/50 hover:text-yellow-400 text-5xl md:text-7xl p-4 transition-colors"
                            onClick={showNext}
                            aria-label="Next image"
                        >
                            &#8250;
                        </button>
                    )}
                </div>
            )}
        </>
    );
}
