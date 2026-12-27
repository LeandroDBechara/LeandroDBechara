"use client";

import { useState } from "react";
import { Lightbox } from "./Lightbox";
import { ScrollAnimation } from "./ScrollAnimation";

type ProjectGalleryProps = {
  images: string[];
  title: string;
};

export function ProjectGallery({ images, title }: ProjectGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  return (
    <>
      <div className="flex snap-x snap-mandatory flex-nowrap gap-4 overflow-x-auto pb-4">
        {images.map((image, index) => (
          <ScrollAnimation key={image} delay={index * 0.08} className="shrink-0 snap-start">
            <button
              type="button"
              onClick={() => openLightbox(index)}
              aria-label={`${title} screenshot ${index + 1}`}
              className="block h-full w-full cursor-zoom-in overflow-hidden rounded-2xl border border-[var(--border)] transition-[border-color,transform] duration-150 hover:border-[var(--accent)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <img
                src={image}
                alt={`${title} screenshot ${index + 1}`}
                className="h-64 w-auto max-w-none object-cover transition-transform duration-500 hover:scale-[1.04] lg:h-80"
              />
            </button>
          </ScrollAnimation>
        ))}
      </div>

      <Lightbox
        src={images[lightboxIndex ?? 0] ?? ""}
        alt={`${title} screenshot`}
        isOpen={lightboxIndex !== null}
        onClose={closeLightbox}
      />
    </>
  );
}
