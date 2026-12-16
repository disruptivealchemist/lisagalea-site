"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

type SubItem = {
  href: string;
  label: string;
  external?: boolean;
};

type NavItem = {
  href: string;
  label: string;
  external?: boolean;
  submenu?: SubItem[];
};

const navLinks: NavItem[] = [
  { href: "/", label: "Home" },
  {
    href: "/about",
    label: "About",
    submenu: [{ href: "/give-back", label: "Give Back" }],
  },
  { href: "/testimonials", label: "Testimonials" },
  {
    href: "/services",
    label: "Services",
    submenu: [
      {
        href: "https://sanctuaryinthepocket.com.au/",
        label: "Retreat Byron Bay",
        external: true,
      },
    ],
  },
  { href: "https://aimegos.com/", label: "AI Tools & Training", external: true },
  {
    href: "/blog",
    label: "Thoughts",
    submenu: [
      {
        href: "/blog/goal-setting-chris-do",
        label: "Chris Do Goal Setting",
      },
    ],
  },
  { href: "/contact", label: "Contact" },
];

// Reused in the dark top strip above the main bar. Same URLs as Footer.tsx.
const socialLinks = [
  { href: "https://www.linkedin.com/in/lisagalea/", label: "LinkedIn" },
  { href: "https://www.instagram.com/thelisagalea/", label: "Instagram" },
  { href: "https://twitter.com/thelisagalea", label: "X" },
  { href: "https://www.youtube.com/@thelisagalea", label: "YouTube" },
];

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function linkClassName(active: boolean): string {
  return [
    "inline-flex min-h-11 items-center font-ui font-bold text-sm uppercase tracking-[0.08em] transition-colors duration-200",
    active ? "text-red-accent underline underline-offset-4" : "text-nav-ink hover:text-red-accent",
  ].join(" ");
}

