import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Medallion from "@/components/Medallion";
import MenuIndex from "@/components/MenuIndex";
import MenuPlumbRail from "@/components/MenuPlumbRail";
import MenuRail from "@/components/MenuRail";
import Reveal from "@/components/Reveal";
import ScrollRotate from "@/components/ScrollRotate";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import {
  ADD_FRIES_PRICE,
  menu,
  menuClosing,
  menuIntro,
  SIGNATURE_SAUCES,
  type MenuCategory,
  type MenuItem,
} from "@/data/menu";
import { BLUR } from "@/data/menu-blur";
import { isOpen } from "@/data/opening";
import { DIRECTIONS_URL } from "@/data/contact";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Menu · Limra Mediterranean Restaurant · Holly Springs, NC",
  },
  description:
    "Mediterranean cooking in Holly Springs, NC. Döner platters, wraps rolled warm, bowls built to order. See what's on the table at Limra.",
  alternates: { canonical: "/menu" },
};

const DIET_MAP: Record<string, string> = {
  V: "https://schema.org/VegetarianDiet",
  VG: "https://schema.org/VeganDiet",
  GF: "https://schema.org/GlutenFreeDiet",
};

// Menu structured data generated from the live menu model — updates
// automatically when the sample data is swapped for the real menu.
// Priced counter lists are added as their own sections.
function buildMenuSchema(categories: MenuCategory[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: "Limra Menu",
    description:
      "Platters from the spit, wraps rolled warm, bowls for the middle of the day.",
    hasMenuSection: [
      ...categories
      .filter((category) => category.items.length > 0)
      .map((category) => ({
        "@type": "MenuSection",
        name: category.title,
        description: category.note,
        hasMenuItem: category.items.map((item) => ({
          "@type": "MenuItem",
          name: item.name,
          description: item.description,
          image: `${SITE_URL}${item.image}`,
          url: `${SITE_URL}/menu/${item.slug}`,
          offers: {
            "@type": "Offer",
            price: (item.price ?? 0).toFixed(2),
            priceCurrency: "USD",
          },
          ...(item.tags?.some((t) => DIET_MAP[t])
            ? {
                suitableForDiet: item.tags
                  .filter((t) => DIET_MAP[t])
                  .map((t) => DIET_MAP[t]),
              }
            : {}),
        })),
      })),
      // Priced lists (sides, desserts, drinks): one section per group.
      ...categories.flatMap((category) =>
        (category.counterGroups ?? []).map((group) => ({
          "@type": "MenuSection",
          name: `${category.title}: ${group.title}`,
          hasMenuItem: group.items.map((line) => ({
            "@type": "MenuItem",
            name: line.name,
            ...(line.description ? { description: line.description } : {}),
            offers: {
              "@type": "Offer",
              price: line.price.toFixed(2),
              priceCurrency: "USD",
            },
          })),
        }))
      ),
    ],
  };
}

const STAGGER = ["delay-1", "delay-2", "delay-3", "delay-4"] as const;

/** Base prices always carry cents; upcharges only when they have them. */
const money = (n: number) => n.toFixed(2);
const upcharge = (n: number) =>
  `${n < 0 ? "\u2212" : "+"}${Math.abs(n) % 1 === 0 ? Math.abs(n) : Math.abs(n).toFixed(2)}`;

/**
 * Signature-scale art direction that object-position alone can't do.
 * tantuni: the wrap paper's printed slogans must stay out of frame —
 * a tight window over the cut face, stone ground above (window
 * x 36–84%, y 3–51% of the source). Aspect pinned to 4:5 so the
 * window holds on every breakpoint.
 */
const SIGNATURE_ART: Record<string, { zoom: string; aspect?: string }> = {
  "tantuni-wrap": {
    zoom: "scale-[2.08] origin-[69%_6%]",
    aspect: "aspect-[4/5]",
  },
};

function DishTags({ item, onOlive }: { item: MenuItem; onOlive: boolean }) {
  const parts = [
    ...(item.tags ?? []),
    ...(item.addFries ? [`Add fries ${money(ADD_FRIES_PRICE)}`] : []),
    ...(item.note ? [item.note] : []),
  ];
  if (!parts.length) return null;
  return (
    <span className="mt-3 flex flex-wrap gap-1.5">
      {parts.map((part) => (
        <span
          key={part}
          className={`micro rounded-[2px] border px-2.5 py-0.5 font-roman uppercase ${
            onOlive
              ? "border-cream/25 text-cream/60"
              : "border-olive/25 text-olive/60"
          }`}
        >
          {part}
        </span>
      ))}
    </span>
  );
}

