"use client";
import { useState } from "react";

export default function Gallery({ photos }: { photos: { src: string; alt: string }[] }) {
  const [i, setI] = useState(0);
  return (
    <section className="gallery">
      <div className="main-photo">
        <img key={i} src={photos[i].src} alt={photos[i].alt} />
        <span className="count">{i + 1} / {photos.length}</span>
        {photos.length > 1 && (
          <>
            <button className="nav-btn prev" aria-label="Previous photo" onClick={() => setI((i - 1 + photos.length) % photos.length)}>‹</button>
            <button className="nav-btn next" aria-label="Next photo" onClick={() => setI((i + 1) % photos.length)}>›</button>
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
