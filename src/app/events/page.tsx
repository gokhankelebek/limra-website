import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Medallion from "@/components/Medallion";
import Reveal from "@/components/Reveal";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { BUFFET_PHOTOS } from "@/data/catering";
import {
  ADDRESS_LINES,
  CATERING_EMAIL,
  CONTACT,
} from "@/data/contact";

// Special events hosted at the restaurant: an open buffet or a seated
// dinner, up to 70 guests. Every detail is settled by email or phone, so
// the page points there rather than to a form. Off-site events go to
// /catering.

const EVENT_CAPACITY = 70;

const EVENT_EMAIL_HREF = `mailto:${CATERING_EMAIL}?subject=${encodeURIComponent(
  "Special event at Limra"
)}`;

export const metadata: Metadata = {
  title: {
    absolute: "Private Events & Group Dinners in Holly Springs, NC · Limra",
  },
  description: `Host your event at Limra in Holly Springs, NC: an open buffet or a seated dinner for up to ${EVENT_CAPACITY} guests, 100% halal. Contact us for dates, times and details.`,
  alternates: { canonical: "/events" },
  openGraph: {
    title: "Special Events at Limra · Holly Springs, NC",
    description: `Open buffet or seated dinner for up to ${EVENT_CAPACITY} guests.`,
    url: "/events",
  },
};

const FORMATS = [
  {
    title: "Open buffet",
    body: "Our hot and cold dishes laid out for your guests to serve themselves.",
  },
  {
    title: "Seated dinner",
    body: "A dinner served at the table for your group, planned with you ahead of the day.",
  },
] as const;

const ASK = [
  "The date and time you have in mind",
  "How many guests are coming",
  "Open buffet or seated dinner",
  "The occasion, and any dietary needs",
] as const;

export default function EventsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1 bg-cream">
        {/* Masthead */}
        <div className="px-6 pb-16 pt-36 text-center text-olive">
          <Reveal delay="delay-1" className="flex justify-center">
            <Medallion className="h-14 w-14" />
          </Reveal>
          <Reveal delay="delay-2">
            <p className="eyebrow-lg mt-8 font-roman uppercase text-terracotta">
              Special events · Holly Springs
            </p>
          </Reveal>
          <Reveal animation="anim-rise-lg" delay="delay-3">
            <h1 className="mx-auto mt-5 max-w-3xl font-display text-6xl font-medium leading-[0.95] lg:text-7xl">
              Host your event at Limra
            </h1>
          </Reveal>
          <Reveal delay="delay-4">
            <p className="mx-auto mt-6 max-w-xl font-body text-lg font-light leading-relaxed text-ink/70">
              Birthdays, family gatherings, office dinners and celebrations.
              We host groups of up to {EVENT_CAPACITY} guests at the
              restaurant, with an open buffet or a seated dinner. 100% halal.
            </p>
          </Reveal>
          <Reveal delay="delay-5" className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row">
            <a
              href={EVENT_EMAIL_HREF}
              className="label rounded-[2px] bg-terracotta px-10 py-4 text-center font-roman uppercase text-cream transition-colors hover:bg-terracotta-deep"
            >
              Email us about your event
            </a>
            <a
              href={CONTACT.phoneHref}
              className="label font-roman uppercase text-olive/70 underline-offset-4 transition-colors hover:text-olive hover:underline"
            >
              Or call {CONTACT.phoneDisplay}
            </a>
          </Reveal>
        </div>

        {/* Two formats */}
        <section className="border-y border-olive/15 bg-cream-deep px-6 py-20 lg:py-24">
          <div className="mx-auto max-w-5xl">
            <Reveal className="text-center">
              <p className="eyebrow-lg font-roman uppercase text-terracotta">
                Up to {EVENT_CAPACITY} guests
              </p>
              <h2 className="mt-4 font-display text-4xl leading-tight text-olive lg:text-5xl">
                Two ways to gather
              </h2>
            </Reveal>
            <div className="mt-14 grid gap-6 sm:grid-cols-2">
              {FORMATS.map((f, i) => (
                <Reveal
                  key={f.title}
                  animation="anim-fade"
                  delay={i ? "delay-2" : "delay-1"}
                >
                  <div className="h-full rounded-[2px] border border-olive/20 bg-cream px-8 py-10 text-center">
                    <h3 className="font-display text-3xl text-olive">
                      {f.title}
                    </h3>
                    <p className="mx-auto mt-4 max-w-xs font-body text-base font-light leading-relaxed text-ink/70">
                      {f.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Photos from the owners' events */}
        <section className="bg-cream px-6 pt-20 lg:pt-24">
          <div className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-3">
            {BUFFET_PHOTOS.map((photo, i) => (
              <Reveal
                key={photo.src}
                animation="anim-fade"
                delay={(["delay-1", "delay-2", "delay-3"] as const)[i]}
              >
                <div className="overflow-hidden rounded-[2px] border border-olive/20">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={1200}
                    height={900}
                    sizes="(max-width: 640px) 90vw, 380px"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* How to book */}
        <section className="bg-cream px-6 py-20 lg:py-28">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow-lg font-roman uppercase text-terracotta">
              Planning it together
            </p>
            <h2 className="mt-4 font-display text-4xl leading-tight text-olive lg:text-5xl">
              Tell us about your day
            </h2>
            <p className="mx-auto mt-5 max-w-lg font-body text-lg font-light leading-relaxed text-ink/70">
              Every event is planned with you. Write or call us with:
            </p>
            <ul className="mx-auto mt-8 max-w-sm border-t border-olive/15 text-left">
              {ASK.map((line) => (
                <li
                  key={line}
                  className="border-b border-olive/15 py-3 font-body text-base font-light text-ink/75"
                >
                  {line}
                </li>
              ))}
            </ul>
            <p className="mt-8 font-body text-base font-light text-ink/70">
              We&apos;ll come back to you with availability, the menu and
              pricing.
            </p>
            <div className="mt-10 flex flex-col items-center gap-3">
              <a
                href={EVENT_EMAIL_HREF}
                className="font-display text-2xl text-olive underline-offset-4 hover:underline"
              >
                {CATERING_EMAIL}
              </a>
              <a
                href={CONTACT.phoneHref}
                className="label font-roman uppercase text-olive/70 underline-offset-4 hover:text-olive hover:underline"
              >
                {CONTACT.phoneDisplay}
              </a>
              <p className="mt-2 font-body text-sm font-light italic text-ink/50">
                {ADDRESS_LINES.join(" · ")}
              </p>
            </div>
          </Reveal>
          <Reveal className="mx-auto mt-16 max-w-xl text-center">
            <p className="font-body text-sm font-light italic leading-relaxed text-ink/55">
              Hosting somewhere else? We cater off-site too, with delivery
              and full buffet setup.{" "}
              <Link
                href="/catering"
                className="not-italic text-olive underline-offset-4 hover:underline"
              >
                See catering
              </Link>
            </p>
          </Reveal>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