export function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const menuToggle = useRef<HTMLButtonElement>(null);
  const submenuToggle = useRef<HTMLButtonElement>(null);

  function closeMenus() {
    setMobileOpen(false);
    setOpenIndex(null);
  }

  useEffect(() => {
    if (!mobileOpen && openIndex === null) return;
    function outside(event: Event) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) closeMenus();
    }
    const desktop = window.matchMedia("(min-width: 80rem)");
    desktop.addEventListener("change", closeMenus);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      desktop.removeEventListener("change", closeMenus);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [mobileOpen, openIndex]);

  return (
    <header
      ref={header}
      className={`fixed top-0 inset-x-0 ${mobileOpen ? "z-[9500]" : "z-50"}`}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || (!mobileOpen && openIndex === null)) return;
        event.preventDefault();
        (mobileOpen ? menuToggle : submenuToggle).current?.focus();
        closeMenus();
      }}
    >
      {/* (1) Thin dark top strip — social "Follow" links */}
      <div className="flex h-[30px] items-center justify-center gap-3 bg-ink px-2 text-brand-paper sm:gap-7 sm:justify-end sm:px-8">
        <span className="hidden font-ui text-[11px] uppercase tracking-[0.2em] text-brand-paper/80 sm:inline">
          Follow
        </span>
        {socialLinks.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-6 min-w-6 items-center justify-center font-ui text-[11px] uppercase tracking-[0.08em] text-brand-paper/90 transition-colors duration-200 hover:text-gold"
          >
            {s.label}
          </a>
        ))}
      </div>

      {/* (2) Main bar — logo left, menu centered, white bg, subtle shadow */}
      <div className="bg-white shadow-[0px_12px_18px_-6px_rgba(0,0,0,0.1)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <nav
            className="flex min-h-14 items-center"
            aria-label="Main navigation"
          >
            {/* Logo (left) */}
            <Link
              href="/"
              onClick={closeMenus}
              className="flex items-center leading-none text-brand-black"
              aria-label="Lisa Galea — Home"
            >
              <Image
                src="/images/logo.png"
                alt="Lisa Galea logo"
                width={200}
                height={80}
                priority
                className="h-auto w-[75px] sm:w-[95px]"
              />
            </Link>

            {/* Desktop menu (centered) */}
            <ul
              className="hidden flex-1 items-center justify-center gap-5 xl:flex"
              role="list"
            >
              {navLinks.map((link, i) => {
                const active = !link.external && isActive(pathname, link.href);
                const hasSub = !!link.submenu;
                const open = openIndex === i;
                return (
                  <li
                    key={link.href}
                    className="relative flex items-center"
                    onBlur={(e) => {
                      if (
                        hasSub &&
                        !e.currentTarget.contains(e.relatedTarget as Node)
                      ) {
                        setOpenIndex(null);
                      }
                    }}
                  >
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClassName(false)}
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className={linkClassName(active)}
                        onClick={closeMenus}
                        aria-current={active ? "page" : undefined}
                      >
                        {link.label}
                      </Link>
                    )}

                    {hasSub && (
                      <button
                        type="button"
                        ref={open ? submenuToggle : undefined}
                        aria-label={`${link.label} submenu`}
                        aria-expanded={open}
                        aria-controls={open ? `submenu-${i}` : undefined}
                        onClick={() => setOpenIndex(open ? null : i)}
                        className="grid h-11 w-8 cursor-pointer place-items-center text-nav-ink hover:text-red-accent"
                      >
                        <span aria-hidden="true" className={`size-2 border-r-2 border-b-2 ${open ? "-rotate-[135deg]" : "rotate-45"}`} />
                      </button>
                    )}
                    {hasSub && open && (
                      <ul
                        className="absolute left-1/2 top-full z-50 mt-2 -translate-x-1/2 min-w-[200px] rounded-md border border-brand-black/10 bg-white py-2 shadow-[0px_12px_18px_-6px_rgba(0,0,0,0.15)]"
                        id={`submenu-${i}`}
                      >
                        {link.submenu!.map((sub) => (
                          <li key={sub.href}>
                            {sub.external ? (
                              <a
                                href={sub.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={closeMenus}
                                className="flex min-h-11 items-center whitespace-nowrap px-4 py-2 font-ui text-[13px] uppercase tracking-[0.12em] text-ink transition-colors duration-200 hover:text-red-accent"
                              >
                                {sub.label}
                              </a>
                            ) : (
                              <Link
                                href={sub.href}
                                onClick={closeMenus}
                                className="flex min-h-11 items-center whitespace-nowrap px-4 py-2 font-ui text-[13px] uppercase tracking-[0.12em] text-ink transition-colors duration-200 hover:text-red-accent"
                              >
                                {sub.label}
                              </Link>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>

            {/* Mobile hamburger */}
            <button
              ref={menuToggle}
              type="button"
              className="ml-auto flex size-11 flex-col items-center justify-center gap-1.5 xl:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-controls={mobileOpen ? "mobile-menu" : undefined}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              <span
                className={`block h-0.5 w-6 bg-brand-black transition-transform duration-200 ${mobileOpen ? "translate-y-2 rotate-45" : ""}`}
              />
              <span
                className={`block h-0.5 w-6 bg-brand-black transition-opacity duration-200 ${mobileOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`block h-0.5 w-6 bg-brand-black transition-transform duration-200 ${mobileOpen ? "-translate-y-2 -rotate-45" : ""}`}
              />
            </button>
          </nav>

          {/* Mobile menu */}
          {mobileOpen && (
            <nav
              aria-label="Mobile navigation"
              id="mobile-menu"
              className="max-h-[calc(100dvh-86px)] overflow-y-auto overscroll-contain border-t border-brand-black/10 bg-white px-4 py-4 shadow-lg xl:hidden"
            >
              <ul className="flex flex-col gap-1" role="list">
                {navLinks.map((link) => {
                  const active =
                    !link.external && isActive(pathname, link.href);
                  return (
                    <li key={link.href} className="flex flex-col gap-1">
                      {link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setMobileOpen(false)}
                          className={linkClassName(false)}
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          onClick={() => setMobileOpen(false)}
                          className={linkClassName(active)}
                          aria-current={active ? "page" : undefined}
                        >
                          {link.label}
                        </Link>
                      )}
                      {link.submenu && (
                        <ul
                          className="ml-3 flex flex-col gap-1 border-l border-brand-black/10 pl-3"
                          role="list"
                        >
                          {link.submenu.map((sub) => (
                            <li key={sub.href}>
                              {sub.external ? (
                                <a
                                  href={sub.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={() => setMobileOpen(false)}
                                  className="flex min-h-11 items-center font-ui text-[13px] uppercase tracking-[0.12em] text-ink transition-colors duration-200 hover:text-red-accent"
                                >
                                  {sub.label}
                                </a>
                              ) : (
                                <Link
                                  href={sub.href}
                                  onClick={() => setMobileOpen(false)}
                                  className="flex min-h-11 items-center font-ui text-[13px] uppercase tracking-[0.12em] text-ink transition-colors duration-200 hover:text-red-accent"
                                >
                                  {sub.label}
                                </Link>
                              )}
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
