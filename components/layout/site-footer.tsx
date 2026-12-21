"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { WavyUnderline } from "@/components/ui/wavy-underline";
import {
  contactLink,
  footerUtilities,
  navItems,
  site,
  socialLinks,
} from "@/lib/site";

function FooterUnderline({ active = false }: { active?: boolean }) {
  return (
    <span
      aria-hidden
      className={`h-1 bg-black transition-[width] duration-[400ms] ease-in-out ${
        active ? "w-full" : "w-0 group-hover:w-full"
      }`}
    />
  );
}

function SocialArrow() {
  return (
    <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4 shrink-0" aria-hidden>
      <path
        d="M12.75 4V10.5C12.75 10.6989 12.671 10.8897 12.5303 11.0303C12.3896 11.171 12.1989 11.25 12 11.25C11.8011 11.25 11.6103 11.171 11.4696 11.0303C11.329 10.8897 11.25 10.6989 11.25 10.5V5.8125L4.5306 12.5306C4.3897 12.6715 4.19861 12.7507 3.99935 12.7507C3.80009 12.7507 3.60899 12.6715 3.4681 12.5306C3.3272 12.3897 3.24805 12.1986 3.24805 11.9994C3.24805 11.8001 3.3272 11.609 3.4681 11.4681L10.1875 4.75H5.49997C5.30106 4.75 5.11029 4.67098 4.96964 4.53033C4.82899 4.38968 4.74997 4.19891 4.74997 4C4.74997 3.80109 4.82899 3.61032 4.96964 3.46967C5.11029 3.32902 5.30106 3.25 5.49997 3.25H12C12.1989 3.25 12.3896 3.32902 12.5303 3.46967C12.671 3.61032 12.75 3.80109 12.75 4Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function SiteFooter() {
  const pathname = usePathname();

  return (
    <footer className="bg-white px-4 pb-6 text-black min-[480px]:pb-8 min-[992px]:px-8">
      <div className="grid grid-cols-2 gap-7 border-t border-[#ccc] min-[768px]:gap-9 min-[992px]:grid-cols-4 min-[992px]:gap-10">
        <div className="col-span-2 h-6 min-[768px]:h-7 min-[992px]:col-span-4 min-[992px]:h-8" />

        <Link
          href="/"
          className="col-span-2 text-[1.75rem] leading-none font-medium tracking-[-0.125rem] min-[768px]:text-[2.25rem] min-[992px]:col-span-1 min-[992px]:text-[2.5rem]"
        >
          {site.name}
        </Link>

        <nav className="flex flex-col items-start gap-1" aria-label="Footer">
          {navItems.map((item) => {
            const active = item.href === pathname;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className="group flex flex-col items-end text-[2rem] leading-[1.15] font-semibold tracking-[-0.0625rem] capitalize hover:items-start min-[480px]:text-[1.75rem] min-[768px]:text-[2.25rem] min-[992px]:text-[3rem] min-[992px]:tracking-[-0.078125rem]"
              >
                {item.label}
                <FooterUnderline active={active} />
              </Link>
            );
          })}
        </nav>

        <div className="hidden min-[992px]:block" />

        <div className="flex flex-col items-start">
          <p className="text-[1.125rem] leading-none font-medium tracking-[-0.0625rem] uppercase min-[768px]:text-[1.25rem]">
            Socials
          </p>
          <div className="h-3 min-[768px]:h-3.5" />
          {socialLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-between border-t border-[#ccc] py-2 text-[1rem] leading-[1.15] font-medium tracking-[-0.015625rem] capitalize transition-all duration-300 hover:bg-black hover:px-3 hover:text-white min-[480px]:text-[1.125rem]"
            >
              {item.label}
              <SocialArrow />
            </a>
          ))}
        </div>

        <div className="col-span-2 h-6 min-[768px]:h-7 min-[992px]:col-span-4 min-[992px]:h-0" />

        <div className="hidden min-[992px]:block" />

        <Link
          href={contactLink.href}
          className="group col-span-2 flex w-max max-w-full flex-col items-end justify-self-start hover:items-start min-[992px]:col-span-3"
        >
          <span className="font-serif text-[20.75vw] leading-none font-medium tracking-[-0.15rem] capitalize min-[480px]:tracking-[-0.175rem] min-[768px]:text-[15vw] min-[768px]:tracking-[-0.35rem] min-[992px]:tracking-[-0.75rem]">
            <span className="font-sans tracking-[-0.125rem] min-[992px]:tracking-[-0.1875rem]">
              let&apos;s{" "}
            </span>
            <em className="italic tracking-[-0.5vw]">talk</em>
          </span>
          <FooterUnderline />
        </Link>
      </div>

      <div className="h-6 min-[768px]:h-7 min-[992px]:h-8" />

      <div className="grid grid-cols-1 gap-4 text-[1rem] leading-normal min-[480px]:text-[1.125rem] min-[992px]:grid-cols-4 min-[992px]:items-center min-[992px]:gap-4">
        <p className="order-2 min-[992px]:order-0">
          @ 2026 {site.name}
        </p>
        <nav
          className="order-1 flex flex-wrap gap-x-4 gap-y-3 min-[992px]:order-0 min-[992px]:col-span-2 min-[992px]:gap-x-4"
          aria-label="Footer utilities"
        >
          {footerUtilities.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative text-[1rem] leading-[1.15] font-medium tracking-[-0.015625rem] whitespace-nowrap capitalize min-[480px]:text-[1.125rem]"
            >
              {item.label}
              <WavyUnderline wide />
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
