"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { projectSlug } from "@/lib/projects";
import { site } from "@/lib/site";

type View = "grid" | "list";

const rowClass =
  "grid grid-cols-[0.5fr_1fr_auto] items-center gap-4 px-4 py-2 min-[480px]:grid-cols-[1fr_5rem_1fr_1fr] min-[480px]:px-[1.125rem] min-[992px]:grid-cols-5 min-[992px]:px-8";

const shotClass =
  "block aspect-[2.39/2.5] h-auto w-full object-cover min-[768px]:aspect-[2.39/2.2] min-[992px]:aspect-[2.39/1.1]";

export function WorkArchive() {
  const projects = site.work.projects;
  const trackRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<View>("grid");
  const [cursor, setCursor] = useState({ x: 0, y: 0, visible: false });

  useLayoutEffect(() => {
    const track = trackRef.current;
    const sticky = stickyRef.current;
    if (!track || !sticky || view !== "list") return;

    gsap.registerPlugin(ScrollTrigger);
    const shots = gsap.utils.toArray<HTMLElement>("[data-archive-shot]", track);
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
          start: "clamp(top 120%)",
          end: "clamp(bottom 5%)",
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
    <main>
      <section className="pt-10 pb-10 min-[480px]:pt-12 min-[480px]:pb-12 min-[768px]:pt-16 min-[768px]:pb-16 min-[992px]:pt-20 min-[992px]:pb-20">
        <div className="mx-auto w-full min-[992px]:max-w-[64rem]">
          <h1 className="text-center font-serif text-[6rem] leading-none font-normal tracking-[-0.15rem] min-[480px]:text-[8rem] min-[480px]:tracking-[-0.175rem] min-[768px]:text-[12rem] min-[768px]:tracking-[-0.35rem] min-[992px]:text-[18rem] min-[992px]:tracking-[-0.75rem]">
            Projects
          </h1>
        </div>

        <div className="mt-12 flex flex-col min-[480px]:mt-16 min-[768px]:mt-[4.5rem] min-[992px]:mt-20">
          <div className="relative mx-auto mb-12 flex rounded-[2rem] bg-[#f6f6f6] px-[0.65rem] py-2 min-[480px]:px-[0.7rem] min-[768px]:mb-[4.5rem] min-[768px]:px-3 min-[992px]:mb-20">
            <span
              aria-hidden
              className={`absolute top-2 bottom-2 left-[0.65rem] w-20 rounded-[2rem] bg-black transition-transform duration-300 ease-out min-[480px]:left-[0.7rem] min-[768px]:left-3 min-[768px]:w-28 ${
                view === "list" ? "translate-x-full" : "translate-x-0"
              }`}
            />
            <button
              type="button"
              aria-pressed={view === "grid"}
              onClick={() => setView("grid")}
              className={`relative z-10 flex h-10 w-20 items-center justify-center text-[1rem] leading-none tracking-[-0.03125rem] capitalize min-[768px]:h-[3.375rem] min-[768px]:w-28 min-[768px]:text-[1.25rem] ${
                view === "grid" ? "text-white" : "text-black"
              }`}
            >
              Grid
            </button>
            <button
              type="button"
              aria-pressed={view === "list"}
              onClick={() => setView("list")}
              className={`relative z-10 flex h-10 w-20 items-center justify-center text-[1rem] leading-none tracking-[-0.03125rem] capitalize min-[768px]:h-[3.375rem] min-[768px]:w-28 min-[768px]:text-[1.25rem] ${
                view === "list" ? "text-white" : "text-black"
              }`}
            >
              List
            </button>
          </div>

          {view === "grid" ? (
            <div className="mx-4 grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 min-[768px]:gap-7 min-[992px]:mx-8 min-[992px]:grid-cols-4 min-[992px]:gap-8">
              {projects.map((project) => {
                const slug = projectSlug(project.href);
                return (
                  <Link
                    key={project.href}
                    href={project.href}
                    className="flex flex-col gap-2 text-inherit no-underline min-[768px]:gap-7 min-[992px]:gap-8"
                  >
                    <div className="relative aspect-square w-full overflow-hidden">
                      <Image
                        src={`/images/projects/${slug}/hero.avif`}
                        alt={project.name}
                        fill
                        sizes="(max-width: 479px) 100vw, (max-width: 991px) 50vw, 25vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-col-reverse items-start gap-[0.65rem] min-[480px]:flex-row min-[480px]:items-start min-[480px]:justify-between min-[480px]:gap-[0.7rem] min-[768px]:gap-3">
                      <div>
                        <p className="text-[1.125rem] leading-[1.5] tracking-[-0.03125rem] min-[768px]:text-[1.25rem]">
                          {project.name}
                        </p>
                        <p className="text-[0.875rem] leading-[1.5] font-medium tracking-[-0.015625rem] text-[#666] min-[480px]:text-[0.9rem] min-[768px]:text-[0.95rem] min-[992px]:text-base">
                          {project.industry}
                        </p>
                      </div>
                      <p className="text-[0.875rem] leading-[1.5] tracking-[-0.03125rem] min-[480px]:text-[0.9rem] min-[768px]:text-[0.95rem] min-[992px]:text-base">
                        {project.date}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div>
              <p className="text-center text-[0.875rem] leading-[1.5] tracking-[-0.03125rem] min-[480px]:text-[0.9rem] min-[768px]:text-[0.95rem] min-[992px]:text-base">
                Scroll down to see the projects on display
              </p>
              <div ref={trackRef} className="h-[900vh]">
                <div
                  ref={stickyRef}
                  className="sticky top-0 bg-white"
                  onMouseMove={(event) =>
                    setCursor({ x: event.clientX, y: event.clientY, visible: true })
                  }
                  onMouseLeave={() => setCursor((current) => ({ ...current, visible: false }))}
                >
                  <div
                    className={`${rowClass} border-b border-[#ccc] text-[1rem] leading-normal tracking-[-0.03125rem] min-[480px]:text-[1.125rem]`}
                  >
                    <span>Brand</span>
                    <span className="hidden min-[480px]:block" />
                    <span className="hidden min-[992px]:block" />
                    <span>Industry</span>
                    <span className="text-right">Year</span>
                  </div>
                  <ul>
                    {projects.map((project) => {
                      const slug = projectSlug(project.href);
                      return (
                        <li key={project.href}>
                          <Link
                            href={project.href}
                            className="block overflow-hidden border-b border-[#ccc] text-inherit no-underline"
                          >
                            <div
                              className={`${rowClass} text-[1rem] leading-[1.15] tracking-[-0.03125rem] min-[480px]:text-[1.125rem]`}
                            >
                              <span>{project.name}</span>
                              <span className="hidden min-[480px]:block" />
                              <span className="hidden min-[992px]:block" />
                              <span>{project.industry}</span>
                              <span className="text-right">{project.year}</span>
                            </div>
                            <div data-archive-shot className="block w-0 min-w-0">
                              <Image
                                src={`/images/projects/${slug}/hero.avif`}
                                alt={project.name}
                                width={1680}
                                height={773}
                                sizes="100vw"
                                className={shotClass}
                              />
                            </div>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {view === "list" && cursor.visible ? (
        <div
          className="pointer-events-none fixed top-0 left-0 z-80 hidden h-[7.5rem] w-[7.5rem] items-center justify-center rounded-full border border-black bg-white text-center text-[1.125rem] leading-[1.15] font-medium tracking-[-0.015625rem] text-black min-[992px]:flex"
          style={{ transform: `translate(${cursor.x}px, ${cursor.y}px) translate(-50%, -50%)` }}
        >
          view
          <br />
          project
        </div>
      ) : null}
    </main>
  );
}
