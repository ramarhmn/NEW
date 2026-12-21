"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { site, socialLinks } from "@/lib/site";

const sectionClass =
  "px-4 py-10 min-[480px]:py-12 min-[768px]:py-16 min-[992px]:px-8 min-[992px]:py-20";

const labelClass =
  "text-[1.125rem] leading-[1.35] tracking-[-0.0625rem] capitalize min-[480px]:text-[1.25rem] min-[768px]:text-[1.375rem] min-[992px]:text-[1.5rem]";

const mediumLabelClass = `${labelClass} font-medium`;

const instagramHref =
  socialLinks.find((item) => item.label === "instagram")?.href ??
  "https://www.instagram.com/pixybits/";
const linkedinHref =
  socialLinks.find((item) => item.label === "linkedIn")?.href ??
  "https://www.linkedin.com/company/pixybits";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" className="h-full w-full" aria-hidden>
      <path
        d="M16 10C14.8133 10 13.6533 10.3519 12.6666 11.0112C11.6799 11.6705 10.9108 12.6075 10.4567 13.7039C10.0026 14.8003 9.88378 16.0067 10.1153 17.1705C10.3468 18.3344 10.9182 19.4035 11.7574 20.2426C12.5965 21.0818 13.6656 21.6532 14.8295 21.8847C15.9933 22.1162 17.1997 21.9974 18.2961 21.5433C19.3925 21.0892 20.3295 20.3201 20.9888 19.3334C21.6481 18.3467 22 17.1867 22 16C21.9983 14.4092 21.3657 12.884 20.2408 11.7592C19.116 10.6343 17.5908 10.0017 16 10ZM16 20C15.2089 20 14.4355 19.7654 13.7777 19.3259C13.1199 18.8864 12.6072 18.2616 12.3045 17.5307C12.0017 16.7998 11.9225 15.9956 12.0769 15.2196C12.2312 14.4437 12.6122 13.731 13.1716 13.1716C13.731 12.6122 14.4437 12.2312 15.2196 12.0769C15.9956 11.9225 16.7998 12.0017 17.5307 12.3045C18.2616 12.6072 18.8864 13.1199 19.3259 13.7777C19.7654 14.4355 20 15.2089 20 16C20 17.0609 19.5786 18.0783 18.8284 18.8284C18.0783 19.5786 17.0609 20 16 20ZM22 3H10C8.14409 3.00199 6.36477 3.74012 5.05245 5.05245C3.74012 6.36477 3.00199 8.14409 3 10V22C3.00199 23.8559 3.74012 25.6352 5.05245 26.9476C6.36477 28.2599 8.14409 28.998 10 29H22C23.8559 28.998 25.6352 28.2599 26.9476 26.9476C28.2599 25.6352 28.998 23.8559 29 22V10C28.998 8.14409 28.2599 6.36477 26.9476 5.05245C25.6352 3.74012 23.8559 3.00199 22 3ZM27 22C27 23.3261 26.4732 24.5979 25.5355 25.5355C24.5979 26.4732 23.3261 27 22 27H10C8.67392 27 7.40215 26.4732 6.46447 25.5355C5.52678 24.5979 5 23.3261 5 22V10C5 8.67392 5.52678 7.40215 6.46447 6.46447C7.40215 5.52678 8.67392 5 10 5H22C23.3261 5 24.5979 5.52678 25.5355 6.46447C26.4732 7.40215 27 8.67392 27 10V22ZM24 9.5C24 9.79667 23.912 10.0867 23.7472 10.3334C23.5824 10.58 23.3481 10.7723 23.074 10.8858C22.7999 10.9994 22.4983 11.0291 22.2074 10.9712C21.9164 10.9133 21.6491 10.7704 21.4393 10.5607C21.2296 10.3509 21.0867 10.0836 21.0288 9.79264C20.9709 9.50166 21.0007 9.20006 21.1142 8.92597C21.2277 8.65189 21.42 8.41762 21.6666 8.2528C21.9133 8.08797 22.2033 8 22.5 8C22.8978 8 23.2794 8.15804 23.5607 8.43934C23.842 8.72064 24 9.10218 24 9.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" className="h-full w-full" aria-hidden>
      <path
        d="M27 3H5C4.46957 3 3.96086 3.21071 3.58579 3.58579C3.21071 3.96086 3 4.46957 3 5V27C3 27.5304 3.21071 28.0391 3.58579 28.4142C3.96086 28.7893 4.46957 29 5 29H27C27.5304 29 28.0391 28.7893 28.4142 28.4142C28.7893 28.0391 29 27.5304 29 27V5C29 4.46957 28.7893 3.96086 28.4142 3.58579C28.0391 3.21071 27.5304 3 27 3ZM27 27H5V5H27V27ZM12 14V22C12 22.2652 11.8946 22.5196 11.7071 22.7071C11.5196 22.8946 11.2652 23 11 23C10.7348 23 10.4804 22.8946 10.2929 22.7071C10.1054 22.5196 10 22.2652 10 22V14C10 13.7348 10.1054 13.4804 10.2929 13.2929C10.4804 13.1054 10.7348 13 11 13C11.2652 13 11.5196 13.1054 11.7071 13.2929C11.8946 13.4804 12 13.7348 12 14ZM23 17.5V22C23 22.2652 22.8946 22.5196 22.7071 22.7071C22.5196 22.8946 22.2652 23 22 23C21.7348 23 21.4804 22.8946 21.2929 22.7071C21.1054 22.5196 21 22.2652 21 22V17.5C21 16.837 20.7366 16.2011 20.2678 15.7322C19.7989 15.2634 19.163 15 18.5 15C17.837 15 17.2011 15.2634 16.7322 15.7322C16.2634 16.2011 16 16.837 16 17.5V22C16 22.2652 15.8946 22.5196 15.7071 22.7071C15.5196 22.8946 15.2652 23 15 23C14.7348 23 14.4804 22.8946 14.2929 22.7071C14.1054 22.5196 14 22.2652 14 22V14C14.0012 13.7551 14.0923 13.5191 14.256 13.3369C14.4197 13.1546 14.6446 13.0388 14.888 13.0114C15.1314 12.9839 15.3764 13.0468 15.5765 13.188C15.7767 13.3292 15.918 13.539 15.9738 13.7775C16.6502 13.3186 17.4389 13.0526 18.2552 13.0081C19.0714 12.9637 19.8844 13.1424 20.6067 13.5251C21.329 13.9078 21.9335 14.48 22.3551 15.1803C22.7768 15.8806 22.9997 16.6825 23 17.5ZM12.5 10.5C12.5 10.7967 12.412 11.0867 12.2472 11.3334C12.0824 11.58 11.8481 11.7723 11.574 11.8858C11.2999 11.9994 10.9983 12.0291 10.7074 11.9712C10.4164 11.9133 10.1491 11.7704 9.93934 11.5607C9.72956 11.3509 9.5867 11.0836 9.52882 10.7926C9.47094 10.5017 9.50065 10.2001 9.61418 9.92597C9.72771 9.65189 9.91997 9.41762 10.1666 9.2528C10.4133 9.08797 10.7033 9 11 9C11.3978 9 11.7794 9.15804 12.0607 9.43934C12.342 9.72064 12.5 10.1022 12.5 10.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

