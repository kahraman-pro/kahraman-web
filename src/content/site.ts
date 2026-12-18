import { env } from "@/lib/env";

export const site = {
  name: "Mustafa Kahraman",
  shortName: "Kahraman",
  url: env.siteUrl,
  role: "Software engineer and AI consultant",
  location: "İzmir, Türkiye",
  timezone: "UTC+3",
  email: "hello@kahraman.pro",
  bookingUrl: env.bookingUrl,
  linkedin: "https://www.linkedin.com/in/mustafa--kahraman",
  github: "https://github.com/kahramanX",
  upwork: "https://www.upwork.com/freelancers/~014a9ab0f0d2aab6f3",
  title: "Software Engineer and AI Consultant, Mustafa Kahraman",
  description:
    "Software engineer and AI consultant in İzmir, Türkiye. I find where software and AI save your team the most time, then design and build it end to end.",
};

/** Public profiles, shown in the footer, the contact block and the contact page. */
export const profiles = [
  { label: "Upwork", href: site.upwork },
  { label: "LinkedIn", href: site.linkedin },
  { label: "GitHub", href: site.github },
];

export function contactHref(subject = "Project inquiry") {
  if (site.bookingUrl) return site.bookingUrl;
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
}

/** Booking links leave the site; email links do not. */
export const bookingProps = site.bookingUrl
  ? ({ target: "_blank", rel: "noopener noreferrer" } as const)
  : {};

export const ctaLabel = () =>
  site.bookingUrl ? "Book a free 30 minute call" : "Send me a short message";

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "My work" },
  { href: "/#process", label: "Process" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const stats = [
  { value: "3M", label: "Monthly visits across the sites" },
  { value: "50K+", label: "Products synced to sales and ad channels" },
  { value: "1M+", label: "Members on one platform" },
  { value: "$20K+", label: "Average daily sales on one store" },
];

export const brands = [
  "New Balance",
  "Vitra",
  "Arçelik",
  "İpekyol",
  "Suwen",
  "Monster Notebook",
  "Lescon",
  "Sporthink",
  "Machka",
  "Twist",
];

export const steps = [
  {
    when: "Step 1",
    title: "Short message or call",
    text: "Tell me about your project, your tools and your goal. If AI or a new build is not the right fix, you hear that first.",
  },
  {
    when: "Step 2",
    title: "Plan",
    text: "A simple plan in the order to build it: what it does, how long it takes and what it may cost. You decide whether to start.",
  },
  {
    when: "Step 3",
    title: "Build",
    text: "I build it myself and you see working pieces on your own data. I read and test everything before you get it.",
  },
  {
    when: "Step 4",
    title: "Handover",
    text: "You own the code and the access. Short notes explain how it works, so you or your team can continue without me.",
  },
];
