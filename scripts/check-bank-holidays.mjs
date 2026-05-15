#!/usr/bin/env node
// Fails the build if data/bank-holidays.json hasn't been refreshed in 90 days.
// gov.uk publishes the file at https://www.gov.uk/bank-holidays.json — refresh
// with `npm run refresh:bank-holidays`.

import { statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const target = path.join(here, "..", "data", "bank-holidays.json");
const MAX_AGE_DAYS = 90;

try {
  const stats = statSync(target);
  const ageMs = Date.now() - stats.mtimeMs;
  const ageDays = Math.floor(ageMs / 86_400_000);
  if (ageDays > MAX_AGE_DAYS) {
    console.error(
      `bank-holidays.json is ${ageDays} days old (max ${MAX_AGE_DAYS}). ` +
        "Refresh with `npm run refresh:bank-holidays`.",
    );
    process.exit(1);
  }
  console.log(`bank-holidays.json is ${ageDays} days old — OK.`);
} catch (err) {
  console.error("Could not stat data/bank-holidays.json:", err.message);
  process.exit(1);
}
