// Years we prerender landing pages for. Bank holiday data must cover all of these.
export const SUPPORTED_YEARS = [2024, 2025, 2026, 2027, 2028] as const;
export type SupportedYear = (typeof SUPPORTED_YEARS)[number];

export function isSupportedYear(year: number): year is SupportedYear {
  return (SUPPORTED_YEARS as readonly number[]).includes(year);
}
