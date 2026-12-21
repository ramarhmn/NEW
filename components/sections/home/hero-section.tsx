import { HeroShowreel } from "@/components/sections/home/hero-showreel";
import { site } from "@/lib/site";

export function HeroSection() {
  return (
    <section className="mx-auto flex w-full max-w-300 flex-col items-center px-4 pb-20 text-center sm:px-6 lg:pb-28">
      <h1 className="rise font-serif text-[2.75rem] leading-none font-normal tracking-[-0.0625rem] capitalize sm:text-[3.5rem] md:text-[4.5rem] lg:text-[6rem] lg:tracking-[-0.125rem]">
        {site.hero.title}
      </h1>
      <div className="rise mt-14 w-full sm:mt-20 lg:mt-24" style={{ animationDelay: "140ms" }}>
        <HeroShowreel />
      </div>
    </section>
  );
}
