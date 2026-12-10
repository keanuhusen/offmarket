"use client";
import { useRef, useState } from "react";

// How far (px) a finger has to travel sideways before a release counts as a swipe.
const SWIPE_DISTANCE = 50;

export default function Gallery({ photos }: { photos: { src: string; alt: string }[] }) {
  const [i, setI] = useState(0);
  const [dragX, setDragX] = useState(0);
  // Where the touch started, and whether it has turned out to be a sideways swipe or a vertical page scroll.
  const touch = useRef<{ x: number; y: number; axis: "x" | "y" | null } | null>(null);

  const go = (step: number) => setI((n) => (n + step + photos.length) % photos.length);

  const onTouchStart = (e: React.TouchEvent) => {
    if (photos.length < 2) return;
    touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, axis: null };
  };

  const onTouchMove = (e: React.TouchEvent) => {
    const t = touch.current;
    if (!t) return;
    const dx = e.touches[0].clientX - t.x;
    const dy = e.touches[0].clientY - t.y;
    // Decide once, after a few pixels, whether this is a swipe or a scroll; vertical scrolling is left to the page.
    if (!t.axis && Math.hypot(dx, dy) > 8) t.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
    if (t.axis === "x") setDragX(dx);
  };

  const onTouchEnd = () => {
    const t = touch.current;
    touch.current = null;
    if (t?.axis === "x" && Math.abs(dragX) > SWIPE_DISTANCE) go(dragX < 0 ? 1 : -1);
    setDragX(0);
  };

  return (
    <section className="gallery">
      <div className="main-photo" onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd} onTouchCancel={onTouchEnd}>
        <img
          key={i}
          src={photos[i].src}
          alt={photos[i].alt}
          draggable={false}
          // The photo follows the finger while swiping; with no drag the transform is left to the CSS swap animation.
          style={dragX ? { transform: `translateX(${dragX}px)`, transition: "none" } : undefined}
        />
        <span className="count">{i + 1} / {photos.length}</span>
        {photos.length > 1 && (
          <>
            <button className="nav-btn prev" aria-label="Previous photo" onClick={() => go(-1)}>‹</button>
            <button className="nav-btn next" aria-label="Next photo" onClick={() => go(1)}>›</button>
          </>
        )}
      </div>
      <div className="thumbs">
        {photos.map((p, n) => (
          <button key={p.src} className={n === i ? "on" : ""} onClick={() => setI(n)} aria-label={`Show photo ${n + 1}`}>
            <img src={p.src} alt="" />
          </button>
        ))}
      </div>
    </section>
  );
}
