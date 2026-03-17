"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";

import { StageKey, StageStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const labels: Record<StageKey, string> = {
  fetching_logs: "Fetching Logs",
  retrieving_code: "Retrieving Code",
  diagnosing: "Diagnosing",
  generating_fix: "Generating Fix",
};

export function StageIndicator({ stage, status }: { stage: StageKey; status: StageStatus }) {
  const label = labels[stage];

  return (
    <div className="flex items-center justify-between rounded-lg border border-[#222222] bg-[#0E0E0E] px-3 py-2">
      <span className="text-sm text-[#E5E7EB]">{label}</span>
      {status === "completed" && <CheckCircle2 className="h-4 w-4 text-[#10B981]" />}
      {status === "failed" && <XCircle className="h-4 w-4 text-[#EF4444]" />}
      {status === "started" && (
        <motion.span
          animate={{ opacity: [0.35, 1, 0.35] }}
          transition={{ duration: 1.4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          className="inline-flex"
        >
          <Loader2 className={cn("h-4 w-4 animate-spin text-[#7C3AED]")} />
        </motion.span>
      )}
    </div>
  );
}
