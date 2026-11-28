/** The genres offered when creating or editing a project. A project may hold others (seed data, API). */
export const GENRES = ['High Fantasy', 'Sci-Fi', 'Grimdark', 'Steampunk', 'Cyberpunk', 'Other'] as const;

/** The built-in genres plus any extra ones (sorted), without duplicates. */
export function withGenres(extra: readonly (string | null | undefined)[]): string[] {
  const builtIn: readonly string[] = GENRES;
  const others = extra
    .filter((g): g is string => !!g && !builtIn.includes(g))
    .filter((g, i, all) => all.indexOf(g) === i)
    .sort((a, b) => a.localeCompare(b));
  return [...builtIn, ...others];
}
