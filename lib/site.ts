export const SITE_NAME = "Working Days Calculator UK";
export const SITE_TAGLINE =
  "Add, subtract, and count UK working days — bank-holiday aware.";

// Set NEXT_PUBLIC_SITE_URL in the deploy environment once the domain is live.
// Accept "domain.co.uk" as well as "https://domain.co.uk" so a missing scheme
// in an env var doesn't crash the build.
function normalizeSiteUrl(raw: string | undefined): string {
  const trimmed = raw?.trim().replace(/\/+$/, "");
  if (!trimmed) return "https://workingdayscalculator.co.uk";
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

export const SITE_URL = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

/** Sister site in the portfolio — used for cross-linking. */
export const SISTER_SITE = {
  name: "UK Holiday Pay Calculator",
  url: "https://holidaypaycalculator.co.uk",
  description:
    "Holiday entitlement and pay under the Working Time Regulations — covers full-time, part-time, zero-hours, and term-time workers.",
};

export const NAV_LINKS = [
  { href: "/", label: "Calculator" },
  { href: "/days-between-dates", label: "Days between dates" },
  { href: "/working-days-in-year/2026", label: "Working days in 2026" },
  { href: "/bank-holidays/2026", label: "UK bank holidays" },
  { href: "/guides", label: "Guides" },
];
