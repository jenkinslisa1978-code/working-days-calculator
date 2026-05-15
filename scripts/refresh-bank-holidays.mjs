#!/usr/bin/env node
// Re-fetches the gov.uk bank holidays JSON. Run periodically (or in CI) to
// keep data/bank-holidays.json fresh so the prebuild staleness check passes.

import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const target = path.join(here, "..", "data", "bank-holidays.json");
const URL = "https://www.gov.uk/bank-holidays.json";

const res = await fetch(URL);
if (!res.ok) {
  console.error(`Fetch failed: ${res.status} ${res.statusText}`);
  process.exit(1);
}
const text = await res.text();
// Validate parseable JSON with the expected divisions before writing.
const parsed = JSON.parse(text);
for (const region of ["england-and-wales", "scotland", "northern-ireland"]) {
  if (!parsed[region]?.events?.length) {
    console.error(`Missing or empty region in fetched JSON: ${region}`);
    process.exit(1);
  }
}
writeFileSync(target, text);
console.log(`Refreshed ${target} (${text.length} bytes)`);
