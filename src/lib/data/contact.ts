import type { ContactContent } from "@/lib/cms/types";

export const contactContent: ContactContent = {
  meta: {
    title: "Contact",
    description:
      "Contact Lisa Galea about leadership coaching, speaking, workshops or a team offsite in the Byron Bay hinterland.",
    canonical: "/contact",
  },

  hero: {
    kicker: "Start a Conversation",
    heading: "Curious?",
    subtitle: "I hope so.",
  },

  form: {
    heading: "What’s on your mind?",
    description: "Tell me what you’re working on and who’s involved. If you’re planning an event, include a date and location.",
  },

  channels: [
    {
      label: "General Enquiries",
      value: "curious@lisagalea.com",
      href: "mailto:curious@lisagalea.com",
      note: "Leadership, collaboration and AI enquiries",
    },
  ],

  sidebarImages: {
    portrait: {
      src: "/images/lisa-galea-neurospicy-training.jpg",
      alt: "Lisa Galea",
      caption: "Lisa Galea",
      subcaption: "Disruptive Alchemist · aka Miss Messy",
    },
    book: {
      src: "/images/lisa-galea-curiosity-book.png",
      alt: "Curiosity Essential — Lisa Galea",
    },
  },

  retreatVenue: {
    label: "Byron Retreat Venue",
    heading: "Sanctuary in the Pocket",
    address: ["The Pocket, Byron Bay hinterland", "NSW, Australia"],
    body: [
      "Thinking about an offsite? Tell me how many people are coming and what you’d like to work on together. For accommodation, visit Sanctuary in the Pocket.",
    ],
    cta: { label: "Visit Sanctuary in the Pocket", href: "https://sanctuaryinthepocket.com.au", external: true },
    image: {
      src: "/images/sanctuary-retreat.jpg",
      alt: "Sanctuary in the Pocket — Byron Bay Hinterland retreat venue",
    },
  },

  inclusion:
    "We celebrate diversity and inclusive safe environments. We welcome people from any religion and race and are proud LGBTQ+ allies.",
};
