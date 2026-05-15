import bankHolidaysJson from "@/data/bank-holidays.json";

export type Region = "england-and-wales" | "scotland" | "northern-ireland";

export const REGIONS: Region[] = [
  "england-and-wales",
  "scotland",
  "northern-ireland",
];

export const REGION_LABEL: Record<Region, string> = {
  "england-and-wales": "England & Wales",
  scotland: "Scotland",
  "northern-ireland": "Northern Ireland",
};

export interface BankHoliday {
  title: string;
  date: string; // YYYY-MM-DD
  notes: string;
  bunting: boolean;
}

interface Division {
  division: string;
  events: BankHoliday[];
}

type BankHolidaysFile = Record<Region, Division>;

const data = bankHolidaysJson as BankHolidaysFile;

const dateSetCache = new Map<Region, Set<string>>();

function buildDateSet(region: Region): Set<string> {
  const cached = dateSetCache.get(region);
  if (cached) return cached;
  const set = new Set(data[region].events.map((e) => e.date));
  dateSetCache.set(region, set);
  return set;
}

export function isBankHoliday(isoDate: string, region: Region): boolean {
  return buildDateSet(region).has(isoDate);
}

export function getBankHolidaysForYear(
  year: number,
  region: Region,
): BankHoliday[] {
  return data[region].events.filter((e) => e.date.startsWith(`${year}-`));
}

export function getBankHolidaysInRange(
  startIso: string,
  endIso: string,
  region: Region,
): BankHoliday[] {
  return data[region].events.filter(
    (e) => e.date >= startIso && e.date <= endIso,
  );
}

export function getAvailableYears(region: Region): number[] {
  const years = new Set<number>();
  for (const e of data[region].events) {
    years.add(Number(e.date.slice(0, 4)));
  }
  return [...years].sort((a, b) => a - b);
}

/**
 * Latest year fully covered across every region.
 * Used for build-time staleness check and for "out of range" UI warnings.
 */
export function getDataCoverageEnd(): { lastYear: number; lastDate: string } {
  let lastDate = "";
  for (const region of REGIONS) {
    const events = data[region].events;
    const max = events[events.length - 1].date;
    if (!lastDate || max > lastDate) lastDate = max;
  }
  return { lastYear: Number(lastDate.slice(0, 4)), lastDate };
}
