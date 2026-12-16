import Image from "next/image";
import Link from "next/link";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/services", label: "Services" },
  { href: "/give-back", label: "Give Back" },
  { href: "/blog", label: "Thoughts" },
  { href: "/contact", label: "Contact" },
];

const legalLinks = [
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/privacy", label: "Privacy Policy" },
];

const socialLinks = [
  { href: "https://www.linkedin.com/in/lisagalea/", label: "LinkedIn" },
  { href: "https://www.instagram.com/thelisagalea/", label: "Instagram" },
  { href: "https://twitter.com/thelisagalea", label: "X" },
  { href: "https://www.youtube.com/@thelisagalea", label: "YouTube" },
];

export function Footer() {
  return (
    <footer
      className="relative overflow-hidden bg-black px-6 py-16 text-brand-paper sm:px-10 sm:py-20"
      aria-label="Site footer"
    >
      <div className="relative z-10 mx-auto max-w-7xl">
        {/* (a) Lead-in — curiosity mark + prompt */}
        <div className="mb-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <Image
            src="/images/lisa-galea-curiosity-book.png"
            alt="Lisa Galea — Curiosity book mark"
            width={88}
            height={88}
            loading="lazy"
            className="h-[72px] w-[72px] flex-none object-contain sm:h-[88px] sm:w-[88px]"
          />
          <p className="font-ui text-[14px] uppercase tracking-[0.125em] text-gold">
            Curious? What are you waiting for?
          </p>
        </div>

        {/* Footer menu links */}
        <ul className="mb-12 flex flex-wrap gap-x-6 gap-y-3" role="list">
          {footerLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="inline-flex min-h-8 items-center font-ui text-xs uppercase tracking-[0.24em] text-brand-paper transition-colors duration-200 hover:text-gold"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Content grid: Connect, Retreat, Business, Thought Garden */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* (b) Connect block */}
          <div>
            <h2 className="mb-3 font-ui text-[12px] uppercase tracking-[0.2em] text-gold">
              Connect
            </h2>
            <p className="font-ui text-sm leading-relaxed text-brand-paper">
              Lisa Galea Consulting Pty Ltd
            </p>
            <p className="font-ui text-sm leading-relaxed text-brand-paper">
              ABN 15 654 048 503
            </p>
            <a
              href="mailto:curious@lisagalea.com"
              className="font-ui text-sm leading-relaxed text-brand-paper underline underline-offset-4 transition-colors duration-200 hover:text-gold"
            >
              curious@lisagalea.com
            </a>
          </div>

          {/* (c) Retreat block */}
          <div>
            <h2 className="mb-3 font-ui text-[12px] uppercase tracking-[0.2em] text-gold">
              Retreat
            </h2>
            <a
              href="https://sanctuaryinthepocket.com.au/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui text-sm leading-relaxed text-brand-paper transition-colors duration-200 hover:text-gold"
            >
              Sanctuary in the Pocket, Byron Hinterland, NSW
            </a>
            <p className="mt-2 font-ui text-sm leading-relaxed text-brand-paper/70">
              Based in Australia | Available globally
            </p>
          </div>

          {/* (d) Woman Owned Business line */}
          <div>
            <h2 className="mb-3 font-ui text-[12px] uppercase tracking-[0.2em] text-gold">
              About the business
            </h2>
            <p className="font-ui text-sm leading-relaxed text-brand-paper">
              Woman Owned Business
            </p>
            <p className="font-ui text-sm leading-relaxed text-brand-paper">
              Leading with Care & Curiosity
            </p>
            <p className="font-ui text-sm leading-relaxed text-brand-paper">
              Creative Leadership
            </p>
          </div>

          <div>
            <h2 className="mb-3 font-ui text-[12px] uppercase tracking-[0.2em] text-gold">
              Thought Garden
            </h2>
            <p className="mb-4 font-ui text-sm leading-relaxed text-brand-paper/80">
              What changes when you bring AI into a team? Explore my notes on leadership, behaviour and creative work.
            </p>
            <Link className="inline-flex min-h-11 items-center font-ui text-sm text-brand-paper underline underline-offset-4 hover:text-gold" href="/blog">
              Read my articles
            </Link>
          </div>
        </div>

        {/* (e) Follow block */}
        <div className="mt-12">
          <h2 className="mb-4 font-ui text-[12px] uppercase tracking-[0.2em] text-gold">
            Follow
          </h2>
          <div className="flex flex-wrap gap-6">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Follow on ${s.label}`}
                className="inline-flex min-h-8 items-center font-ui text-xs uppercase tracking-[0.24em] text-brand-paper transition-colors duration-200 hover:text-gold"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div className="bauhaus-rule mt-10" />
      </div>

      {/* Legal bottom bar */}
      <div className="relative z-10 mx-auto mt-8 max-w-7xl grid gap-4 border-t border-brand-paper/15 pt-6 lg:grid-cols-[1fr_auto] sm:items-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-paper/80">
          Lisa Galea Consulting Pty Ltd © {new Date().getFullYear()} - ABN 15 654 048 503
        </p>
        {/* (g) Terms & Privacy links */}
        <ul className="flex flex-wrap gap-x-5 gap-y-2 pr-14" role="list">
          {legalLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="inline-flex min-h-8 items-center font-ui text-xs uppercase tracking-[0.22em] text-brand-paper/80 transition-colors duration-200 hover:text-gold"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
