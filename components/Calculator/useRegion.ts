"use client";

import { useEffect, useState } from "react";
import { REGIONS, type Region } from "@/lib/bankHolidays";

const STORAGE_KEY = "wdc-region";

export function useRegion(): [Region, (r: Region) => void] {
  const [region, setRegion] = useState<Region>("england-and-wales");

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored && (REGIONS as string[]).includes(stored)) {
        setRegion(stored as Region);
      }
    } catch {
      /* localStorage unavailable (private mode) — ignore */
    }
  }, []);

  const update = (r: Region) => {
    setRegion(r);
    try {
      localStorage.setItem(STORAGE_KEY, r);
    } catch {
      /* ignore */
    }
  };

  return [region, update];
}
