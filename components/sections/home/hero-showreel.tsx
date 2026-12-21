"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

export function HeroShowreel() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <div className="relative flex w-full items-center justify-center">
        <img
          src="/images/hero/wordmark.svg"
          alt=""
          className="w-[90%] select-none md:w-[65%]"
        />
        <div className="absolute top-1/2 left-1/2 flex aspect-video w-[80%] -translate-x-1/2 -translate-y-1/2 items-center justify-center overflow-hidden md:w-[55%]">
          <Image
            src={site.hero.image}
            alt={site.hero.imageAlt}
            fill
            priority
            sizes="(max-width: 768px) 80vw, 42vw"
            className="object-cover object-[center_10%]"
          />
          <button
            type="button"
            aria-label="Play showreel"
            onClick={() => setOpen(true)}
            className="absolute z-10 transition-transform duration-300 hover:scale-110"
          >
            <img
              src="/images/hero/play.svg"
              alt=""
              className="h-14 w-14 md:h-20 md:w-20 lg:h-24 lg:w-24"
            />
          </button>
        </div>
      </div>

      {open ? (
        <div
          className="fixed inset-0 z-80 flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Showreel"
          onClick={() => setOpen(false)}
        >
          <button
            type="button"
            className="absolute top-5 right-5 text-sm tracking-wide text-white uppercase"
            onClick={() => setOpen(false)}
          >
            Close
          </button>
          <div
            className="aspect-video w-full max-w-5xl bg-black"
            onClick={(event) => event.stopPropagation()}
          >
            <iframe
              className="h-full w-full"
              src={`https://www.youtube.com/embed/${site.hero.videoId}?autoplay=1`}
              title="Oddly Made showreel"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
