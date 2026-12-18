/** Replace {name} placeholders. Kept separate so client components don't bundle the dictionary. */
export const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, n) => String(v[n]));
