"use client";

import Image from "next/image";
import { useState, type KeyboardEvent } from "react";

export default function Carousel({
  pictures,
  title,
}: {
  pictures: string[];
  title: string;
}) {
  const [index, setIndex] = useState(0);

  const next = () => {
    setIndex((current) => (current + 1) % pictures.length);
  };

  const previous = () => {
    setIndex(
      (current) => (current - 1 + pictures.length) % pictures.length
    );
  };

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      previous();
    }
  }

  if (pictures.length === 0) {
    return <p>Aucune photo disponible.</p>;
  }

  const thumbnailCount = Math.min(pictures.length - 1, 4);

  return (
    <section
      aria-label={`Photos de ${title}`}
      className={`grid gap-2.5 ${
        pictures.length > 1 ? "md:grid-cols-2" : "grid-cols-1"
      }`}
    >
      <div className="relative h-[420px] overflow-hidden rounded-[10px] md:h-[357px]">
        <Image
          key={index}
          src={pictures[index]}
          alt={`${title} - Photo ${index + 1}`}
          fill
          quality={90}
          sizes="900px"
          loading="eager"
          className="object-cover object-center motion-safe:animate-[carousel-fade_250ms_ease-in-out]"
        />

        {pictures.length > 1 && (
          <>
            <button
              type="button"
              onClick={previous}
              onKeyDown={handleKeyDown}
              aria-label="Image précédente"
              className="absolute left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-2xl"
            >
              ‹
            </button>

            <button
              type="button"
              onClick={next}
              onKeyDown={handleKeyDown}
              aria-label="Image suivante"
              className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-2xl"
            >
              ›
            </button>
          </>
        )}

        <span className="sr-only" aria-live="polite">
          Image {index + 1} sur {pictures.length}
        </span>
      </div>

      {pictures.length > 1 && (
        <div
          className={`grid gap-2.5 md:h-[357px] md:auto-rows-fr ${
            thumbnailCount === 1
              ? "grid-cols-1"
              : thumbnailCount === 2
                ? "grid-cols-2 md:grid-cols-1"
                : thumbnailCount === 3
                  ? "grid-cols-3 md:grid-cols-2"
                  : "grid-cols-4 md:grid-cols-2"
          }`}
        >
          {pictures.slice(1, 5).map((picture, position) => (
            <button
              key={position}
              type="button"
              onClick={() => setIndex(position + 1)}
              onKeyDown={handleKeyDown}
              aria-label={`Afficher la photo ${position + 2}`}
              aria-pressed={index === position + 1}
              className="relative h-[110px] cursor-pointer overflow-hidden rounded-[10px] md:h-full"
            >
              <Image
                src={picture}
                alt=""
                fill
                quality={90}
                sizes={thumbnailCount <= 2 ? "900px" : "450px"}
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
