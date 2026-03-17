"use client";

import { useEffect, useMemo, useState } from "react";

import { CodeDiff } from "@/components/CodeDiff";
import { StageIndicator } from "@/components/StageIndicator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { DiagnosisResult, StageStatus } from "@/lib/types";

const stageOrder = ["fetching_logs", "retrieving_code", "diagnosing", "generating_fix"] as const;

function useAnimatedValue(target: number) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let frame = 0;
    const id = setInterval(() => {
      frame += 1;
      setValue((prev) => {
        const next = prev + (target - prev) * 0.12;
        if (Math.abs(target - next) < 0.5 || frame > 35) {
          clearInterval(id);
          return target;
        }
        return next;
      });
    }, 28);

    return () => clearInterval(id);
  }, [target]);

  return Math.round(value);
}

function useTypewriter(text: string) {
  const [rendered, setRendered] = useState("");

  useEffect(() => {
    if (!text) {
      setRendered("");
      return;
    }

    let index = 0;
    const id = setInterval(() => {
      index += 2;
      setRendered(text.slice(0, index));
      if (index >= text.length) {
        clearInterval(id);
      }
    }, 16);

    return () => clearInterval(id);
  }, [text]);

  return rendered;
}

export function DiagnosisStream({
  stages,
  diagnosis,
  rootCause,
  githubUrl,
}: {
  stages: Record<(typeof stageOrder)[number], StageStatus>;
  diagnosis?: DiagnosisResult;
  rootCause: string;
  githubUrl?: string;
}) {
  const typed = useTypewriter(rootCause || diagnosis?.root_cause || "Awaiting streamed diagnosis...");
  const confidence = useAnimatedValue(diagnosis?.confidence ?? 0);

  const affectedFile = useMemo(() => {
    if (!diagnosis?.affected_file) return "Pending file resolution";
    return `${diagnosis.affected_file} - line ${diagnosis.affected_line}`;
  }, [diagnosis?.affected_file, diagnosis?.affected_line]);

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Live Diagnosis Stream</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          {stageOrder.map((stage) => (
            <StageIndicator key={stage} stage={stage} status={stages[stage]} />
          ))}
        </div>

        <section className="space-y-2">
          <h3 className="text-xs font-semibold tracking-[0.14em] text-[#9CA3AF]">ROOT CAUSE</h3>
          <p className="min-h-20 rounded-lg border border-[#222222] bg-[#0D0D0D] p-3 text-sm leading-6 text-[#E5E7EB]">
            {typed}
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-xs font-semibold tracking-[0.14em] text-[#9CA3AF]">AFFECTED FILE</h3>
          <p className="rounded-lg border border-[#222222] bg-[#0D0D0D] p-3 font-mono text-xs text-[#D1D5DB]">{affectedFile}</p>
        </section>

        <section className="space-y-2">
          <h3 className="text-xs font-semibold tracking-[0.14em] text-[#9CA3AF]">SUGGESTED FIX</h3>
          <CodeDiff
            before={diagnosis?.fix_suggestion.before ?? "# Waiting for fix suggestion"}
            after={diagnosis?.fix_suggestion.after ?? "# The generated patch will appear here"}
            githubUrl={githubUrl}
            file={diagnosis?.affected_file || ""}
            line={diagnosis?.affected_line || 1}
          />
          {diagnosis?.fix_suggestion.explanation && (
            <p className="text-sm text-[#9CA3AF]">{diagnosis.fix_suggestion.explanation}</p>
          )}
        </section>

        <section className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-[#9CA3AF]">CONFIDENCE</h3>
            <span className="text-sm font-semibold text-[#10B981]">{confidence}%</span>
          </div>
          <Progress value={confidence} />
        </section>
      </CardContent>
    </Card>
  );
}
