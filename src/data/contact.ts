// Real NAP details — keep identical everywhere (site, GBP, Yelp, maps)
// for local-SEO consistency.
import { OPENING_LABEL, isOpen } from "./opening";

export const CONTACT = {
  streetAddress: "3109 McChesney Hill Loop",
  locality: "Holly Springs",
  region: "NC",
  postalCode: "27539",
  phoneDisplay: "(919) 446-6060",
  phoneHref: "tel:+19194466060",
  // schema.org telephone (Restaurant / FoodEstablishment JSON-LD)
  phoneSchema: "+1-919-446-6060",
  // General inbox (Google Workspace on limramedi.com since Oct 2026)
  email: "info@limramedi.com",
  emailHref: "mailto:info@limramedi.com",
} as const;

// Hours: Sunday 10 am – 9 pm; Monday and Wednesday – Saturday 11 am – 9 pm;
// closed Tuesday. Each row's schemaDays drive the open/closed badge and the
// Google schema, so a change here reaches every surface.
export const CLOSED_DAY = "Tuesday";
export const HOURS = [
  {
    days: "Monday, Wednesday – Saturday",
    time: "11 am – 9 pm",
    schemaDays: ["Monday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "11:00",
    closes: "21:00",
  },
  {
    days: "Sunday",
    time: "10 am – 9 pm",
    schemaDays: ["Sunday"],
    opens: "10:00",
    closes: "21:00",
  },
] as const;

/** The hours row for a weekday ("Sunday"), or undefined on the closed day. */
export function hoursFor(day: string) {
  return HOURS.find((h) => (h.schemaDays as readonly string[]).includes(day));
}

const HOURS_LINE = "11 am – 9 pm · Sundays from 10 am · Closed Tuesdays";

// Footer hours line, before and after opening day.
export function getHoursSummary(open: boolean = isOpen()): string {
  return open ? HOURS_LINE : `From ${OPENING_LABEL} · ${HOURS_LINE}`;
}

// Online ordering (pickup and delivery) runs on Toast. Every "Order online"
// button links here directly; limramedi.com/order redirects here too
// (next.config.ts), for printed materials and short links.
export const ORDER_URL =
  "https://order.toasttab.com/online/limra-mediterranean-restaurant";

// Toast's email-marketing sign-up page (Marketing → Subscriber Management →
// Marketing signup link). Sign-ups join the list the owners email from.
export const MARKETING_SIGNUP_URL =
  "https://www.toasttab.com/limra-mediterranean-restaurant/marketing-signup";

export const SERVICE_LINE = "Dine-in · Takeout · Delivery";

// Catering and events inbox. The owners asked (Dec 2026) for catering and
// event inquiries to go to the main inbox, info@limramedi.com.
export const CATERING_EMAIL = CONTACT.email;
export const CATERING_EMAIL_HREF = `mailto:${CATERING_EMAIL}`;

// From limramedi.com — used in the footer and Restaurant schema sameAs.
export const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/limra_mediterranean/" },
  { label: "Facebook", href: "https://www.facebook.com/limramediterranean/" },
  { label: "YouTube", href: "https://www.youtube.com/channel/UCKFsf848BAsKtnWZyG56Qsw" },
  { label: "Yelp", href: "https://www.yelp.com/biz/limra-mediterranean-restaurant-and-cafe-holly-springs" },
] as const;

export const ADDRESS_LINES = [
  CONTACT.streetAddress,
  `${CONTACT.locality}, ${CONTACT.region} ${CONTACT.postalCode}`,
] as const;

const FULL_ADDRESS = `${CONTACT.streetAddress}, ${CONTACT.locality}, ${CONTACT.region} ${CONTACT.postalCode}`;

// The Google Business Profile listing (Maps place id as a cid), so
// "Directions" opens the real listing with reviews and hours. Also used in
// the Restaurant schema as hasMap / sameAs.
export const GOOGLE_MAPS_URL = "https://maps.google.com/?cid=603393125474039192";
export const DIRECTIONS_URL = GOOGLE_MAPS_URL;

// Read from the Google Maps listing, Oct 2026.
export const GEO = { latitude: 35.6797808, longitude: -78.8077473 } as const;

export const MAP_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(
  FULL_ADDRESS
)}&output=embed`;
