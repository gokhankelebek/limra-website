"use client";

import { useSyncExternalStore } from "react";
import { CLOSED_DAY, hoursFor } from "@/data/contact";

// Live "open now" badge for the hero. The page itself is cached for up to an
// hour, so the open/closed call is made in the visitor's browser against the
// restaurant's own clock (Eastern), and re-checked every half minute.

const TZ = "America/New_York";

// What the badge says. Computed on the client from the restaurant's clock.
type State = { lead: string; detail: string; live: boolean };

function minutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function label(hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number);
  const hour = h % 12 || 12;
  return `${hour}${m ? `:${String(m).padStart(2, "0")}` : ""} ${h < 12 ? "am" : "pm"}`;
}

// Day of week and minutes since midnight, on the restaurant's clock.
function nowInEastern(): { day: string; t: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TZ,
    weekday: "long",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return { day: get("weekday"), t: Number(get("hour")) * 60 + Number(get("minute")) };
}

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const nextDay = (day: string) => DAYS[(DAYS.indexOf(day) + 1) % 7];

// The next day after `day` that Limra opens, and its opening time.
function nextOpening(day: string): { day: string; opens: string } {
  let d = nextDay(day);
  while (!hoursFor(d)) d = nextDay(d);
  return { day: d, opens: hoursFor(d)!.opens };
}

function compute(): string {
  const { day, t } = nowInEastern();
  const today = hoursFor(day);
  const state = ((): State => {
    if (today && t < minutes(today.opens)) {
      return { lead: "Opens today", detail: `at ${label(today.opens)}`, live: false };
    }
    if (today && t < minutes(today.closes)) {
      return { lead: "Open now", detail: `until ${label(today.closes)}`, live: true };
    }
    const next = nextOpening(day);
    const when =
      next.day === nextDay(day)
        ? `opens ${label(next.opens)} tomorrow`
        : `opens ${next.day} at ${label(next.opens)}`;
    return { lead: today ? "Closed now" : `Closed ${CLOSED_DAY}s`, detail: when, live: false };
  })();
  // useSyncExternalStore needs a stable snapshot, so return a string.
  return JSON.stringify(state);
}

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 30_000);
  document.addEventListener("visibilitychange", onChange);
  return () => {
    window.clearInterval(id);
    document.removeEventListener("visibilitychange", onChange);
  };
}

export default function OpenStatus({ className = "" }: { className?: string }) {
  // null on the server and during hydration: render the static hours line,
  // which is also what visitors without JavaScript see.
  const snapshot = useSyncExternalStore<string | null>(subscribe, compute, () => null);
  const copy: State | null = snapshot ? JSON.parse(snapshot) : null;
  const live = copy?.live ?? false;

  return (
    <p
      role="status"
      className={`inline-flex items-center gap-3 border border-olive/25 bg-cream-soft/80 px-5 py-2.5 font-roman text-[0.72rem] uppercase tracking-[0.2em] text-olive ${className}`}
    >
      <span aria-hidden className="relative flex h-2 w-2">
        {live && (
          <span className="absolute inline-flex h-full w-full rounded-full bg-olive-soft opacity-60 motion-safe:animate-ping" />
        )}
        <span
          className={`relative inline-flex h-2 w-2 rounded-full ${
            copy === null || live ? "bg-olive-soft" : "bg-terracotta"
          }`}
        />
      </span>
      {copy ? (
        <span>
          {copy.lead}
          <span className="text-olive/60"> · {copy.detail}</span>
        </span>
      ) : (
        <span>
          Now open
          <span className="text-olive/60"> · 11 am – 9 pm · Sun from 10 am · Closed Tue</span>
        </span>
      )}
    </p>
  );
}
