"use client";

import gsap from "gsap";
import { useLayoutEffect, useRef } from "react";
import { site } from "@/lib/site";

const trackClass =
  "flex shrink-0 items-center gap-16 px-10 min-[480px]:gap-20 min-[480px]:px-12 min-[768px]:gap-[6.5rem] min-[768px]:px-14 min-[992px]:gap-32 min-[992px]:px-16";

export function BrandMarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const tracks = gsap.utils.toArray<HTMLElement>("[data-marquee-track]", section);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || tracks.length === 0) return;

    const context = gsap.context(() => {
      gsap.to(tracks, {
        x: "-100%",
        duration: 20,
        ease: "none",
        repeat: -1,
      });
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden py-10 min-[480px]:py-12 min-[768px]:py-16 min-[992px]:py-20"
      aria-label="Brand logos"
    >
      <div className="flex w-max">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            data-marquee-track
            aria-hidden={copy === 1}
            className={trackClass}
          >
            {site.brands.map((logo) => (
              <img
                key={`${copy}-${logo.src}`}
                src={logo.src}
                alt={copy === 1 ? "" : logo.alt}
                width={logo.width}
                height={logo.height}
                className="h-auto w-auto"
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
