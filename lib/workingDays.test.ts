import { describe, it, expect } from "vitest";
import {
  addWorkingDays,
  countWorkingDaysBetween,
  getBankHolidays,
  getWorkingDaysInRange,
  isWorkingDay,
  nextWorkingDay,
  parseISO,
  previousWorkingDay,
  toISO,
  workingDaysInMonth,
  workingDaysInYear,
} from "./workingDays";
import type { Region, WorkingDayOptions } from "./workingDays";

const ew = (overrides: Partial<WorkingDayOptions> = {}): WorkingDayOptions => ({
  region: "england-and-wales",
  ...overrides,
});
const scot = (overrides: Partial<WorkingDayOptions> = {}): WorkingDayOptions => ({
  region: "scotland",
  ...overrides,
});
const ni = (overrides: Partial<WorkingDayOptions> = {}): WorkingDayOptions => ({
  region: "northern-ireland",
  ...overrides,
});

describe("parseISO / toISO", () => {
  it("round-trips", () => {
    expect(toISO(parseISO("2026-03-15"))).toBe("2026-03-15");
  });
  it("rejects bad dates", () => {
    expect(() => parseISO("2026-02-30")).toThrow();
    expect(() => parseISO("not-a-date")).toThrow();
  });
  it("parses as UTC midnight", () => {
    expect(parseISO("2026-01-01").getUTCHours()).toBe(0);
  });
});

describe("isWorkingDay", () => {
  it("Saturday is not a working day", () => {
    // 2026-03-14 is a Saturday
    expect(isWorkingDay(parseISO("2026-03-14"), ew())).toBe(false);
  });
  it("Sunday is not a working day", () => {
    expect(isWorkingDay(parseISO("2026-03-15"), ew())).toBe(false);
  });
  it("Christmas Day is not a working day (E&W)", () => {
    expect(isWorkingDay(parseISO("2026-12-25"), ew())).toBe(false);
  });
  it("Easter Monday is not a working day in E&W but is in Scotland", () => {
    // 2026-04-06 Easter Monday — bank holiday in E&W/NI but not Scotland
    expect(isWorkingDay(parseISO("2026-04-06"), ew())).toBe(false);
    expect(isWorkingDay(parseISO("2026-04-06"), scot())).toBe(true);
  });
  it("St Patrick's Day is a bank holiday in NI but not E&W", () => {
    expect(isWorkingDay(parseISO("2026-03-17"), ni())).toBe(false);
    expect(isWorkingDay(parseISO("2026-03-17"), ew())).toBe(true);
  });
  it("a normal Wednesday is a working day", () => {
    expect(isWorkingDay(parseISO("2026-03-18"), ew())).toBe(true);
  });
  it("respects includeWeekends=true", () => {
    expect(isWorkingDay(parseISO("2026-03-14"), ew({ includeWeekends: true }))).toBe(true);
  });
  it("respects includeBankHolidays=false", () => {
    expect(
      isWorkingDay(parseISO("2026-12-25"), ew({ includeBankHolidays: false })),
    ).toBe(true);
  });
});

describe("addWorkingDays — spec test cases", () => {
  it("add 5 working days to Fri 25 Dec 2026 (E&W)", () => {
    // Skipping: 26 (Sat), 27 (Sun), 28 (Mon Boxing Day substitute),
    //          1 Jan 2027 (Fri NYD), 2 (Sat), 3 (Sun).
    // Days counted: 29 Dec, 30 Dec, 31 Dec, 4 Jan, 5 Jan
    // Note: spec briefing says "Mon 5 Jan 2027" but 5 Jan 2027 is a Tuesday;
    // the math is right and the spec wording is loose.
    const result = addWorkingDays(parseISO("2026-12-25"), 5, ew());
    expect(toISO(result)).toBe("2027-01-05");
    expect(result.getUTCDay()).toBe(2); // Tuesday
  });

  it("add 1 working day to a Friday gives the following Monday", () => {
    // 2026-02-13 is a Friday; no bank holidays around it
    const result = addWorkingDays(parseISO("2026-02-13"), 1, ew());
    expect(toISO(result)).toBe("2026-02-16");
    expect(result.getUTCDay()).toBe(1); // Monday
  });

  it("subtract 1 working day from a Monday gives the previous Friday", () => {
    const result = addWorkingDays(parseISO("2026-02-16"), -1, ew());
    expect(toISO(result)).toBe("2026-02-13");
    expect(result.getUTCDay()).toBe(5); // Friday
  });

  it("returns the start unchanged when daysToAdd is 0", () => {
    const start = parseISO("2026-03-15");
    expect(addWorkingDays(start, 0, ew())).toBe(start);
  });

  it("throws on non-integer input", () => {
    expect(() => addWorkingDays(parseISO("2026-01-01"), 1.5, ew())).toThrow();
    expect(() => addWorkingDays(parseISO("2026-01-01"), Number.NaN, ew())).toThrow();
  });
});

