import { CONTACT, MARKETING_SIGNUP_URL, SOCIALS } from "@/data/contact";

// Limra's email list lives in Toast (Marketing → Email subscribers), the
// same list the owners send campaigns from. Rather than collect addresses
// here, the site sends guests to Toast's own sign-up page, so every
// sign-up lands on that one list with Toast's consent and unsubscribe
// handling.

export default function NotifyForm({ open = false }: { open?: boolean }) {
  return (
    <div className="text-center">
      <a
        href={MARKETING_SIGNUP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block rounded-[2px] bg-terracotta px-10 py-4 font-roman text-[0.74rem] uppercase tracking-[0.2em] text-cream transition-colors hover:bg-terracotta-deep"
      >
        {open ? "Join the Limra list" : "Join the list"}
      </a>
      <p className="mt-5 font-body text-sm font-light italic text-ink/50">
        Opens our sign-up page on Toast, where we send our emails from.
        Unsubscribe any time.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        {SOCIALS.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[2px] border border-olive/40 px-6 py-2.5 font-roman text-[0.7rem] uppercase tracking-[0.18em] text-olive transition-colors hover:border-olive hover:bg-olive hover:text-cream"
          >
            {s.label}
          </a>
        ))}
        <a
          href={CONTACT.phoneHref}
          className="rounded-[2px] border border-olive/40 px-6 py-2.5 font-roman text-[0.7rem] uppercase tracking-[0.18em] text-olive transition-colors hover:border-olive hover:bg-olive hover:text-cream"
        >
          Call us
        </a>
      </div>
    </div>
  );
}
