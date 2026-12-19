import { z } from "zod";

const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "use YYYY-MM-DD");

export const PatchMeta = z.object({
  patch: z.string().regex(/^\d\.\d{2}[a-z]?$/, 'patch like "7.42" or "7.42a"'),
  // evergreen = macro idea that survives letter patches; it never shows "Needs review"
  evergreen: z.boolean().default(false),
  lastUpdated: date,
  patchNotesSummary: z.string().optional(),
});

// A place on the tactical board: a named point of interest (see lib/map.ts) or [x, y] in 0..100.
export const Place = z.union([z.string(), z.tuple([z.number(), z.number()])]);

export const Token = z.object({
  id: z.string(),
  kind: z.enum(["ally", "enemy", "allyCreeps", "enemyCreeps", "ward", "sentry", "smoke"]),
  at: Place,
  label: z.string().max(3).optional(), // shown inside the token, e.g. "1".."5"
  hero: z.string().optional(), // hero id -> portrait
});

export const Arrow = z.object({
  from: Place,
  to: Place,
  tone: z.enum(["ally", "enemy", "neutral"]).default("ally"),
  dashed: z.boolean().default(false),
});

export const Step = z.object({
  title: z.string(),
  text: z.string(),
  tokens: z.array(Token).default([]), // upserted onto the previous step's tokens by id
  remove: z.array(z.string()).default([]),
  arrows: z.array(Arrow).default([]),
  focus: Place.optional(), // pulsing ring
});

export const Scenario = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string(),
  situation: z.string(),
  takeaway: z.string(),
  meta: PatchMeta,
  steps: z.array(Step).min(2),
});

export const Phase = z.object({
  id: z.enum(["laning", "mid", "late"]),
  goals: z.array(z.string()).min(1),
  doThis: z.array(z.string()).min(1),
  avoid: z.array(z.string()).min(1),
});

export const Timing = z.object({
  at: z.string(), // "6:00", "every 2:00", "~15:00"
  what: z.string(),
  why: z.string(),
});

export const Role = z.object({
  id: z.enum(["pos1", "pos2", "pos3", "pos4", "pos5"]),
  pos: z.number().int().min(1).max(5),
  name: z.string(),
  tagline: z.string(),
  summary: z.string(),
  mindset: z.array(z.string()).min(1),
  meta: PatchMeta,
  phases: z.array(Phase).length(3),
  timings: z.array(Timing),
  scenarios: z.array(Scenario).min(1),
});

const Note = z.object({ hero: z.string(), why: z.string() });

/** One stretch of a game (0-10, 10-20, 20-30, 30+ min, by position in the list). */
export const TimelinePhase = z.object({
  title: z.string(),
  goal: z.string(),
  /** the spell and farm routine to repeat in this stretch */
  loop: z.string(),
  tips: z.array(z.string()).min(1).max(4),
  avoid: z.string(),
  ahead: z.string(),
  behind: z.string(),
});

export const Hero = z.object({
  id: z.string().regex(/^[a-z_]+$/), // OpenDota short name, e.g. "juggernaut"
  role: Role.shape.id,
  meta: PatchMeta,
  identity: z.string(),
  difficulty: z.enum(["Easy", "Medium", "Hard"]),
  curve: z.object({ early: z.number().min(1).max(5), mid: z.number().min(1).max(5), late: z.number().min(1).max(5) }),
  spikes: z.array(Timing).min(1),
  teamfight: z.object({ target: z.string(), position: z.string(), commit: z.string() }),
  strongAgainst: z.array(Note),
  weakAgainst: z.array(Note),
  synergies: z.array(Note),
  timeline: z.array(TimelinePhase).length(4).optional(),
  scenarios: z.array(Scenario).min(1),
});

export type PatchMeta = z.infer<typeof PatchMeta>;
export type Place = z.infer<typeof Place>;
export type Token = z.infer<typeof Token>;
export type Step = z.infer<typeof Step>;
export type Scenario = z.infer<typeof Scenario>;
export type Role = z.infer<typeof Role>;
export type Hero = z.infer<typeof Hero>;
export type TimelinePhase = z.infer<typeof TimelinePhase>;
// content files are written against the input shape (defaults optional)
export type RoleInput = z.input<typeof Role>;
export type HeroInput = z.input<typeof Hero>;