describe("countWorkingDaysBetween", () => {
  it("Mon to Fri inclusive of both ends = 5", () => {
    expect(
      countWorkingDaysBetween(
        parseISO("2026-03-16"), // Mon
        parseISO("2026-03-20"), // Fri
        ew(),
      ),
    ).toBe(5);
  });

  it("symmetric — order of args doesn't matter", () => {
    const a = countWorkingDaysBetween(parseISO("2026-01-01"), parseISO("2026-03-31"), ew());
    const b = countWorkingDaysBetween(parseISO("2026-03-31"), parseISO("2026-01-01"), ew());
    expect(a).toBe(b);
  });

  it("excludes start when inclusiveStart=false", () => {
    expect(
      countWorkingDaysBetween(parseISO("2026-03-16"), parseISO("2026-03-20"), {
        ...ew(),
        inclusiveStart: false,
      }),
    ).toBe(4);
  });

  it("excludes end when inclusiveEnd=false", () => {
    expect(
      countWorkingDaysBetween(parseISO("2026-03-16"), parseISO("2026-03-20"), {
        ...ew(),
        inclusiveEnd: false,
      }),
    ).toBe(4);
  });
});

describe("annual & monthly totals — 2026", () => {
  // 2026: 365 days. 1 Jan = Thu, 31 Dec = Thu. 52 Saturdays + 52 Sundays = 104 weekend days.
  // E&W bank holidays on weekdays in 2026: NYD, Good Fri, Easter Mon, Early May,
  // Spring, Summer, Christmas (Fri), Boxing Day substitute (Mon) = 8
  // → 365 − 104 − 8 = 253
  it("E&W 2026 has 253 working days", () => {
    expect(workingDaysInYear(2026, ew())).toBe(253);
  });

  // Scotland 2026: 2nd Jan (Fri), Good Fri, Early May, Spring, World Cup,
  // Summer, St Andrew's, Christmas (Fri), Boxing Day substitute, NYD = 10 weekday holidays
  // → 365 − 104 − 10 = 251
  it("Scotland 2026 has 251 working days", () => {
    expect(workingDaysInYear(2026, scot())).toBe(251);
  });

  it("Scotland and E&W differ in 2026", () => {
    expect(workingDaysInYear(2026, scot())).not.toBe(workingDaysInYear(2026, ew()));
  });

  it("E&W working days in March 2026 = 22 (no bank holidays)", () => {
    expect(workingDaysInMonth(2026, 3, ew())).toBe(22);
  });

  it("NI working days in March 2026 = 21 (St Patrick's Day)", () => {
    expect(workingDaysInMonth(2026, 3, ni())).toBe(21);
  });
});

describe("getBankHolidays", () => {
  it("returns substitute-flagged days for E&W around Christmas 2026", () => {
    const holidays = getBankHolidays(
      parseISO("2026-12-20"),
      parseISO("2026-12-31"),
      "england-and-wales",
    );
    const boxing = holidays.find((h) => h.name === "Boxing Day");
    expect(boxing).toBeDefined();
    expect(boxing?.substitute).toBe(true);
    expect(toISO(boxing!.date)).toBe("2026-12-28");
  });
});

describe("nextWorkingDay / previousWorkingDay", () => {
  it("nextWorkingDay on a Saturday returns the following Monday", () => {
    expect(toISO(nextWorkingDay(parseISO("2026-03-14"), ew()))).toBe("2026-03-16");
  });
  it("nextWorkingDay on a working day returns the same date", () => {
    expect(toISO(nextWorkingDay(parseISO("2026-03-16"), ew()))).toBe("2026-03-16");
  });
  it("previousWorkingDay on Christmas Day (Fri) returns 24 Dec", () => {
    expect(toISO(previousWorkingDay(parseISO("2026-12-25"), ew()))).toBe("2026-12-24");
  });
});

describe("getWorkingDaysInRange", () => {
  it("returns an array containing every working day, in order", () => {
    const days = getWorkingDaysInRange(
      parseISO("2026-03-16"), // Mon
      parseISO("2026-03-20"), // Fri
      ew(),
    );
    expect(days.map(toISO)).toEqual([
      "2026-03-16",
      "2026-03-17",
      "2026-03-18",
      "2026-03-19",
      "2026-03-20",
    ]);
  });

  it("skips bank holidays for the chosen region", () => {
    // Easter week 2026: Good Friday Apr 3, Easter Monday Apr 6
    const days = getWorkingDaysInRange(
      parseISO("2026-04-01"),
      parseISO("2026-04-10"),
      ew(),
    );
    expect(days.map(toISO)).toEqual([
      "2026-04-01", // Wed
      "2026-04-02", // Thu
      // 2026-04-03 Good Friday — skipped
      // weekend
      // 2026-04-06 Easter Monday — skipped
      "2026-04-07",
      "2026-04-08",
      "2026-04-09",
      "2026-04-10",
    ]);
  });
});

describe("edge cases", () => {
  const regions: Region[] = ["england-and-wales", "scotland", "northern-ireland"];
  it("year boundary — adding past New Year keeps correct UTC math", () => {
    for (const region of regions) {
      const result = addWorkingDays(parseISO("2026-12-30"), 3, { region });
      // The exact landing date varies by region but it must be in 2027 and a working day.
      expect(toISO(result) >= "2027-01-01").toBe(true);
      expect(isWorkingDay(result, { region })).toBe(true);
    }
  });

  it("adding then subtracting the same N working days returns the start (when start is a working day)", () => {
    const start = parseISO("2026-06-10"); // Wednesday
    expect(toISO(start)).toBe("2026-06-10");
    const out = addWorkingDays(addWorkingDays(start, 20, ew()), -20, ew());
    expect(toISO(out)).toBe("2026-06-10");
  });
});
