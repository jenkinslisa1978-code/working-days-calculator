// Reserves a fixed-height container so AdSense ads do not cause layout shift.
// Renders nothing visible until ENABLE_ADS is flipped on (post-approval).
// At that point this becomes the <ins class="adsbygoogle" /> wrapper.

import { cn } from "@/lib/cn";

const ENABLE_ADS = false;

interface Props {
  /** Roughly: "leaderboard" 90px, "rectangle" 250px, "in-content" 280px. */
  variant?: "leaderboard" | "rectangle" | "in-content";
  className?: string;
}

const HEIGHTS: Record<NonNullable<Props["variant"]>, string> = {
  leaderboard: "min-h-[90px]",
  rectangle: "min-h-[250px]",
  "in-content": "min-h-[280px]",
};

export default function AdSlot({ variant = "in-content", className }: Props) {
  return (
    <div
      aria-hidden
      className={cn(
        HEIGHTS[variant],
        "my-6 flex items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50/60 text-xs text-slate-400",
        className,
      )}
    >
      {ENABLE_ADS ? null : "Advertisement"}
    </div>
  );
}
