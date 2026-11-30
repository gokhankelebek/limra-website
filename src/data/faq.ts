import { ADDRESS_LINES, SERVICE_LINE } from "./contact";
import { OPENING_LABEL_LONG } from "./opening";

/**
 * Questions people actually search before a restaurant opens. Every answer
 * is grounded in the owners' own facts: the boards, the story page, or the
 * contact details. Nothing here is inferred.
 *
 * Deliberately absent until Can & Elif confirm: the exact opening date and
 * parking.
 */
export type FaqEntry = { q: string; a: string };

export function getFaq(open: boolean): FaqEntry[] {
  return [
  open
    ? {
        q: "When is Limra open?",
        a: "Monday and Wednesday through Saturday, 11 am to 9 pm; Sunday, 10 am to 9 pm. We\u2019re closed on Tuesdays. Holiday hours may differ.",
      }
    : {
        q: "When does Limra open?",
        a: `Limra opens ${OPENING_LABEL_LONG} in Holly Springs. The mailing list hears first, along with an invitation to the soft-opening tasting.`,
      },
  {
    q: "Is Limra halal?",
    a: "Yes. Limra is 100% halal, in the restaurant and in catering.",
  },
  {
    q: "Where is Limra?",
    a: `${ADDRESS_LINES[0]}, ${ADDRESS_LINES[1]}. It sits at Peterson Station.`,
  },
  {
    q: "Do you take reservations?",
    a: "No. Limra is counter service: you order at the counter and take a table. Catering is the exception, and you can request that on the Catering page.",
  },
  {
    q: "Is there anything for vegans?",
    a: "Yes. Falafel is the base protein on the platters, bowls, wraps and sandwiches at no extra charge, so most of the menu can be built vegan. The Çiğ Köfte Wrap is vegan as it comes.",
  },
  {
    q: "What can I choose from?",
    a: "Most dishes are built to order. You pick a protein (falafel, chicken döner, tantuni or beef döner) and one of four house sauces: Limra sauce, tzatziki, harissa mayo or garlic aioli. Each dish page lists its own prices.",
  },
  {
    q: "Do you cater?",
    a: "Yes. 100% halal catering for 10 to 200+ guests, across Holly Springs, Apex, Cary, Fuquay-Varina, Raleigh, Durham and the Triangle. Pickup and delivery, with full buffet setup for 50 or more. Request a quote on the Catering page.",
  },
  {
    q: "Can I order online, or get delivery?",
    a: open
      ? "Yes. Order online for pickup or delivery at limramedi.com/order, or order at the counter. You can also call us to order ahead."
      : `Online ordering opens with the doors. ${SERVICE_LINE} once we are open.`,
  },
  {
    q: "How do you handle food allergies?",
    a: "Every dish page lists its allergens. Everything is prepared in a shared kitchen, so please tell us about any allergy before you order.",
  },
  ];
}

export function getFaqSchema(open: boolean) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: getFaq(open).map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}
