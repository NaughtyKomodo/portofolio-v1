"use client";

export default function SwipeHint({ targetId, className = "" }: { targetId?: string, className?: string }) {
  return (
    <div className={`swipe-hint ${className} md:hidden`} role="button" aria-label="Swipe hint">
      <div className="swipe-hint-inner">
        <span className="swipe-arrow">‹</span>
        <span className="swipe-text">Swipe to explore</span>
        <span className="swipe-arrow">›</span>
      </div>
    </div>
  );
}
