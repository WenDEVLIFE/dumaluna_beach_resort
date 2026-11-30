"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { GalleryImage } from "@/data/types";

export function GalleryLightbox({ images }: { images: GalleryImage[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const previousFocus = triggerRef.current;
    closeButtonRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [activeIndex]);

  return (
    <>
      <div className="gallery-grid">
        {images.map((image, index) => (
          <button
            className={`gallery-tile gallery-tile--${index + 1}`}
            key={image.id}
            type="button"
            onClick={(event) => {
              triggerRef.current = event.currentTarget;
              setActiveIndex(index);
            }}
            aria-label={`Open image: ${image.alt}`}
          >
            <Image src={image.src} alt={image.alt} width={image.width} height={image.height} loading={index === 0 ? "eager" : "lazy"} priority={index === 0} sizes="(min-width: 1024px) 33vw, 100vw" />
          </button>
        ))}
      </div>

      {activeIndex !== null && (
        <div
          className="gallery-dialog"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image viewer"
          onKeyDown={(event) => {
            if (event.key === "Tab") {
              event.preventDefault();
              closeButtonRef.current?.focus();
            }
          }}
        >
          <div className="gallery-dialog__backdrop" onClick={() => setActiveIndex(null)} />
          <div className="gallery-dialog__panel">
            <button className="gallery-dialog__close" type="button" onClick={() => setActiveIndex(null)} ref={closeButtonRef}>
              Close <span aria-hidden="true">×</span>
            </button>
            <Image
              src={images[activeIndex].src}
              alt={images[activeIndex].alt}
              width={images[activeIndex].width}
              height={images[activeIndex].height}
              sizes="(min-width: 1024px) 80vw, 94vw"
            />
            <p>{images[activeIndex].alt}</p>
          </div>
        </div>
      )}
    </>
  );
}
