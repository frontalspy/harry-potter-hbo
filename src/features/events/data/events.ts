import type { EventInfo, EventKey } from "../../../types";
import { discoursePool } from "./pools/discourse";
import { finalePool } from "./pools/finale";
import { premierePool } from "./pools/premiere";
import { seasonPool } from "./pools/season";

export const EVENT_KEYS: EventKey[] = [
  "season",
  "premiere",
  "generic",
  "finale",
  "discourse",
];

export const DEFAULT_EVENT: EventKey = "season";

export const EVENTS: Record<EventKey, EventInfo> = {
  season: {
    key: "season",
    name: "Season 1: Philosopher's Stone",
    short: "Whole season",
    when: "8 episodes · Dec 2026 to Feb 2027",
    freeLabel: "FREE",
    freeSub: "Still not worth it.",
    pool: seasonPool,
  },
  premiere: {
    key: "premiere",
    name: "Premiere: Episodes 1–2",
    short: "Premiere",
    when: "25 Dec 2026 · rewatch card",
    freeLabel: "FREE",
    freeSub: "Return to sender.",
    pool: premierePool,
  },
  generic: {
    key: "generic",
    name: "Any Episode Night",
    short: "Any episode",
    when: "Sundays from 3 Jan (US)",
    freeLabel: "FREE",
    freeSub: "Lower your hopes.",
    pool: { predictions: [], memes: [] },
  },
  finale: {
    key: "finale",
    name: "The Finale",
    short: "Finale",
    when: "Episode 8 · Feb 2027",
    freeLabel: "FREE",
    freeSub: "You survived it.",
    pool: finalePool,
  },
  discourse: {
    key: "discourse",
    name: "The Discourse",
    short: "Discourse",
    when: "While scrolling",
    freeLabel: "FREE",
    freeSub: "It's probably you.",
    pool: discoursePool,
  },
};
