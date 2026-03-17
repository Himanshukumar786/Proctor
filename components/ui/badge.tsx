import * as React from "react";

import { cn } from "@/lib/utils";

const palette = {
  default: "border border-[#2D2D2D] bg-[#171717] text-[#D1D5DB]",
  success: "border border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  error: "border border-red-500/30 bg-red-500/10 text-red-400",
  warning: "border border-amber-500/30 bg-amber-500/10 text-amber-400",
  accent: "border border-violet-500/30 bg-violet-500/10 text-violet-300",
} as const;

type BadgeVariant = keyof typeof palette;

function Badge({
  className,
  variant = "default",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { variant?: BadgeVariant }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        palette[variant],
        className,
      )}
      {...props}
    />
  );
}

export { Badge };
