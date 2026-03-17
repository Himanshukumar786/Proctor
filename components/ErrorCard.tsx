"use client";

import { AlertTriangle, FileCode2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { ErrorEntry } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ErrorCard({
  error,
  active,
  onClick,
}: {
  error: ErrorEntry;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "w-full rounded-xl border p-4 text-left transition-colors",
        active
          ? "border-[#7C3AED] bg-[#15101F]"
          : "border-[#222222] bg-[#111111] hover:border-[#333333] hover:bg-[#141414]",
      )}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <Badge variant={error.level === "ERROR" ? "error" : "warning"}>{error.error.split(":")[0] || error.level}</Badge>
        <span className="text-xs text-[#6B7280]">{new Date(error.timestamp).toLocaleString()}</span>
      </div>
      <div className="space-y-2">
        <p className="line-clamp-2 text-sm font-medium text-[#F9FAFB]">{error.error}</p>
        <div className="flex items-center gap-2 text-xs text-[#9CA3AF]">
          <AlertTriangle className="h-3.5 w-3.5" />
          <span>{error.service}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-[#9CA3AF]">
          <FileCode2 className="h-3.5 w-3.5" />
          <span className="truncate">
            {error.file}:{error.line}
          </span>
        </div>
      </div>
    </button>
  );
}
