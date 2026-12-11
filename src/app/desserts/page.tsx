import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Medallion from "@/components/Medallion";
import Reveal from "@/components/Reveal";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import {
  CONTACT,
  DIRECTIONS_URL,
  MARKETING_SIGNUP_URL,
  ORDER_URL,
} from "@/data/contact";
import { menu, type CounterItem } from "@/data/menu";
import { SITE_URL } from "@/lib/site";

// Desserts, pastries and coffee — Chef Elif's case, on its own page so it
// can be found for "dessert / bakery / baklava near me" in Holly Springs,
// and so dessert ads have a page to land on. Items come straight from the
// menu data (The Case + the espresso counter), so prices never drift.

export const metadata: Metadata = {
  title: {
    absolute: "Desserts, Baklava & Pastries in Holly Springs, NC · Limra",
  },
  description:
    "Fresh baklava, kadayıf, Turkish and classic desserts from Chef Elif's pastry case, made every day in Holly Springs, NC. Pair them with Turkish coffee or an espresso, dine in or take a box home.",
  alternates: { canonical: "/desserts" },
  openGraph: {
    title: "Desserts & Baklava · Limra · Holly Springs, NC",
    description:
      "Chef Elif's pastry case: baklava, kadayıf, cheesecakes and more, made fresh every day.",
    url: "/desserts",
  },
};

const theCase = menu.find((c) => c.id === "the-case");
const coffeeBar = menu.find((c) => c.id === "espresso-counter");

const dessertGroups = theCase?.counterGroups ?? [];
// Hot and iced espresso only — the soft-drink lists stay on the menu.
const coffeeGroups = (coffeeBar?.counterGroups ?? []).filter((g) =>
  /espresso/i.test(g.title),
);

const GROUP_INTRO: Record<string, { heading: string; line: string }> = {
  Mediterranean: {
    heading: "From the Turkish table",
    line: "Phyllo, pistachio, walnut and syrup: the desserts Elif grew up with.",
  },
  Classic: {
    heading: "Cakes & classics",
    line: "Cheesecakes, tiramisu and the rest of the case, baked in house.",
  },
};

// Photos from Limra's own shoot (Dec 2026). Hashes bust the image cache.
const CASE_PHOTOS = [
  {
    src: "/desserts/baklava-case.jpg?v=ffe09bbd",
    alt: "A tray of pistachio baklava lifted out of Limra's pastry case",
  },
  {
    src: "/desserts/lotus-cheesecake.jpg?v=11bb82bf",
    alt: "A slice of Lotus cheesecake with a cookie-crumb top on a white plate",
  },
  {
    src: "/desserts/orange-tarts.jpg?v=5042189b",
    alt: "Two small tarts glazed with candied orange and topped with a blueberry",
  },
  {
    src: "/desserts/acibadem.jpg?v=15fab8a1",
    alt: "Acıbadem almond cookies, crackled on top, on a Limra plate",
  },
  {
    src: "/desserts/cinnamon-rolls.jpg?v=5a7d7558",
    alt: "Three glazed cinnamon rolls next to a cup of coffee",
  },
  {
    src: "/desserts/cheesecake-latte.jpg?v=c7a4b53e",
    alt: "A slice of cheesecake with a golden glaze beside a latte in a glass cup",
  },
  {
    src: "/desserts/brownie-latte.jpg?v=6326ddb1",
    alt: "A wedge of chocolate cake topped with hazelnuts beside a latte",
  },
  {
    src: "/desserts/ny-cookies.jpg?v=5e2a19d3",
    alt: "Stacked New York cookies, one broken open to show a soft center",
  },
  {
    src: "/desserts/tas-kadayif.jpg?v=30fbdf5b",
    alt: "Taş kadayıf, golden fried half-moon pastries, on a Limra plate",
  },
  {
    src: "/desserts/kalburabasti.jpg?v=0d86536e",
    alt: "Kalburabastı, ridged syrup-soaked pastries filled with walnuts",
  },
] as const;

const money = (n: number) => n.toFixed(2);

