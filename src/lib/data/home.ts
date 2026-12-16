import type { HomeContent } from "@/lib/cms/types";

export const homeContent: HomeContent = {
  meta: {
    title: "Lisa Galea | Creative Leadership & Human-Centred AI",
    description:
      "Lisa Galea brings behavioural science, creative leadership and practical AI to the decisions founders and teams make at work. Read her essays or try ZiggyZap.",
    canonical: "/",
  },

  hero: {
    kicker: "Lisa Galea · Creative leadership and AI",
    heading: "More brains. Less bollocks. All heart.",
    subheadline: "Which decisions would you trust AI to make for your team?",
    body: [
      "Take the minutes, by all means. But when a room full of people goes quiet, does that mean everyone agrees?",
      "I work with founders and leaders to untangle questions like this. We use behavioural science, a bit of play and practical experiments with AI to decide what to hand over and where we need human judgement.",
    ],
    primaryCta: { label: "Read the Thought Garden", href: "/blog" },
    secondaryCta: { label: "Work with me", href: "/services" },
  },

  certificationBadges: [],

  socialProof: {
    heading: "In their words",
    stats: [],
    testimonials: [
      {
        stars: 5,
        title: "Lisa is inclusive in our corporate profile development.",
        quote:
          "Your support and advice on branding, marketing and AI transformation during our 19 year business relationship has been invaluable.",
        name: "James Emery",
        role: "Founder, Emery Industries",
      },
      {
        stars: 5,
        title: "When things don't add up, start subtracting.",
        quote:
          "Our second year as an exhibitor at #adobemax was a big improvement for us. We were able to do more, for less money, faster, and with less stress. Booth setup was estimated at $13k. No thank you. With Lisa Galea's recommendation, we got it done for under $1k.",
        name: "Chris Do",
        role: "Founder, The Futur",
      },
    ],
  },

  ziggyZap: {
    heading: "Meet ZiggyZap",
    subheading: "My AI guide can point you to a story, help you choose a workshop or put your decision-making instincts to the test. Give her a go.",
    cards: [
      { number: "01", heading: "Find a read", body: "Try asking, “What’s a good article for a team that trusts AI a little too much?”" },
      { number: "02", heading: "Take the quiz", body: "Fifteen everyday decisions. Spot the patterns behind them and see your score here, without sharing your email." },
      { number: "03", heading: "Plan a session", body: "Bring a question like “Our team keeps putting off a tricky decision. Would an offsite help?”" },
    ],
    buttonLabel: "Chat with ZiggyZap",
    note: "ZiggyZap is AI and can make mistakes. Please keep private details out of chat.",
  },

  chooseAdventure: {
    kicker: "Work with me",
    heading: "Choose Your Adventure",
    body: "Where would a fresh pair of eyes help most?",
    services: [
      {
        tag: "Consulting & Facilitation",
        icon: "🧭",
        heading: "Get a decision moving",
        body: "Bring the question that keeps coming back to the meeting agenda. We’ll look at who gets heard and what would change the decision.",
        cta: { label: "Explore workshops", href: "/services#facilitation" },
        image: {
          src: "/images/consulting.jpg",
          alt: "Lisa Galea delivering a keynote — consulting and facilitation",
        },
      },
      {
        tag: "Executive coaching",
        icon: "🧠",
        heading: "Test an idea",
        body: "Pick a leadership habit you’d like to change. Design a small experiment and decide how you’ll know if it helps.",
        cta: { label: "Explore coaching", href: "/services#coaching" },
        image: {
          src: "/images/lisa-galea-ai-leadership.jpg",
          alt: "AI leadership training with Lisa Galea — signature programs",
        },
      },
      {
        tag: "Team offsites",
        icon: "🌿",
        heading: "Get out of the office",
        body: "Bring the team to the Byron Bay hinterland. Make room for the conversations that get squeezed out at work.",
        cta: { label: "Explore offsites", href: "/services#retreats" },
        image: {
          src: "/images/retreats-offsites.jpg",
          alt: "Sanctuary retreats and offsites in Byron Bay",
        },
      },
    ],
  },

  authority: {
    kicker: "The art and science of play",
    heading: "Hello, I’m Lisa",
    body: [
      "I’m the person who’ll ask why we’re holding the meeting in the first place.",
      "Years in design and branding taught me to pay attention to the little things. The order of the questions on a form. The word that makes you hesitate. Who’s holding the whiteboard marker.",
      "I bring that same curiosity to AI. If a tool saves us an hour, what would we love to do with it?",
    ],
  },

  finalCta: {
    kicker: "AI literacy and implementation with AiMegos",
    heading: "Ready to try AI with your team?",
    primaryCta: { label: "Explore AiMegos", href: "https://aimegos.com" },
    secondaryCta: { label: "Talk to Lisa", href: "/contact" },
  },
};
