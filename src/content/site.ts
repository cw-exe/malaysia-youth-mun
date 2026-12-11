/**
 * Approved public content for the MYMUN pre-launch website.
 *
 * Only values documented here may appear publicly during Phase 01.
 * Any additions require organiser approval before being published.
 */

export const site = {
  conference: {
    name: "Malaysia Youth MUN Conference",
    shortName: "MYMUN",
    domain: "malaysiayouthmun.com",
    url: "https://malaysiayouthmun.com",
  },
  announcement: {
    eyebrow: "Malaysia Youth MUN Conference",
    headline: "Coming Soon.",
    tagline: "Young Voices. Global Impact.",
    supporting: "A new chapter in youth diplomacy.",
  },
  period: {
    label: "May — June 2027",
    qualifier: "Anticipated conference period",
  },
  venue: {
    label: "Universiti Kebangsaan Malaysia",
    locality: "Bangi, Selangor",
  },
  curator: {
    prefix: "Curated by",
    name: "United Nations UKM",
    societyNote: "The United Nations Society of Universiti Kebangsaan Malaysia",
  },
  introduction: {
    heading: "A New Chapter in Youth Diplomacy",
    body: "The Malaysia Youth MUN Conference brings together young minds through diplomacy, dialogue and international cooperation. Rooted in Malaysian heritage and inspired by global perspectives, MYMUN seeks to cultivate the next generation of thoughtful and responsible leaders.",
    closing: "Further details will be announced in due course.",
  },
  masthead: {
    locale: "MALAYSIA · 2027",
  },
  footer: {
    copyrightYear: 2027,
  },
  seo: {
    title: "Malaysia Youth MUN Conference (MYMUN) — Coming Soon",
    description:
      "The Malaysia Youth MUN Conference is coming soon. Discover a new chapter in youth diplomacy, anticipated for May–June 2027.",
    openGraphImage: "/og.png",
  },
} as const;

export type SiteContent = typeof site;
