export const catalogueIds = [
  1, 3, 4, 6, 7, 8, 9, 10, 11, 12, 13, 15, 17, 18, 19, 20, 21, 22,
] as const;
export function canonicalExperiment(id: number) {
  return id === 2 || id === 5 ? 1 : id === 14 ? 13 : id === 16 ? 15 : id;
}
export function legacyMode(id: number) {
  return id === 2
    ? "accelerated"
    : id === 5
      ? "force"
      : id === 14
        ? "wing"
        : undefined;
}
export function experimentRoute(id: number, mode?: string) {
  const m = mode || legacyMode(id);
  return "/experiment/" + canonicalExperiment(id) + (m ? "?mode=" + m : "");
}
export function normalizeRoute(route: string) {
  const m = route.match(/^\/experiment\/(\d+)(.*)$/);
  return m && [2, 5, 14, 16].includes(+m[1]) ? experimentRoute(+m[1]) : route;
}
export function normalizeLearning(
  value: { favorites?: unknown; last?: unknown; lastMode?: unknown } | null,
) {
  const valid = (v: unknown): v is number =>
    typeof v === "number" &&
    catalogueIds.includes(
      canonicalExperiment(v) as (typeof catalogueIds)[number],
    );
  const last = valid(value?.last)
    ? canonicalExperiment(value!.last as number)
    : null;
  return {
    favorites: Array.isArray(value?.favorites)
      ? [...new Set(value.favorites.filter(valid).map(canonicalExperiment))]
      : [],
    last,
    lastMode: valid(value?.last)
      ? legacyMode(value!.last as number) ||
        (typeof value?.lastMode === "string" ? value.lastMode : undefined)
      : undefined,
  };
}
