"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import { type GalleryVenue, venueGalleries } from "@/lib/venueGalleries";
import VenueSection from "./VenueSection";
import styles from "./VenueGallery.module.css";

type Props = {
  venue: GalleryVenue;
};

export default function VenueGallery({ venue }: Props) {
  const images = venueGalleries[venue];
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const titleId = useId();

  const activeImage = selected === null ? null : images[selected];

  function openImage(index: number, opener: HTMLButtonElement) {
    openerRef.current = opener;
    setSelected(index);
    dialogRef.current?.showModal();
  }

  function closeImage() {
    dialogRef.current?.close();
  }

  function changeImage(direction: number) {
    setSelected((current) =>
      current === null ? current : (current + direction + images.length) % images.length,
    );
  }

  return (
    <VenueSection
      id="galeria"
      title="Nasza przestrzeń."
    >
      <div className={styles.grid}>
        {images.map((image, index) => (
          <button
            key={image.src}
            className={styles.tile}
            type="button"
            onClick={(event) => openImage(index, event.currentTarget)}
            aria-label={`Powiększ zdjęcie: ${image.alt}`}
            aria-haspopup="dialog"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 700px) 100vw, (max-width: 1440px) 55vw, 780px"
              className={styles.image}
            />
            <span className={styles.expand} aria-hidden="true">↗</span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby={titleId}
        onClose={() => {
          setSelected(null);
          openerRef.current?.focus();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeImage();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            changeImage(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        <div className={styles.viewer}>
          <div className={styles.toolbar}>
            <p id={titleId}>Galeria wnętrz</p>
            <button type="button" className={styles.close} onClick={closeImage} aria-label="Zamknij galerię">
              <span aria-hidden="true">×</span>
            </button>
          </div>
          {activeImage && (
            <>
              <div className={styles.preview}>
                <Image
                  key={activeImage.src}
                  src={activeImage.src}
                  alt={activeImage.alt}
                  fill
                  sizes="100vw"
                  className={styles.fullImage}
                />
              </div>

              <div className={styles.controls}>
                <button type="button" onClick={() => changeImage(-1)} aria-label="Poprzednie zdjęcie">
                  <span aria-hidden="true">←</span>
                </button>
                <p aria-live="polite">
                  {activeImage.alt} · {(selected ?? 0) + 1}/{images.length}
                </p>
                <button type="button" onClick={() => changeImage(1)} aria-label="Następne zdjęcie">
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </>
          )}
        </div>
      </dialog>
    </VenueSection>
  );
}