function AboutSlider() {
  const slides = site.aboutPage.slides;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 1300);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="relative aspect-[3/2] w-full overflow-hidden">
      {slides.map((slide, slideIndex) => (
        <Image
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          fill
          loading={slideIndex === 0 ? "eager" : "lazy"}
          sizes="(max-width: 991px) 100vw, 33vw"
          className={`object-cover transition-opacity duration-300 ease-in-out ${
            slideIndex === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}

export function AboutPage() {
  const page = site.aboutPage;
  const whyRef = useRef<HTMLElement>(null);
  const numbersRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = whyRef.current;
    const group = numbersRef.current;
    if (!section || !group) return;

    gsap.registerPlugin(ScrollTrigger);
    const numbers = gsap.utils.toArray<HTMLElement>("[data-why-number]", group);
    const points = gsap.utils.toArray<HTMLElement>("[data-why-point]", section);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktop = window.matchMedia("(min-width: 992px)");

    const context = gsap.context(() => {
      if (!desktop.matches || reduced) {
        gsap.set(numbers, { opacity: 1, x: 0 });
        return;
      }

      gsap.set(numbers, { opacity: 0, x: 50 });
      gsap.set(numbers[0], { x: -50 });

      const show = (index: number) => {
        numbers.forEach((number, numberIndex) => {
          if (numberIndex === index) {
            gsap.to(number, { opacity: 1, x: 0, duration: 0.45, ease: "power2.out", overwrite: true });
          } else if (numberIndex < index) {
            gsap.to(number, { opacity: 0, x: -50, duration: 0.45, ease: "power2.out", overwrite: true });
          } else {
            gsap.to(number, { opacity: 0, x: 50, duration: 0.45, ease: "power2.out", overwrite: true });
          }
        });
      };

      points.forEach((point, index) => {
        ScrollTrigger.create({
          trigger: point,
          start: "top 55%",
          end: "bottom 45%",
          onEnter: () => show(index),
          onEnterBack: () => show(index),
        });
      });
    }, section);

    return () => context.revert();
  }, [page.why.length]);

  return (
    <main>
      <section className={sectionClass}>
        <div className="flex flex-col items-center gap-6 min-[480px]:gap-6 min-[768px]:gap-7 min-[992px]:gap-8">
          <div className="flex flex-col items-center">
            <p className={labelClass}>{page.eyebrow}</p>
            <h1 className="text-center text-[4rem] leading-none tracking-[-0.15625rem] min-[480px]:text-[5rem] min-[768px]:text-[6.5rem] min-[768px]:tracking-[-0.1875rem] min-[992px]:text-[8rem] min-[992px]:tracking-[-0.25rem]">
              <span className="capitalize">{page.titleSans}</span>
              <br />
              <em className="font-serif italic capitalize">{page.titleSerif}</em>
            </h1>
          </div>

          <div className="flex w-full flex-col items-center gap-[0.875rem] min-[480px]:gap-[0.9rem] min-[768px]:gap-[0.95rem] min-[992px]:grid min-[992px]:grid-cols-3 min-[992px]:items-center min-[992px]:gap-4">
            <p className={`${labelClass} order-2 min-[992px]:order-1 min-[992px]:justify-self-start`}>
              {page.location}
            </p>
            <div className="order-1 w-full min-[992px]:order-2">
              <AboutSlider />
            </div>
            <p className={`${labelClass} order-3 text-right min-[992px]:justify-self-end`}>
              {page.years}
            </p>
          </div>
        </div>
      </section>

      <section className={sectionClass}>
        <div className="flex flex-col gap-[0.875rem] min-[480px]:gap-[0.9rem] min-[768px]:gap-[0.95rem] min-[992px]:grid min-[992px]:grid-cols-2 min-[992px]:items-start min-[992px]:gap-4">
          <p className={mediumLabelClass}>{page.introLabel}</p>
          <div className="flex flex-col gap-5 min-[480px]:gap-5 min-[768px]:gap-[1.375rem] min-[992px]:gap-6">
            <h2 className="text-[2rem] leading-[1.15] tracking-[-0.125rem] min-[480px]:text-[2.25rem] min-[768px]:text-[2.75rem] min-[992px]:text-[3rem] min-[992px]:tracking-[-0.1875rem]">
              {page.intro}
            </h2>
            <div className="h-[0.75rem] min-[480px]:h-[0.8rem] min-[768px]:h-[0.875rem]" />
            <p className={mediumLabelClass}>{page.awardsLabel}</p>
            <div>
              {page.awards.map((award) => (
                <a
                  key={award.title}
                  href={award.href}
                  className="group relative flex items-start justify-between gap-4 border-b border-black px-2 py-[0.65rem] text-black transition-[padding,color] duration-300 ease-in-out hover:px-4 hover:text-white min-[480px]:items-center min-[480px]:py-[0.7rem] min-[768px]:py-3 min-[992px]:px-2"
                >
                  <span className={`relative z-10 min-w-0 ${mediumLabelClass}`}>{award.title}</span>
                  <span className={`relative z-10 shrink-0 text-right ${mediumLabelClass}`}>{award.project}</span>
                  <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 z-0 h-0 bg-black transition-[height] duration-300 ease-in-out group-hover:h-full"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section ref={whyRef} className={sectionClass}>
        <div className="flex flex-col gap-[0.875rem] min-[480px]:gap-[0.9rem] min-[768px]:gap-[0.95rem] min-[992px]:grid min-[992px]:grid-cols-2 min-[992px]:items-start min-[992px]:gap-4">
          <div className="min-[992px]:sticky min-[992px]:top-[20vh]">
            <p className={mediumLabelClass}>{page.whyLabel}</p>
            <div className="h-10 min-[480px]:h-12 min-[768px]:h-14 min-[992px]:h-16" />
            <div ref={numbersRef} className="relative hidden min-[992px]:block">
              {page.why.map((item, index) => (
                <p
                  key={item.number}
                  data-why-number
                  className={`font-serif text-[20rem] leading-none tracking-[-0.46875rem] ${
                    index === 0 ? "relative" : "absolute top-0 left-0"
                  }`}
                >
                  {item.number}
                </p>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-14 min-[480px]:gap-16 min-[768px]:gap-20 min-[992px]:gap-[20rem] min-[992px]:pt-24">
            {page.why.map((item) => (
              <article
                key={item.number}
                data-why-point
                className="flex flex-col gap-[0.875rem] min-[480px]:gap-[0.9rem] min-[768px]:gap-[0.95rem] min-[992px]:gap-4"
              >
                <p className="font-serif text-[7rem] leading-none tracking-[-0.125rem] min-[480px]:text-[10rem] min-[768px]:text-[15rem] min-[768px]:tracking-[-0.46875rem] min-[992px]:hidden">
                  {item.number}
                </p>
                <h3 className="text-[2rem] leading-none font-medium tracking-[-0.09375rem] min-[480px]:text-[3rem] min-[768px]:text-[4.5rem] min-[768px]:tracking-[-0.1875rem] min-[992px]:text-[5rem] min-[992px]:tracking-[-0.25rem]">
                  {item.title}
                </h3>
                <p className={`${labelClass} font-medium`}>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section data-team className={sectionClass}>
        <div className="max-w-full min-[768px]:max-w-[40rem]">
          <p className={mediumLabelClass}>{page.teamLabel}</p>
          <div className="h-[0.875rem] min-[480px]:h-[0.9rem] min-[768px]:h-[0.95rem] min-[992px]:h-4" />
          <h3 className="font-serif text-[2.75rem] leading-none tracking-[-0.0625rem] capitalize min-[480px]:text-[3.5rem] min-[768px]:text-[4.5rem] min-[768px]:tracking-[-0.125rem] min-[992px]:text-[6rem]">
            {page.teamTitle}
          </h3>
        </div>
        <div className="h-[0.875rem] min-[480px]:h-[0.9rem] min-[768px]:h-[0.95rem] min-[992px]:h-4" />
        <div className="flex flex-col gap-12 min-[480px]:grid min-[480px]:grid-cols-2 min-[480px]:gap-x-6 min-[480px]:gap-y-16 min-[768px]:gap-x-7 min-[768px]:gap-y-[4.5rem] min-[992px]:grid-cols-4 min-[992px]:gap-x-8 min-[992px]:gap-y-20">
          {page.team.map((member) => (
            <article key={member.name} className="group relative flex flex-col gap-2">
              <div className="relative aspect-[2/2.5] overflow-hidden rounded-2xl">
                <Image
                  src={member.image}
                  alt={member.alt}
                  fill
                  sizes="(max-width: 479px) 100vw, (max-width: 991px) 50vw, 25vw"
                  className="object-cover"
                />
                <div className="absolute top-3 left-3 flex flex-col gap-[0.65rem] min-[480px]:gap-[0.7rem] min-[768px]:top-6 min-[768px]:left-6 min-[768px]:gap-3 min-[992px]:opacity-0 min-[992px]:transition-opacity min-[992px]:duration-300 min-[992px]:group-hover:opacity-100">
                  <a
                    href={instagramHref}
                    aria-label={`${member.name} on Instagram`}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white p-2 text-black transition-colors duration-300 hover:bg-black hover:text-white min-[768px]:h-11 min-[768px]:w-11"
                  >
                    <InstagramIcon />
                  </a>
                  <a
                    href={linkedinHref}
                    aria-label={`${member.name} on LinkedIn`}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white p-2 text-black transition-colors duration-300 hover:bg-black hover:text-white min-[768px]:h-11 min-[768px]:w-11"
                  >
                    <LinkedinIcon />
                  </a>
                </div>
              </div>
              <div className="h-0.5" />
              <p className={mediumLabelClass}>{member.name}</p>
              <p className="text-[1rem] leading-[1.5] font-medium tracking-[-0.03125rem] text-[#666] min-[480px]:text-[1.125rem]">
                {member.role}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