const FAQ = [
  {
    q: "Are the desserts made in house?",
    a: "Yes. Chef Elif runs Limra's pastry counter and makes the case fresh. Before Limra she ran Elif's Vanilla Cakery, baking for weddings and celebrations.",
  },
  {
    q: "Is it the same desserts every day?",
    a: "No. The case changes through the day and from day to day. Ask at the counter what is out today, or call ahead if you're coming for something specific.",
  },
  {
    q: "Can I order a dessert tray for an event?",
    a: "Yes. Our catering menu has pistachio baklava and tiramisu trays that serve 10, for offices, parties and holidays.",
  },
  {
    q: "Do the desserts contain nuts?",
    a: "Many of the Turkish pastries do, and items marked N contain nuts. Everything is made in a shared kitchen, so please tell us about any allergy before you order.",
  },
];

function buildSchema() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Menu",
      name: "Limra Desserts & Coffee",
      url: `${SITE_URL}/desserts`,
      hasMenuSection: [...dessertGroups, ...coffeeGroups].map((group) => ({
        "@type": "MenuSection",
        name: group.title,
        hasMenuItem: group.items.map((line) => ({
          "@type": "MenuItem",
          name: line.name,
          ...(line.description ? { description: line.description } : {}),
          offers: {
            "@type": "Offer",
            price: money(line.price),
            priceCurrency: "USD",
          },
        })),
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];
}

function PriceLine({
  line,
  tone,
}: {
  line: CounterItem;
  tone: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <li
      className={`border-b py-4 ${dark ? "border-cream/15" : "border-ink/10"}`}
    >
      <div className="flex items-baseline gap-3">
        <span
          className={`font-display text-xl leading-tight ${dark ? "text-cream" : "text-ink"}`}
        >
          {line.name}
        </span>
        {line.tags?.includes("N") && (
          <span
            className={`micro shrink-0 font-roman uppercase ${dark ? "text-cream/45" : "text-olive/45"}`}
            title="Contains nuts"
          >
            N
          </span>
        )}
        <span aria-hidden className="min-w-[1.5rem] flex-1">
          <span className="block w-full border-b border-current opacity-15" />
        </span>
        <span
          className={`shrink-0 font-roman text-sm tracking-[0.12em] ${dark ? "text-cream/70" : "text-olive/70"}`}
        >
          {line.from && (
            <span className="mr-1 font-body text-xs normal-case italic tracking-normal opacity-80">
              from
            </span>
          )}
          {money(line.price)}
        </span>
      </div>
      {line.description && (
        <p
          className={`mt-1 font-body text-sm font-light leading-snug ${dark ? "text-cream/55" : "text-ink/55"}`}
        >
          {line.description}
        </p>
      )}
    </li>
  );
}

export default function DessertsPage() {
  const count = dessertGroups.reduce((n, g) => n + g.items.length, 0);

  return (
    <>
      <JsonLd data={buildSchema()} />
      <SiteHeader />
      <main id="main" className="flex-1 bg-cream">
        {/* Masthead */}
        <header className="mx-auto grid max-w-6xl items-end gap-12 px-6 pb-16 pt-32 lg:grid-cols-[1.4fr_1fr] lg:pt-36">
          <div>
            <Reveal delay="delay-1">
              <p className="eyebrow-lg font-roman uppercase text-terracotta">
                The pastry case · Holly Springs
              </p>
            </Reveal>
            <Reveal animation="anim-rise-lg" delay="delay-2">
              <h1 className="mt-4 max-w-4xl font-display text-6xl font-medium leading-[0.95] text-olive sm:text-7xl lg:text-8xl">
                Desserts, made fresh every day
              </h1>
            </Reveal>
            <Reveal delay="delay-3">
              <p className="mt-8 max-w-2xl font-body text-lg font-light leading-relaxed text-ink/70">
                {`${count} desserts in Chef Elif's case: `}baklava and kadayıf
                next to cheesecakes, tiramisu and Dubai tarts. The case is
                filled every morning and changes through the day, so there is
                always something new to try.
              </p>
            </Reveal>
            <Reveal
              delay="delay-4"
              className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center"
            >
              <Link
                href={ORDER_URL}
                className="label rounded-[2px] bg-terracotta px-10 py-4 text-center font-roman uppercase text-cream transition-colors hover:bg-terracotta-deep"
              >
                Order desserts online
              </Link>
              <a
                href="#coffee"
                className="label font-roman uppercase text-olive/70 underline-offset-4 transition-colors hover:text-olive hover:underline"
              >
                Coffee to go with it
              </a>
            </Reveal>
          </div>
          <Reveal animation="anim-fade" delay="delay-3">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2px] border border-olive/20">
              <Image
                src="/desserts/chef-baklava.jpg?v=db290dbd"
                alt="Chef Elif sliding a fresh tray of baklava into Limra's pastry case"
                fill
                priority
                sizes="(min-width: 1024px) 24rem, 90vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </header>

        {/* Elif */}
        <section className="border-y border-olive/15 bg-cream-deep">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-[1fr_1.2fr] lg:py-24">
            <Reveal animation="anim-fade">
              <div className="relative mx-auto aspect-[615/700] w-full max-w-sm overflow-hidden rounded-[2px]">
                <Image
                  src="/chefs-photo.jpg"
                  alt="Chef Elif and Chef Can at Limra"
                  fill
                  sizes="(min-width: 1024px) 24rem, 90vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay="delay-2">
              <p className="eyebrow-lg font-roman uppercase text-terracotta">
                Chef Elif&apos;s counter
              </p>
              <h2 className="mt-4 font-display text-4xl leading-tight text-olive lg:text-5xl">
                A cake maker&apos;s case
              </h2>
              <div className="mt-6 space-y-4 font-body text-lg font-light leading-relaxed text-ink/70">
                <p>
                  Before Limra, Elif ran Elif&apos;s Vanilla Cakery, baking for
                  weddings and celebrations. Here the pastry counter is hers:
                  syrup-soaked baklava cut by hand, kadayıf baked crisp, and
                  cakes you would order for a party, by the slice.
                </p>
                <p>
                  Nothing in the case is the same all week. Ask at the counter
                  what came out today.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Out of the case: photos */}
        <section
          aria-label="Desserts from the case"
          className="bg-cream px-6 pt-24 lg:pt-28"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 sm:grid-cols-5 lg:gap-5">
            {CASE_PHOTOS.map((photo, i) => (
              <Reveal
                key={photo.src}
                animation="anim-fade"
                delay={
                  (["delay-1", "delay-2", "delay-3", "delay-4", "delay-5"] as const)[i % 5]
                }
              >
                <div className="group overflow-hidden rounded-[2px] border border-olive/20">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={1080}
                    height={1350}
                    sizes="(min-width: 1024px) 220px, (min-width: 640px) 20vw, 45vw"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* The case */}
        <section id="the-case" className="scroll-mt-12 bg-cream py-24 lg:py-28">
          <div className="mx-auto grid max-w-6xl gap-16 px-6 lg:grid-cols-2 lg:gap-20">
            {dessertGroups.map((group, gi) => {
              const intro = GROUP_INTRO[group.title];
              return (
                <Reveal
                  key={group.title}
                  animation="anim-fade"
                  delay={gi ? "delay-2" : "delay-1"}
                >
                  <p className="eyebrow-lg font-roman uppercase text-terracotta">
                    {group.title}
                  </p>
                  <h2 className="mt-3 font-display text-4xl leading-tight text-olive">
                    {intro?.heading ?? group.title}
                  </h2>
                  {intro && (
                    <p className="mt-3 font-body text-base font-light italic text-ink/60">
                      {intro.line}
                    </p>
                  )}
                  <ul className="mt-8 border-t border-ink/10">
                    {group.items.map((line) => (
                      <PriceLine key={line.name} line={line} tone="light" />
                    ))}
                  </ul>
                </Reveal>
              );
            })}
          </div>
          <Reveal className="mx-auto mt-14 max-w-xl px-6 text-center">
            <p className="font-body text-sm font-light italic leading-relaxed text-ink/50">
              {theCase?.footnote} N contains nuts. Everything is made in a
              shared kitchen; please tell us about any allergy before you order.
            </p>
          </Reveal>
        </section>

        {/* Coffee */}
        <section
          id="coffee"
          className="frame-inset relative scroll-mt-12 overflow-hidden bg-olive-deep py-24 text-cream lg:py-28"
        >
          <div className="relative mx-auto max-w-5xl px-10 sm:px-14">
            <Reveal className="text-center">
              <p className="eyebrow-lg font-roman uppercase text-terracotta-soft">
                Coffee &amp; dessert
              </p>
              <h2 className="mt-4 font-display text-4xl leading-tight lg:text-5xl">
                Never one without the other
              </h2>
              <p className="mx-auto mt-5 max-w-2xl font-body text-lg font-light leading-relaxed text-cream/70">
                At a Turkish table, dessert comes with something hot to drink,
                and now that includes Turkish coffee. Sit down with a slice and
                a cup, or take a box of baklava and a latte to go.
              </p>
            </Reveal>
            <Reveal animation="anim-fade" className="mx-auto mt-12 max-w-xs">
              <div className="overflow-hidden rounded-[2px] border border-cream/20">
                <Image
                  src="/desserts/turkish-coffee.jpg?v=3b484e24"
                  alt="Turkish coffee in a blue patterned cup and saucer, with a small sweet on the side"
                  width={1080}
                  height={1350}
                  sizes="20rem"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </Reveal>
            <div className="mt-14 grid gap-12 sm:grid-cols-2">
              {coffeeGroups.map((group, gi) => (
                <Reveal
                  key={group.title}
                  animation="anim-fade"
                  delay={gi ? "delay-2" : "delay-1"}
                >
                  <h3 className="eyebrow-lg font-roman uppercase text-terracotta-soft">
                    {group.title}
                  </h3>
                  <ul className="mt-5 border-t border-cream/15">
                    {group.items.map((line) => (
                      <PriceLine key={line.name} line={line} tone="dark" />
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-12 text-center">
              <Link
                href="/menu#espresso-counter"
                className="label font-roman uppercase text-cream/60 underline-offset-4 transition-colors hover:text-cream hover:underline"
              >
                Full drinks menu
              </Link>
            </Reveal>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-cream px-6 py-24">
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <p className="eyebrow-lg font-roman uppercase text-terracotta">
                Good to know
              </p>
              <h2 className="mt-4 font-display text-4xl leading-tight text-olive">
                Dessert questions
              </h2>
            </Reveal>
            <dl className="mt-10 border-t border-olive/15">
              {FAQ.map((f) => (
                <Reveal key={f.q} animation="anim-fade">
                  <div className="border-b border-olive/15 py-6">
                    <dt className="font-display text-xl text-ink">{f.q}</dt>
                    <dd className="mt-2 font-body text-base font-light leading-relaxed text-ink/65">
                      {f.a}{" "}
                      {f.q.includes("tray") && (
                        <Link
                          href="/catering"
                          className="text-terracotta underline-offset-4 hover:underline"
                        >
                          See catering
                        </Link>
                      )}
                    </dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>
        </section>

        {/* Email list (Toast) */}
        <section className="border-t border-olive/15 bg-cream px-6 py-16 text-center">
          <Reveal className="mx-auto max-w-xl">
            <p className="eyebrow-lg font-roman uppercase text-terracotta">
              Hear it first
            </p>
            <h2 className="mt-4 font-display text-3xl leading-tight text-olive lg:text-4xl">
              New desserts and specials, by email
            </h2>
            <p className="mx-auto mt-4 max-w-md font-body text-base font-light leading-relaxed text-ink/65">
              Join our list for the occasional note from Limra: what&apos;s new
              in the case, weekly specials and what&apos;s happening at the
              table.
            </p>
            <a
              href={MARKETING_SIGNUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="label mt-8 inline-block rounded-[2px] border border-olive/40 px-10 py-4 font-roman uppercase text-olive transition-colors hover:border-olive hover:bg-olive hover:text-cream"
            >
              Join the Limra list
            </a>
          </Reveal>
        </section>

        {/* Closing */}
        <section className="border-t border-olive/15 bg-cream-deep px-6 py-24 text-center text-olive">
          <Reveal className="flex flex-col items-center">
            <Medallion animate variant="seal" className="h-20 w-20" />
            <p className="pull-quote mt-8 max-w-md text-ink/75">
              Come by for something sweet, or take a box home.
            </p>
            <div className="mt-9 flex flex-col items-center gap-6 sm:flex-row sm:gap-8">
              <Link
                href={ORDER_URL}
                className="label w-full max-w-xs rounded-[2px] bg-terracotta px-10 py-4 text-center font-roman uppercase text-cream transition-colors hover:bg-terracotta-deep sm:w-auto"
              >
                Order online
              </Link>
              <a
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="label font-roman uppercase text-olive/60 underline-offset-4 transition-colors hover:text-olive hover:underline"
              >
                Directions
              </a>
              <a
                href={CONTACT.phoneHref}
                className="label font-roman uppercase text-olive/60 underline-offset-4 transition-colors hover:text-olive hover:underline"
              >
                {CONTACT.phoneDisplay}
              </a>
            </div>
          </Reveal>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
