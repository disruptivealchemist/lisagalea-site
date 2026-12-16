import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ZiggyOpenButton } from "@/components/ZiggyOpenButton";
import { getHomeContent } from "@/lib/cms/adapter";
import { posts } from "@/lib/data/posts";

const content = getHomeContent();

const testimonialPortraits: Record<string, string> = {
  "James Emery": "/images/people/james-emery.jpg",
  "Chris Do": "/images/people/chris-do.jpg",
};

export const metadata: Metadata = {
  title: { absolute: content.meta.title },
  description: content.meta.description,
  alternates: { canonical: content.meta.canonical },
};

export default function Home() {
  const { hero, socialProof, ziggyZap, chooseAdventure, authority, finalCta } = content;
  return (
    <>
      <Nav />

      <main id="main-content" tabIndex={-1} className="overflow-hidden bg-brand-paper pt-[86px]">

        {/* ── HERO ─────────────────────────────────────────────────────────── */}
        <section className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-10 md:grid-cols-[1.28fr_1fr] lg:gap-14 lg:px-10 lg:py-16">
          <div>
            <p className="bauhaus-kicker text-gold">{hero.kicker}</p>
            <h1 className="my-6 font-display text-[clamp(2.65rem,5.9vw,5.6rem)] leading-[0.99] tracking-[-0.04em] text-brand-black">
              {hero.heading.split(". ").map(line => <span className="block" key={line}>{line.endsWith(".") ? line : line+"."}</span>)}
            </h1>
            <h2 className="max-w-lg font-heading text-xl leading-tight text-brand-black sm:text-2xl">{hero.subheadline}</h2>
            {hero.body.map((para, i) => (
              <p key={i} className="mt-4 max-w-xl pr-8 font-body text-base leading-relaxed text-ink/80 sm:pr-0 sm:text-lg">{para}</p>
            ))}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <ZiggyOpenButton label="Ask ZiggyZap" />
              <Link href={hero.primaryCta.href} className="font-ui text-sm font-bold underline underline-offset-4">{hero.primaryCta.label} →</Link>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-lg">
            <div aria-hidden="true" className="absolute inset-0 translate-x-2 translate-y-3 rounded-full bg-gold" />
            <Image src="/images/lisa-galea-about-colour.jpg" alt="Lisa Galea in the garden" width={550} height={550}
              priority sizes="(min-width: 768px) 40vw, 90vw" className="relative aspect-square w-full rounded-full object-cover" />
            <Link href={hero.secondaryCta.href} className="btn bottom-3 left-0" style={{position:"absolute"}}>{hero.secondaryCta.label} ↗</Link>
          </div>
        </section>

        <section className="border-y border-brand-black/10 bg-brand-paper py-14" aria-labelledby="thought-garden">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <h2 id="thought-garden" className="font-display text-4xl text-brand-black mb-8">From the Thought Garden</h2>
            <div className="grid gap-8 md:grid-cols-3">
              {["sai-learning", "rethinking-risk", "why-behaviour-is-changeable"].map((slug) => {
                const post = posts.find((item) => item.slug === slug);
                if (!post) return null;
                return (
                  <article key={post.slug}>
                    <Link href={`/blog/${post.slug}`} className="group block">
                      <div className="relative aspect-[16/9] overflow-hidden rounded-[20px]">
                        <Image src={post.image} alt={post.imageAlt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                      </div>
                      <p className="bauhaus-kicker text-ink/75 mt-5">{post.category}</p>
                      <h3 className="mt-3 font-heading text-xl leading-tight text-brand-black group-hover:underline">{post.title}</h3>
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── ZIGGYZAP SHOWCASE ────────────────────────────────────────────── */}
        <section className="bg-brand-black py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="mb-12 text-center">
              <div className="mx-auto mb-6 h-24 w-24 rounded-full bg-brand-black border-2 border-gold/40 flex items-center justify-center">
                <span className="font-display text-4xl text-gold">⚡</span>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-brand-paper/70">
                ZiggyZap // AI Concierge
              </p>
              <h2 className="mt-4 font-heading text-[2.2rem] uppercase leading-[0.9] tracking-[-0.05em] text-brand-paper sm:text-[3rem]">
                {ziggyZap.heading}
              </h2>
              <p className="mx-auto mt-4 max-w-2xl font-body text-base leading-relaxed text-brand-paper/65 sm:text-lg">
                {ziggyZap.subheading}
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3 mb-10">
              {ziggyZap.cards.map((card, i) => (
                <div
                  key={card.number}
                  className={`rounded-[28px] border p-8 ${
                    i === 1
                      ? 'border-gold/30 bg-gold/10'
                      : 'border-gold/20 bg-brand-paper/5'
                  }`}
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-brand-paper/60">
                    {card.number}
                  </p>
                  <h3 className="mt-3 font-heading text-[1.4rem] uppercase leading-[0.95] tracking-[-0.04em] text-brand-paper">
                    {card.heading}
                  </h3>
                  <p className="mt-3 font-body text-sm leading-relaxed text-brand-paper/65">
                    {card.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="text-center pt-8">
              <ZiggyOpenButton />
              <p className="mt-4 font-mono text-sm text-brand-paper/85">
                {ziggyZap.note}
              </p>
            </div>
          </div>
        </section>

        {/* ── SOCIAL PROOF ─────────────────────────────────────────────────── */}
        <section id="testimonials" className="bg-canvas py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <p className="bauhaus-kicker text-ink/55 mb-12">{socialProof.heading}</p>

            {/* Testimonials */}
            <div className="grid gap-6 md:grid-cols-2">
              {socialProof.testimonials.map((testimonial) => (
                <blockquote
                  key={testimonial.name}
                  className="rounded-[28px] bg-brand-paper p-8 sm:p-10"
                >
                  <p className="text-ink text-lg tracking-widest mb-4">
                    {'★'.repeat(testimonial.stars)}
                  </p>
                  <p className="bauhaus-kicker text-gold mb-3">{testimonial.title}</p>
                  <p className="font-body text-base text-ink/80 leading-relaxed mb-6">
                    &quot;{testimonial.quote}&quot;
                  </p>
                  <footer className="flex items-center gap-4">
                    {testimonialPortraits[testimonial.name] && (
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-grey-light">
                        <Image
                          src={testimonialPortraits[testimonial.name]}
                          alt={`Portrait of ${testimonial.name}`}
                          fill
                          className="object-cover"
                          sizes="56px"
                        />
                      </div>
                    )}
                    <div>
                      <p className="font-ui text-[11px] uppercase tracking-[0.22em] text-brand-black">
                        {testimonial.name}
                      </p>
                      <p className="font-ui text-[10px] uppercase tracking-[0.18em] text-ink/50 mt-1">
                        {testimonial.role}
                      </p>
                    </div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* ── PLAY ─────────────────────────────────────────── */}
        <section
          className="relative overflow-hidden bg-brand-black py-24 sm:py-32"
          style={{
            backgroundImage: "url('/images/lisa-galea-hero-joy.jpg')",
            backgroundPosition: "center",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div
            className="absolute inset-0"
            style={{
              backgroundColor: "rgba(20,20,20,0.72)",
            }}
          />
          <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
            <p className="font-display text-[2rem] leading-tight tracking-[-0.02em] text-brand-paper sm:text-[2.8rem]">
              Enjoy life. It&rsquo;s not a dress rehearsal.
            </p>
            <p className="mt-6 font-ui text-[11px] uppercase tracking-[0.3em] text-gold">
              The art and science of play
            </p>
          </div>
        </section>

        {/* ── CHOOSE YOUR ADVENTURE ────────────────────────────────────────── */}
        <section className="relative overflow-hidden bg-brand-paper py-16 sm:py-24">
          <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
            <div className="mb-10 text-center">
              <p className="bauhaus-kicker text-ink/55">{chooseAdventure.kicker}</p>
              <h2 className="mt-3 font-heading text-[15pt] uppercase leading-[0.9] tracking-[-0.05em] text-brand-black sm:text-[18pt]">
                {chooseAdventure.heading}
              </h2>
              <p className="mx-auto mt-4 max-w-2xl font-body text-base leading-relaxed text-ink/75 sm:text-lg">
                {chooseAdventure.body}
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
              {chooseAdventure.services.map((service) => (
                <article key={service.tag} className="overflow-hidden rounded-[28px] bg-brand-paper">
                  {service.image && (
                    <div className="relative h-52 w-full sm:h-56">
                      <Image
                        src={service.image.src}
                        alt={service.image.alt}
                        fill
                        className="object-cover"
                        sizes="(min-width: 1024px) 33vw, 100vw"
                      />
                    </div>
                  )}
                  <div className="p-6 sm:p-7">
                    <span className="text-3xl block mb-4">{service.icon}</span>
                    <p className="text-[12px] uppercase tracking-[0.2em] font-mono text-ink/75">
                      {service.tag}
                    </p>
                    <h3 className="mt-4 font-heading text-[1.5rem] leading-[1.2] tracking-[-0.02em] text-brand-black whitespace-pre-line">
                      {service.heading}
                    </h3>
                    <p className="mt-4 font-body text-base leading-relaxed text-ink/72">
                      {service.body}
                    </p>
                    <div className="mt-6">
                      <Link href={service.cta.href} className="btn self-start">
                        {service.cta.label}
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-12 text-center">
              <a
                href="https://sanctuaryinthepocket.com.au/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-filled"
              >
                Visit Sanctuary in the Pocket
              </a>
            </div>
          </div>
        </section>

        {/* ── AUTHORITY ────────────────────────────────────────────────────── */}
        <section className="bg-brand-paper py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[28px] bg-grey-light">
                <Image
                  src="/images/lisa-galea-about.jpg"
                  alt="Lisa Galea — founder portrait"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 30vw, 80vw"
                />
              </div>
              <div className="max-w-4xl">
                <p className="bauhaus-kicker text-gold mb-6">{authority.kicker}</p>
                <h2 className="font-display text-[2.8rem] leading-tight tracking-[-0.02em] text-brand-black sm:text-[4rem] mb-8">
                  {authority.heading}
                </h2>
                {authority.body.map((para, i) => (
                  <p key={i} className={`font-body text-lg leading-relaxed text-ink/75 mb-4 ${i === 0 ? 'font-heading text-2xl tracking-[-0.02em] text-brand-black' : ''}`}>
                    {para}
                  </p>
                ))}
                <div className="mt-8">
                  <p className="font-ui text-[11px] uppercase tracking-[0.22em] text-brand-black">
                    Lisa Galea
                  </p>
                  <p className="font-ui text-[10px] uppercase tracking-[0.18em] text-ink/50 mt-1">
                    Disruptive Alchemist aka Miss Messy
                  </p>
                </div>
                <div className="mt-8">
                  <Link href="/about" className="btn btn-filled">
                    More About Me
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── FINAL CTA ────────────────────────────────────────────────────── */}
        <section className="bg-brand-black py-20 sm:py-28">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <p className="bauhaus-kicker text-brand-paper/60 mb-6">{finalCta.kicker}</p>
            <h2 className="font-display text-[3rem] leading-tight tracking-[-0.02em] text-brand-paper sm:text-[4.5rem] mb-10">
              {finalCta.heading}
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={finalCta.primaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-filled"
              >
                {finalCta.primaryCta.label}
              </a>
              <Link href={finalCta.secondaryCta.href} className="btn btn-ghost">
                {finalCta.secondaryCta.label}
              </Link>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
