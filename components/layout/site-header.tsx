"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { WavyUnderline } from "@/components/ui/wavy-underline";
import { contactLink, navItems, site } from "@/lib/site";

type NavLinkProps = {
  href: string;
  label: string;
  active?: boolean;
  wide?: boolean;
  className?: string;
  onNavigate?: () => void;
};

function NavLink({
  href,
  label,
  active = false,
  wide = false,
  className = "",
  onNavigate,
}: NavLinkProps) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      onClick={onNavigate}
      className={`group relative inline-flex items-center leading-none font-medium tracking-[-0.0625rem] capitalize ${
        active ? "font-semibold" : ""
      } ${className}`}
    >
      {label}
      <WavyUnderline active={active} wide={wide} />
    </Link>
  );
}

function MenuIcon() {
  return (
    <span className="relative block h-6 w-6" aria-hidden>
      <span className="absolute top-1/2 left-0 h-px w-6 -translate-y-1/2 bg-current" />
      <span className="absolute top-0 left-1/2 h-6 w-px -translate-x-1/2 bg-current" />
    </span>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="relative z-50 px-5 py-5 sm:px-8">
      <div className="grid grid-cols-[1fr_auto] items-center lg:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/"
          className="justify-self-start text-[1.75rem] leading-none font-medium tracking-[-0.125rem] lg:text-[2rem]"
        >
          {site.name}
        </Link>

        <nav className="hidden items-center lg:flex" aria-label="Primary">
          {navItems.map((item, index) => {
            const active = item.href === pathname;
            return (
              <span key={item.href} className="flex items-center">
                <NavLink
                  href={item.href}
                  label={item.label}
                  active={active}
                  className="text-[1.5rem]"
                />
                {index < navItems.length - 1 ? (
                  <span className="mx-1.5 text-[1.5rem] leading-none font-medium" aria-hidden>
                    ,
                  </span>
                ) : null}
              </span>
            );
          })}
        </nav>

        <div className="justify-self-end">
          <NavLink
            href={contactLink.href}
            label={contactLink.label}
            wide
            className="hidden text-[1.5rem] lg:inline-flex"
          />
          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <MenuIcon />
          </button>
        </div>
      </div>

      {open ? (
        <div className="fixed inset-0 z-50 flex flex-col bg-[#f6f6f6] px-6 py-6 lg:hidden">
          <div className="flex items-center justify-between">
            <p className="text-[1.75rem] leading-none font-medium tracking-[-0.125rem]">
              {site.name}
            </p>
            <button
              type="button"
              className="flex h-8 w-8 items-center justify-center"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              <MenuIcon />
            </button>
          </div>
          <nav className="mt-16 flex flex-1 flex-col items-start gap-7" aria-label="Mobile">
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                label={item.label}
                active={item.href === pathname}
                onNavigate={() => setOpen(false)}
                className="text-[2rem]"
              />
            ))}
            <NavLink
              href={contactLink.href}
              label={contactLink.label}
              wide
              onNavigate={() => setOpen(false)}
              className="text-[2rem]"
            />
          </nav>
        </div>
      ) : null}
    </header>
  );
}
