import type { ServicesContent } from "@/lib/cms/types";

export const servicesContent: ServicesContent = {
  meta: {
    title: "Services",
    description:
      "Explore leadership coaching, AI workshops, keynotes and team offsites with Lisa Galea in the Byron Bay hinterland or online.",
    canonical: "/services",
  },

  hero: {
    kicker: "Work with Lisa",
    heading: "What keeps coming up in meetings?",
    subtitle: "Coaching, team offsites, workshops and keynotes",
    image: { src: "/images/services-hero.jpg", alt: "" },
  },

  invitation: {
    label: "A place to start",
    heading: "Bring me the messy bit.",
    body: "Perhaps you’ve bought the AI tools and everyone’s quietly doing their own thing. Or a decision you thought was settled keeps landing back on your desk.",
    bullets: [
      "Which part of the work is getting in the way?",
      "Who sees a side of it that you don’t?",
      "What could you try on Monday?",
    ],
    closing: "We can work through it together.",
  },

  madeForMakers: {
    label: "Who I work with",
    body: "Founders, creative thinkers and leadership teams who want to make better decisions together.",
    quote: "",
  },

  offerings: [
    {
      id: "retreats",
      tag: "Strategic offsites and team retreats",
      heading: "Get the team around one question",
      body: "Step away from the usual meeting room. We’ll map the sticking points, hear different versions of the problem and work out what’s worth testing.",
      outcomes: ["Compare perspectives", "Name the trade-offs", "Choose an experiment"],
      cta: { label: "Explore the venue", href: "https://sanctuaryinthepocket.com.au", external: true },
      image: { src: "/images/retreats-byron.jpg", alt: "Retreat in the Byron Bay hinterland" },
      note: "Ask about an offsite at Sanctuary in the Pocket.",
    },
    {
      id: "coaching",
      tag: "Executive coaching and leadership labs",
      heading: "Notice your own habits",
      body: "Choose a recent decision. We’ll trace what influenced it, whose advice you sought and what you’d like to do differently next time.",
      outcomes: ["Spot an assumption", "Rehearse a conversation", "Try a different approach"],
      cta: { label: "Ask about coaching", href: "/contact" },
      image: { src: "/images/lisa-galea-cognitive.jpg", alt: "Lisa Galea, leadership coach" },
    },
    {
      id: "facilitation",
      tag: "Facilitation, keynotes and workshops",
      heading: "Put an idea to the test",
      body: "Give me a question your audience cares about. We can explore how a small design choice shapes behaviour or test what AI misses when it summarises a meeting.",
      outcomes: ["Explore AI at work", "Question a default", "Make room for different thinkers"],
      cta: { label: "Discuss an event", href: "/contact" },
      image: { src: "/images/consulting.jpg", alt: "Lisa Galea speaking at a workshop" },
    },
  ],

  testimonials: [
    {
      quote: "I’m so much more confident in my brand, pricing and selling now.",
      name: "Samantha Laidlaw",
      title: "Owner, Femflix",
    },
    {
      quote: "Lisa is a burst of creative inspiration and big-picture thinking, yet her strategies are unique, actionable and results-driven.",
      name: "Daniela Rose",
      title: "Entrepreneur & Business Owner, Sydney",
    },
  ],

  faq: {
    label: "FAQ",
    heading: "Common questions",
    items: [
      { q: "Can we work together online?", a: "Yes. Get in touch with your location, time zone and what you have in mind so we can discuss the format." },
      { q: "How do I plan an offsite?", a: "Share your preferred dates, group size and the question you want to tackle. We’ll discuss the venue and what your team needs before you book." },
      { q: "How does this fit with AiMegos?", a: "I focus on leadership, behaviour and decisions. For AI skills, tools and implementation across your team, visit AiMegos." },
    ],
  },

  cta: {
    heading: "What are you working on?",
    body: "A rough idea is plenty.",
    tagline: "Let’s talk.",
    primaryCta: { label: "Contact Lisa", href: "/contact" },
    secondaryCta: { label: "Read client stories", href: "/testimonials" },
  },
};
