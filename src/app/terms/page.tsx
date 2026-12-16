import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import Link from "next/link";

export const metadata = {
  title: "Website terms",
  description: "This site shares Lisa Galea’s writing, workshops and ideas about leadership, behavioural science and AI.",
  alternates: {canonical: "/terms"}
};

export default function Page() {
  return <>
    <Nav />
    <main id="main-content" tabIndex={-1} className="bg-brand-paper px-6 pb-24 pt-40 text-ink">
      <article className="mx-auto max-w-3xl space-y-8 font-body leading-relaxed">
        <p className="bauhaus-kicker">Lisa Galea · 16 December 2026</p>
        <h1 className="font-heading text-4xl sm:text-6xl">Website terms</h1>
        <p>Lisa Galea Consulting Pty Ltd (ABN 15 654 048 503) operates this website.</p>
        <p className="text-xl">This site shares Lisa Galea’s writing, workshops and ideas about leadership, behavioural science and AI.</p>
        <section><h2 className="mb-2 font-heading text-2xl">Articles and AI answers</h2><p>Use the articles, quiz and ZiggyZap for general information and reflection. AI answers can contain errors. Check anything important with Lisa or an appropriately qualified professional before acting.</p></section>
        <section><h2 className="mb-2 font-heading text-2xl">Enquiries and bookings</h2><p>An enquiry or chat does not confirm a booking, fee or date. Please contact Lisa to agree on the scope and terms of an engagement.</p></section>
        <section><h2 className="mb-2 font-heading text-2xl">Sharing the work</h2><p>You can link to the articles. Please credit the author when quoting and ask before republishing material where permission is required. Third-party work belongs to its respective owners.</p></section>
        <section><h2 className="mb-2 font-heading text-2xl">Using the site</h2><p>Respect other people’s privacy. Do not upload confidential information, use someone else’s email to request quiz results, disrupt the service or send unsolicited messages. Other sites linked here have their own policies.</p></section>
        <section><h2 className="mb-2 font-heading text-2xl">Your rights</h2><p>These website terms do not limit any rights or guarantees that cannot be excluded under Australian law. Contact Lisa with questions about the site, permissions or corrections.</p></section>
        <p>Email <a className="underline" href="mailto:curious@lisagalea.com">curious@lisagalea.com</a> or use the <Link href="/contact" className="underline">contact form</Link>.</p>
        <Link className="underline" href="/privacy">Privacy and data use</Link>
      </article>
    </main>
    <Footer />
  </>;
}
