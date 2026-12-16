import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import Link from "next/link";

export const metadata = {
  title: "Privacy and data use",
  description: "You can read every article and take the quiz without sharing your name or email address.",
  alternates: {canonical: "/privacy"}
};

export default function Page() {
  const delivery = process.env.MAIL_DOMAIN_VERIFIED === "true";
  return <>
    <Nav />
    <main id="main-content" tabIndex={-1} className="bg-brand-paper px-6 pb-24 pt-40 text-ink">
      <article className="mx-auto max-w-3xl space-y-8 font-body leading-relaxed">
        <p className="bauhaus-kicker">Lisa Galea · 16 December 2026</p>
        <h1 className="font-heading text-4xl sm:text-6xl">Privacy and data use</h1>
        <p>Lisa Galea Consulting Pty Ltd (ABN 15 654 048 503) operates this website.</p>
        <p className="text-xl">You can read every article and take the quiz without sharing your name or email address.</p>
        <section><h2 className="mb-2 font-heading text-2xl">Contacting Lisa</h2><p>{delivery ? "The contact form sends your enquiry via Resend." : "The enquiry form prepares a draft on your device. You choose whether to send it from your email app."} When you send it, Lisa receives your name, reply address, message and any optional company, location or interest details you enter. The information is used to answer your enquiry and follow up on work you request. It does not subscribe you to marketing.</p></section>
        <section><h2 className="mb-2 font-heading text-2xl">Chatting with ZiggyZap</h2><p>ZiggyZap is an AI guide. Sending a question shares it and recent conversation history with OpenRouter and its AI model provider to generate a reply. Keep personal, client and confidential details out of chat. You can use the articles or contact Lisa directly instead. The widget keeps conversation history in the current page session. Reload the page to clear the visible chat.</p></section>
        <section><h2 className="mb-2 font-heading text-2xl">Using your voice</h2><p>Dictation is optional. If you allow microphone access, your browser may send audio to its speech recognition service. Review the transcript before pressing Send. You can type instead.</p></section>
        <section><h2 className="mb-2 font-heading text-2xl">Quiz results</h2><p>Your browser scores the quiz. You can download your results and explanations on your device without sharing an email address or sending your answers to an AI provider. {delivery && "If you request email delivery, the site receives your email and answers to calculate your result and sends the score and notes via Resend."}</p></section>
        <section><h2 className="mb-2 font-heading text-2xl">Hosting and processing</h2><p>Vercel serves the site. The site uses IP addresses to limit repeated requests. Hosting and font services such as Adobe Fonts may receive technical information including your IP address, browser and page requests. Providers may process information outside Australia, including in the United States. The exact locations and retention periods depend on the provider and service.</p></section>
        <section><h2 className="mb-2 font-heading text-2xl">Access, corrections and complaints</h2><p>To ask what personal information is held about you, request a correction or deletion, or raise a privacy concern, contact Lisa below. Include enough detail to identify the enquiry, without sending sensitive documents. Lisa may need to confirm your identity to investigate and respond.</p></section>
        <p>Email <a className="underline" href="mailto:curious@lisagalea.com">curious@lisagalea.com</a> or use the <Link href="/contact" className="underline">contact form</Link>.</p>
        <Link className="underline" href="/terms">Website terms</Link>
      </article>
    </main>
    <Footer />
  </>;
}
