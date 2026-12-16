import type { AboutContent } from "@/lib/cms/types";

export const aboutContent: AboutContent = {
  meta: {
    title: "About",
    description:
      "I've never coloured inside the lines — not in life, not in business, and definitely not in my career. Discover how design and behavioural science inform my work with leaders and AI.",
    canonical: "/about",
  },

  hero: {
    kicker: "About me",
    heading: "Hello, I’m Lisa Galea",
    subtitle: "Creative leadership · Behavioural science · AI",
    image: {
      src: "/images/lisa-galea-about-colour.jpg",
      alt: "Lisa Galea — creative leadership consultant",
    },
  },

  intro: {
    heading: "I’ve never coloured inside the lines. In life, in business or in my career.",
    body: [
      "I believe in rebellion with a cause. In questioning outdated systems. In challenging the way things have always been done.",
      "Design taught me to notice where the eye goes first. Behavioural science gave me another question. What do we do next, and why?",
      "Now I work with leaders figuring out how to bring AI into their teams. I’m particularly curious about the ideas we might miss when everyone starts with the same generated answer.",
    ],
    cta: { label: "Start a Conversation", href: "/contact" },
    image: {
      src: "/images/lisa-galea-about.jpg",
      alt: "Lisa Galea",
    },
  },

  values: {
    label: "Values",
    heading: "The principles that drive everything",
    items: [
      {
        heading: "Enjoy Life",
        sub: "This is NOT a Rehearsal",
        body: "Life is too short for unnecessary friction. I aim to be user-friendly in all interactions, prioritising kindness, compassion, and curiosity.",
      },
      {
        heading: "Believe in Possibilities",
        sub: "",
        body: "When we’re stuck, I like to ask who sees it differently. Then I try to stay quiet long enough to hear the answer.",
      },
      {
        heading: "Make Moments Matter",
        sub: "Who else needs a say?",
        body: "I don't believe this is a time for lone wolves. It's a moment for cross-pollination, diverse minds, compassion and connection.",
      },
      {
        heading: "Do Life Different",
        sub: "",
        body: "Adaptability, ingenuity, and improvisation are crucial in times of change. There's more than one way to live, and there's more than one way to think.",
      },
    ],
  },

  timeline: {
    label: "My background",
    heading: "The long way round",
    description: "A few of the turns that shaped how I work.",
    items: [
      { period: "Growing up", heading: "A change of scenery", body: "I grew up between the UK, the United Arab Emirates and Australia." },
      { period: "1990s", heading: "From science to design", body: "I studied science, then graphic design, in Adelaide. London advertising and the world of print followed." },
      { period: "Next", heading: "Running my own business", body: "I started Galea Consulting, working across branding, marketing and design." },
      { period: "Today", heading: "Creative leadership and AI", body: "I bring the questions I learnt to ask as a designer into workshops, offsites and leadership coaching." },
    ],
  },

  catalystMoment: {
    label: "An experiment to try",
    heading: "Who got left out of the minutes?",
    body: [
      "Give your team a fictional meeting transcript. Ask everyone to write down the decision. Then ask AI to do the same.",
      "Compare notes. Did someone’s suggestion become a promise? Did a quiet objection disappear? Who’s going to check before that summary goes out?",
      "That’s where a conversation about AI gets interesting for me.",
    ],
    cta: { label: "Read about AI and uncertainty", href: "/blog/sai-learning" },
    image: {
      src: "/images/lisa-galea-crossroads.jpg",
      alt: "Lisa Galea exploring AI and creative leadership",
    },
  },

  education: { label: "Education", heading: "", description: "", items: [] },
  clients: { label: "Clients", heading: "", description: "", items: [] },

  faq: {
    label: "FAQ",
    heading: "About Lisa",
    items: [
      { q: "Where is Lisa based?", a: "Lisa is based in the Byron Bay hinterland in Australia. Contact her to discuss a virtual session, a visit to your team or a retreat." },
      { q: "How does Lisa work with AI?", a: "Lisa helps leaders decide where AI can contribute and how people will check its work. AiMegos focuses on AI literacy, systems and implementation." },
      { q: "How do I get started?", a: "Browse the services or send Lisa a short note about the decision your team is facing." },
    ],
  },

  cta: {
    heading: "Learn to play, play to learn",
    body: "Have a question you’d like to try out with your team?",
    cta: { label: "Explore services", href: "/services" },
  },
};
