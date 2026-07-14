"use client";

import { Share2 } from "lucide-react";

export function ShareButton({ title }: { title: string }) {
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: title,
        url: window.location.href,
      }).catch(console.error);
    } else {
      // Fallback: Copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  return (
    <button 
      onClick={handleShare}
      className="p-2.5 rounded-full hover:bg-black/5 transition-colors"
      title="Share Project"
    >
      <Share2 className="w-4 h-4 opacity-40 hover:opacity-100" />
    </button>
  );
}
