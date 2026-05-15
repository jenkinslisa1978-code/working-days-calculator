export const SITE_NAME = "Working Days Calculator UK";
export const SITE_TAGLINE =
  "Add, subtract, and count UK working days — bank-holiday aware.";

// Set NEXT_PUBLIC_SITE_URL in the deploy environment once the domain is live.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://workingdayscalculator.co.uk";

export const NAV_LINKS = [
  { href: "/", label: "Calculator" },
  { href: "/days-between-dates", label: "Days between dates" },
  { href: "/working-days-in-year/2026", label: "Working days in 2026" },
  { href: "/bank-holidays/2026", label: "UK bank holidays" },
];
