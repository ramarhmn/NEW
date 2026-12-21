"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

const displayClass =
  "font-serif text-[4.5rem] leading-none font-normal tracking-[-0.156rem] capitalize md:text-[6.5rem] lg:text-[8rem] lg:tracking-[-0.1875rem] xl:text-[10rem] xl:tracking-[-0.25rem]";

const rowClass =
  "grid grid-cols-[0.7fr_1fr_auto] items-center gap-4 px-4 py-2 md:grid-cols-[1fr_5rem_1fr_1fr] md:px-5 lg:grid-cols-5 lg:px-8";

const shotClass =
  "block aspect-[2.39/2.5] h-auto w-full object-cover md:aspect-[2.39/2.2] lg:aspect-[2.39/1.1]";

type View = "list" | "grid";

function ListIcon() {
  return (
    <svg viewBox="0 0 256 256" className="h-8 w-8" aria-hidden>
      <path
        fill="currentColor"
        d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"
      />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg viewBox="0 0 256 256" className="h-8 w-8" aria-hidden>
      <path
        fill="currentColor"
        d="M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48Z"
      />
    </svg>
  );
}

export function SelectedWorkSection() {
  const projects = site.work.projects;
  const trackRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<View>("list");
  const [cursor, setCursor] = useState({ x: 0, y: 0, visible: false });

  useLayoutEffect(() => {
    const track = trackRef.current;
    const sticky = stickyRef.current;
    if (!track || !sticky || view !== "list") return;

    gsap.registerPlugin(ScrollTrigger);
    const shots = gsap.utils.toArray<HTMLElement>("[data-work-shot]", track);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const context = gsap.context(() => {
      if (reduced) {
        gsap.set(track, { height: "auto" });
        gsap.set(shots, { width: "100%", x: 0 });
        return;
      }

      gsap.set(shots, { width: "0%", x: 0 });

      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: track,
          start: "top 120%",
          end: "bottom 5%",
          scrub: 0.8,
        },
      });

      timeline.to(shots, { width: "100%", duration: 0.5, stagger: 0.6 }, 0);
      timeline.to(shots, { width: "0%", x: "100vw", duration: 0.5, stagger: 0.6 }, 0.61);
      timeline.to(sticky, { y: "-3rem", duration: 0.25 }, 1.75);
      timeline.to(sticky, { y: "-5.3rem", duration: 0.25 }, 2.4);
      timeline.to(sticky, { y: "-7.7rem", duration: 0.25 }, 3.05);
      timeline.to(sticky, { y: "-10rem", duration: 0.25 }, 3.7);
    }, track);

    return () => context.revert();
  }, [projects.length, view]);

  return (
    <section className="bg-white pt-8" aria-label="Selected work">
      <div className="px-4 lg:px-8">
        <h2 className={displayClass}>{site.work.label}</h2>
        <h2 className={`${displayClass} text-right`}>{site.work.title}</h2>
      </div>

      <div className="-mt-12 mb-6 flex gap-2 px-6 md:-mt-16 lg:-mt-20">
        <button
          type="button"
          aria-pressed={view === "list"}
          aria-label="List view"
          onClick={() => setView("list")}
          className={view === "list" ? "opacity-100" : "opacity-40"}
        >
          <ListIcon />
        </button>
        <button
          type="button"
          aria-pressed={view === "grid"}
          aria-label="Grid view"
          onClick={() => setView("grid")}
          className={view === "grid" ? "opacity-100" : "opacity-40"}
        >
          <GridIcon />
        </button>
      </div>

      {view === "list" ? (
        <div ref={trackRef} className="h-[900vh]">
          <div
            ref={stickyRef}
            className="sticky top-0 bg-white"
            onMouseMove={(event) => setCursor({ x: event.clientX, y: event.clientY, visible: true })}
            onMouseLeave={() => setCursor((current) => ({ ...current, visible: false }))}
          >
            <div className={`${rowClass} border-b border-[#ccc] text-[1.125rem] leading-normal tracking-[-0.03125rem]`}>
              <span>Brand</span>
              <span className="hidden md:block" />
              <span className="hidden lg:block" />
              <span>Industry</span>
              <span className="text-right">Year</span>
            </div>

            <ul>
              {projects.map((project) => (
                <li key={project.href}>
                  <Link href={project.href} className="block overflow-hidden border-b border-[#ccc] text-inherit no-underline">
                    <div className={`${rowClass} text-[1.125rem] leading-[1.15] tracking-[-0.03125rem]`}>
                      <span>{project.name}</span>
                      <span className="hidden md:block" />
                      <span className="hidden lg:block" />
                      <span>{project.industry}</span>
                      <span className="text-right">{project.year}</span>
                    </div>
                    <div data-work-shot className="block w-0 min-w-0">
                      <Image
                        src={project.image}
                        alt={project.name}
                        width={1680}
                        height={773}
                        sizes="100vw"
                        className={shotClass}
                      />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <div className="columns-1 gap-8 px-6 pb-16 md:columns-2 md:gap-4 lg:gap-8">
          {projects.map((project) => (
            <Link
              key={project.href}
              href={project.href}
              className="mb-8 flex break-inside-avoid flex-col gap-4 text-inherit no-underline md:mb-6"
            >
              <div className="relative aspect-3/2 w-full overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xl leading-[1.35] font-medium tracking-[-0.0625rem] capitalize md:text-2xl">
                    {project.name}
                  </p>
                  <p className="text-[1.125rem] font-medium tracking-[-0.03125rem] text-[#666]">
                    {project.industry}
                  </p>
                </div>
                <p className="text-[1.125rem] leading-normal tracking-[-0.03125rem]">{project.date}</p>
              </div>
            </Link>
          ))}
        </div>
      )}

      {view === "list" && cursor.visible ? (
        <div
          className="pointer-events-none fixed top-0 left-0 z-80 hidden h-30 w-30 items-center justify-center rounded-full border border-black bg-white text-center text-[1.125rem] leading-[1.15] text-black md:flex"
          style={{ transform: `translate(${cursor.x}px, ${cursor.y}px) translate(-50%, -50%)` }}
        >
          view
          <br />
          project
        </div>
      ) : null}
    </section>
  );
}
