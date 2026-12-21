import Image from "next/image";
import { site } from "@/lib/site";

const headingClass =
  "font-serif text-[2.75rem] leading-none font-normal tracking-[-0.0625rem] capitalize sm:text-[3.5rem] md:text-[4.5rem] lg:text-[6rem] lg:tracking-[-0.125rem]";

const stickyTop = ["top-32 lg:top-56", "top-40 lg:top-72", "top-48 lg:top-[22rem]"];
const stickyLayer = ["z-20", "z-30", "z-40"];

export function ServicesSection() {
  return (
    <section id="services" className="bg-white px-8 pt-20 pb-40" aria-label="Services">
      <div className="sticky top-8 z-10 bg-white lg:top-16">
        <h2 className={headingClass}>{site.services.title}</h2>
      </div>
      <div className="h-10 lg:h-16" />

      <div className="flex flex-col gap-12">
        {site.services.items.map((service, index) => (
          <article
            key={service.number}
            className={`sticky grid grid-cols-1 gap-6 border-t border-[#ccc] bg-white pt-6 lg:grid-cols-4 ${stickyTop[index]} ${stickyLayer[index]}`}
          >
            <div className="relative aspect-2/1.5 overflow-hidden lg:aspect-[2/2.3]">
              <Image
                src={service.image}
                alt={service.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 25vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col gap-6 lg:col-span-3 lg:grid lg:grid-cols-[0.5fr_1fr_0.75fr] lg:gap-4">
              <p className="text-[2rem] leading-[1.15] font-medium tracking-[-0.078rem] lg:tracking-[-0.125rem]">
                {service.number}
              </p>
              <h3 className="text-[2rem] leading-[1.15] font-medium tracking-[-0.078rem] lg:tracking-[-0.125rem]">
                {service.title}
              </h3>
              <ul>
                {service.points.map((point, pointIndex) => {
                  const emphasized = service.emphasizeAll || pointIndex === 0;
                  const isFirst = pointIndex === 0;
                  const isLast = pointIndex === service.points.length - 1;
                  return (
                    <li
                      key={point}
                      className={`border-[#ccc] py-2 text-base leading-normal tracking-[-0.03125rem] sm:text-[1.125rem] ${
                        emphasized ? "font-medium" : "font-normal"
                      } ${isFirst ? "border-t-0" : "border-t"} ${isLast ? "border-b" : ""}`}
                    >
                      {point}
                    </li>
                  );
                })}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