/** One graded, matted photo — the treatment every menu image shares. */
function PlatePhoto({
  item,
  onOlive,
  sizes,
  aspect,
  width,
  height,
  uniform = false,
}: {
  item: MenuItem;
  onOlive: boolean;
  sizes: string;
  aspect: string;
  width: number;
  height: number;
  uniform?: boolean;
}) {
  // In the uniform grid every plate is framed identically — no per-dish
  // art-direction that would change one card's crop or proportions.
  const art = uniform ? undefined : SIGNATURE_ART[item.slug];
  return (
    <div
      className={`relative overflow-hidden rounded-[2px] ${
        onOlive ? "bg-cream p-1.5" : "border border-olive/20 bg-cream-soft p-2"
      }`}
    >
      <div className={`overflow-hidden ${art?.aspect ?? aspect}`}>
        <div className={`h-full w-full ${art?.zoom ?? ""}`}>
          <Image
            src={item.image}
            placeholder="blur"
            blurDataURL={BLUR[item.slug]}
            alt={item.imageAlt}
            width={width}
            height={height}
            sizes={sizes}
            className="photo-grade h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
            style={
              art
                ? undefined
                : item.crop
                  ? { objectPosition: item.crop }
                  : undefined
            }
          />
        </div>
      </div>
    </div>
  );
}

/**
 * Dish card — every plate in a course set identically: a matted photo,
 * the name drawn out to a quiet price, description, tags. No dish is
 * featured; each carries the same size and weight in the grid.
 */
function DishCard({
  item,
  onOlive,
  delay,
}: {
  item: MenuItem;
  onOlive: boolean;
  delay: (typeof STAGGER)[number];
}) {
  return (
    <Reveal animation="anim-fade" delay={delay}>
      <Link href={`/menu/${item.slug}`} className="group block">
        <PlatePhoto
          item={item}
          onOlive={onOlive}
          uniform
          sizes="(max-width: 640px) 90vw, 360px"
          aspect="aspect-[4/3]"
          width={880}
          height={660}
        />
        <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3
            className={`font-display text-2xl leading-tight transition-colors ${
              onOlive
                ? "text-cream group-hover:text-terracotta-soft"
                : "text-ink group-hover:text-terracotta"
            }`}
          >
            {item.name}
          </h3>
          <span aria-hidden className="min-w-[2.5rem] flex-1 -translate-y-[0.3em]">
            <span className="divider-line block w-full origin-left border-b border-current opacity-20 group-hover:opacity-40" />
          </span>
          <span
            className={`shrink-0 font-roman text-sm tracking-[0.12em] ${
              onOlive ? "text-cream/70" : "text-olive/70"
            }`}
          >
            {money(item.price)}
          </span>
        </div>
        <p
          className={`mt-2 font-body text-[0.95rem] font-light leading-relaxed ${
            onOlive ? "text-cream/60" : "text-ink/60"
          }`}
        >
          {item.description}
        </p>
        {item.proteins && (
          <p
            className={`mt-2.5 font-body text-[0.82rem] font-light leading-relaxed ${
              onOlive ? "text-cream/50" : "text-ink/50"
            }`}
          >
            {item.proteins.map((p, i) => (
              <span key={p.name}>
                {i > 0 && <span aria-hidden> · </span>}
                {p.name}
                {p.upcharge !== 0 && (
                  <span className="font-roman tracking-[0.08em]">
                    {" "}
                    {upcharge(p.upcharge)}
                  </span>
                )}
              </span>
            ))}
          </p>
        )}
        <DishTags item={item} onOlive={onOlive} />
      </Link>
    </Reveal>
  );
}

/**
 * Course threshold — plumb line, ghost numeral, bare numeral, title,
 * note. The stone-door moment at the head of every course.
 */
function Threshold({
  category,
  onOlive,
  hideNote = false,
}: {
  category: MenuCategory;
  onOlive: boolean;
  hideNote?: boolean;
}) {
  return (
    <Reveal className="relative text-center">
      {/* Ghost numeral, centred behind the title. */}
      <span
        aria-hidden
        className={`pointer-events-none absolute inset-x-0 top-0 select-none font-display text-[7rem] leading-none lg:-top-6 lg:text-[10rem] ${
          onOlive ? "text-cream/[0.07]" : "text-olive/[0.07]"
        }`}
      >
        {category.numeral}
      </span>
      <div className="relative">
        <p
          className={`eyebrow-lg font-roman uppercase ${
            onOlive ? "text-terracotta-soft" : "text-terracotta"
          }`}
        >
          {category.numeral}
        </p>
        <h2 className="mt-4 font-display text-5xl font-medium">
          {category.title}
        </h2>
        {!hideNote && (
          <p className="mt-5 font-body text-base font-light italic opacity-60">
            {category.note}
          </p>
        )}
      </div>
    </Reveal>
  );
}

