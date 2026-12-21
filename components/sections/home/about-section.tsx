"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { site } from "@/lib/site";

const headingClass =
  "font-serif text-[2.75rem] leading-none font-normal tracking-[-0.0625rem] capitalize sm:text-[3.5rem] md:text-[4.5rem] lg:text-[6rem] lg:tracking-[-0.125rem]";

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const firstRef = useRef<HTMLHeadingElement>(null);
  const secondRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const first = firstRef.current;
    const second = secondRef.current;
    if (!section || !first || !second) return;

    gsap.registerPlugin(ScrollTrigger);
    const words = gsap.utils.toArray<HTMLElement>("[data-about-word]", second);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const context = gsap.context(() => {
      if (reduced) return;

      gsap.set(words, { opacity: 0, y: "25%" });
      gsap
        .timeline({
          scrollTrigger: {
            trigger: section,
            start: "top -100%",
            end: "bottom top",
            toggleActions: "play reverse play reverse",
          },
        })
        .to(first, { opacity: 0, duration: 0.3, ease: "sine.inOut" }, 0)
        .to(
          words,
          {
            opacity: 1,
            y: "0%",
            duration: 0.3,
            stagger: 0.1,
            ease: "sine.inOut",
          },
          0.3,
        );
    }, section);

    return () => context.revert();
  }, []);

  const secondWords = site.about.lines[1].split(" ");

  return (
    <section
      ref={sectionRef}
      className="relative h-[250vh] lg:h-[300vh]"
      aria-label="About"
    >
      {site.about.images.map((image) => (
        <div
          key={image.src}
          className={`absolute aspect-[2/2.3] overflow-hidden ${image.className}`}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 1024px) 16rem, 32rem"
            className="object-cover"
          />
        </div>
      ))}

      <div className="sticky top-0 z-100 flex h-svh items-center justify-center mix-blend-exclusion px-5 text-center text-white">
        <div className="relative w-full max-w-5xl">
          <h2 ref={firstRef} className={headingClass}>
            {site.about.lines[0]}
          </h2>
          <h2 ref={secondRef} className={`${headingClass} absolute inset-0`}>
            {secondWords.map((word, index) => (
              <span key={`${word}-${index}`}>
                {index > 0 ? " " : null}
                <span data-about-word className="inline-block translate-y-1/4 opacity-0">
                  {word}
                </span>
              </span>
            ))}
          </h2>
        </div>
      </div>
    </section>
  );
}
