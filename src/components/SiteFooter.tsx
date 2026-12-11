import Link from "next/link";
import Medallion from "./Medallion";
import Wordmark from "./Wordmark";
import { isOpen } from "@/data/opening";
import {
  ADDRESS_LINES,
  CONTACT,
  DIRECTIONS_URL,
  getHoursSummary,
  MARKETING_SIGNUP_URL,
  SOCIALS,
} from "@/data/contact";

const COLS = [
  {
    title: "Explore",
    links: [
      { label: "Menu", href: "/menu" },
      { label: "Desserts", href: "/desserts" },
      { label: "Our story", href: "/story" },
      { label: "Catering", href: "/catering" },
      { label: "Events", href: "/events" },
      { label: "Gallery", href: "/gallery" },
    ],
  },
  {
    title: "Visit",
    links: [
      { label: "Find us", href: "/visit" },
      { label: "Updates", href: "/updates" },
    ],
  },
];

export default function SiteFooter() {
  const open = isOpen();
  return (
    <footer className="bg-cream-soft text-olive">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-3 text-olive">
              <Medallion className="h-11 w-11" />
              <span className="sr-only">Limra home</span>
              <Wordmark aria-hidden className="w-[5.5rem]" />
            </Link>
            <p className="mt-5 max-w-xs font-body text-base font-light leading-relaxed text-ink/70">
              A modern Mediterranean table, named for an ancient city.
            </p>
            <a
              href={MARKETING_SIGNUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="label mt-6 inline-block rounded-[2px] border border-olive/40 px-6 py-3 font-roman uppercase text-olive transition-colors hover:border-olive hover:bg-olive hover:text-cream"
            >
              Join the Limra list
            </a>
          </div>

          {COLS.map((col) => (
            <div key={col.title}>
              <p className="label font-roman uppercase text-terracotta-deep">
                {col.title}
              </p>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="font-body text-base text-ink/75 transition-colors hover:text-terracotta"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <p className="label font-roman uppercase text-terracotta-deep">
              Find us
            </p>
            <p className="mt-5 font-body text-base font-light leading-relaxed text-ink/70">
              <a
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-terracotta"
              >
                {ADDRESS_LINES[0]}
                <br />
                {ADDRESS_LINES[1]}
              </a>
              <br />
              <a
                href={CONTACT.phoneHref}
                className="transition-colors hover:text-terracotta"
              >
                {CONTACT.phoneDisplay}
              </a>
              <br />
              <a
                href={CONTACT.emailHref}
                className="transition-colors hover:text-terracotta"
              >
                {CONTACT.email}
              </a>
              <br />
              {getHoursSummary(open)}
            </p>
            <p className="micro mt-5 font-roman uppercase text-olive/85">
              {SOCIALS.map((s, i) => (
                <span key={s.label}>
                  {i > 0 && " · "}
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-terracotta"
                  >
                    {s.label}
                  </a>
                </span>
              ))}
            </p>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-olive/15 pt-8 text-ink/70 md:flex-row md:items-center">
          <p className="font-body text-sm">
            © {new Date().getFullYear()} Limra Mediterranean Restaurant
            <span className="mx-2 text-olive/30">·</span>
            <Link
              href="/privacy"
              className="transition-colors hover:text-terracotta"
            >
              Privacy
            </Link>
          </p>
          <p className="micro font-roman uppercase">
            Limra · Can &amp; Elif
          </p>
        </div>
      </div>
    </footer>
  );
}