/** Watermark medallion for the deep-olive courses. */
function OliveWatermark({ flip }: { flip?: boolean }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.05]"
    >
      <div
        className={`wm-70 absolute ${
          flip ? "-right-32 -top-32" : "-bottom-32 -left-32"
        }`}
      >
        <ScrollRotate speed={flip ? 0.015 : -0.015} className="h-full w-full">
          <Medallion className="h-full w-full text-cream" />
        </ScrollRotate>
      </div>
    </div>
  );
}

function CategorySection({
  category,
  index,
}: {
  category: MenuCategory;
  index: number;
}) {
  const onOlive = category.surface === "olive";

  return (
    <section
      id={category.id}
      className={`relative scroll-mt-12 overflow-hidden py-24 lg:py-32 ${
        onOlive ? "frame-inset bg-olive-deep text-cream" : "bg-cream text-ink"
      }`}
    >
      {onOlive && <OliveWatermark flip={index % 4 === 1} />}

      <div className="relative mx-auto max-w-4xl px-6">
        <Threshold category={category} onOlive={onOlive} />

        <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2">
          {category.items.map((item, i) => (
            <DishCard
              key={item.slug}
              item={item}
              onOlive={onOlive}
              delay={STAGGER[i % STAGGER.length]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Priced courses with no photographs: Sides & Extras, The Case (desserts)
 * and the Beverage Counter. Inscribed columns of name, rule and price, on
 * cream or deep olive to keep the menu's alternating rhythm.
 */
function CounterSection({ category }: { category: MenuCategory }) {
  const onOlive = category.surface === "olive";
  const isSides = category.id === "sides";
  const isCase = category.id === "the-case";
  const tone = onOlive
    ? {
        section: "frame-inset bg-olive-deep text-cream",
        group: "text-terracotta-soft",
        rule: "border-cream/15",
        name: "text-cream",
        size: "text-cream/45",
        desc: "text-cream/55",
        price: "text-cream/70",
        foot: "text-cream/50",
      }
    : {
        section: isCase
          ? "border-y border-olive/15 bg-cream-deep text-ink"
          : "bg-cream text-ink",
        group: "text-terracotta",
        rule: "border-ink/10",
        name: "text-ink",
        size: "text-olive/45",
        desc: "text-ink/55",
        price: "text-olive/70",
        foot: "text-ink/45",
      };

  return (
    <section
      id={category.id}
      className={`relative scroll-mt-12 overflow-hidden py-24 lg:py-32 ${tone.section}`}
    >
      {onOlive && <OliveWatermark flip />}
      <div className="relative mx-auto max-w-4xl px-6">
        <Threshold category={category} onOlive={onOlive} />

        <div className="mt-14 grid gap-x-12 gap-y-12 sm:grid-cols-2">
          {(category.counterGroups ?? []).map((group, gi) => (
            <Reveal
              key={group.title}
              animation="anim-fade"
              delay={STAGGER[gi % STAGGER.length]}
            >
              <h3 className={`eyebrow-lg font-roman uppercase ${tone.group}`}>
                {group.title}
              </h3>
              <ul className={`mt-5 border-t ${tone.rule}`}>
                {group.items.map((line) => (
                  <li key={line.name} className={`border-b py-3 ${tone.rule}`}>
                    <div className="flex items-baseline gap-3">
                      <span className={`font-display text-lg leading-tight ${tone.name}`}>
                        {line.name}
                      </span>
                      {line.size && (
                        <span className={`micro shrink-0 font-roman uppercase ${tone.size}`}>
                          {line.size}
                        </span>
                      )}
                      {line.tags?.includes("N") && (
                        <span
                          className={`micro shrink-0 font-roman uppercase ${tone.size}`}
                          title="Contains nuts"
                        >
                          N
                        </span>
                      )}
                      <span aria-hidden className="min-w-[1.5rem] flex-1">
                        <span className="block w-full border-b border-current opacity-15" />
                      </span>
                      <span className={`shrink-0 font-roman text-sm tracking-[0.12em] ${tone.price}`}>
                        {line.from && (
                          <span className="mr-1 font-body text-xs normal-case tracking-normal italic opacity-80">
                            from
                          </span>
                        )}
                        {line.from && " "}
                        {money(line.price)}
                      </span>
                    </div>
                    {line.description && (
                      <p className={`mt-1 font-body text-sm font-light leading-snug ${tone.desc}`}>
                        {line.description}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        {category.footnote && (
          <Reveal className="mt-12 text-center">
            <p className={`mx-auto max-w-lg font-body text-sm font-light italic leading-relaxed ${tone.foot}`}>
              {category.footnote}
            </p>
          </Reveal>
        )}

        {/* The sauces every build-to-order dish chooses from, said once. */}
        {isSides && (
          <Reveal className="mt-16 text-center">
            <h3 className="eyebrow-lg font-roman uppercase text-terracotta">
              House sauces
            </h3>
            <p className="mx-auto mt-4 max-w-lg font-body text-base font-light leading-relaxed text-ink/60">
              {SIGNATURE_SAUCES.join(" · ")}
            </p>
            <p className="mx-auto mt-6 max-w-lg font-body text-sm font-light italic leading-relaxed text-ink/45">
              Everything is prepared in a shared kitchen. Please tell us about
              any allergy before you order.
            </p>
          </Reveal>
        )}
        {isCase && (
          <Reveal className="mt-4 text-center">
            <p className={`mx-auto max-w-lg font-body text-sm font-light italic leading-relaxed ${tone.foot}`}>
              N contains nuts. Please tell us about any allergy before you order.
            </p>
            <Link
              href="/desserts"
              className="label mt-6 inline-block font-roman uppercase text-terracotta underline-offset-4 hover:underline"
            >
              More about Chef Elif&apos;s desserts
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}

export default function MenuPage() {
  const categories = menu;

  const navItems = categories.map((c) => ({
    id: c.id,
    numeral: c.numeral,
    title: c.title,
    shortLabel: c.shortLabel,
    surface: c.surface,
    anticipation: c.kind === "anticipation",
  }));

  return (
    <>
      <JsonLd data={buildMenuSchema(categories)} />
      <SiteHeader />
      <main id="main" className="flex-1 bg-cream">
        {/* Masthead — the tabula */}
        <header className="mx-auto max-w-6xl px-6 pb-14 pt-32 lg:pt-36">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Reveal delay="delay-1">
                <p className="eyebrow-lg font-roman uppercase text-terracotta">
                  {menuIntro.eyebrow}
                </p>
              </Reveal>
              <Reveal animation="anim-rise-lg" delay="delay-2">
                <h1 className="mt-4 font-display text-7xl font-medium leading-[0.95] text-olive lg:text-8xl">
                  {menuIntro.title}
                </h1>
              </Reveal>
            </div>
            <Reveal delay="delay-3" className="hidden lg:block">
              <p className="ml-auto max-w-sm text-right font-body text-lg font-light italic leading-relaxed text-ink/70">
                {menuIntro.line}
              </p>
            </Reveal>
          </div>

          <Reveal delay="delay-4" className="mt-14">
            <MenuIndex items={navItems} />
          </Reveal>
        </header>

        <MenuRail items={navItems} />

        {categories.map((category, i) =>
          category.kind === "counter" ? (
            <CounterSection key={category.id} category={category} />
          ) : (
            <CategorySection key={category.id} category={category} index={i} />
          )
        )}

        {/* Closing — the seal */}
        <section className="bg-cream px-6 py-24 text-center text-olive">
          <Reveal className="flex flex-col items-center">
            <Medallion animate variant="seal" className="h-20 w-20" />
            <p className="pull-quote mt-8 max-w-md text-ink/75">
              {isOpen() ? menuClosing.lineOpen : menuClosing.linePre}
            </p>
            <div className="mt-9 flex flex-col items-center gap-6 sm:flex-row sm:gap-8">
              <Link
                href={menuClosing.primary.href}
                className="label w-full max-w-xs rounded-[2px] bg-terracotta px-10 py-4 text-center font-roman uppercase text-cream transition-colors hover:bg-terracotta-deep sm:w-auto"
              >
                {menuClosing.primary.label}
              </Link>
              <a
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="label font-roman uppercase text-olive/60 underline-offset-4 transition-colors hover:text-olive hover:underline"
              >
                Directions
              </a>
            </div>
          </Reveal>
        </section>

        <MenuPlumbRail items={navItems} />
      </main>
      <SiteFooter />
    </>
  );
}
