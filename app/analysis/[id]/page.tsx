"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AlertCircle, ArrowLeft } from "lucide-react";

import { DiagnosisStream } from "@/components/DiagnosisStream";
import { ErrorCard } from "@/components/ErrorCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { getAnalysis, streamAnalysis } from "@/lib/api";
import { useAnalysisStore } from "@/lib/store";

export default function AnalysisDetailPage() {
  const params = useParams<{ id: string }>();
  const analysisId = params.id;

  const [loading, setLoading] = useState(true);
  const [streamError, setStreamError] = useState<string | null>(null);

  const { analyses, streamState, setAnalysis, setActiveError, applyStreamEvent } = useAnalysisStore();

  const analysis = analyses[analysisId];
  const stream = streamState[analysisId];

  const activeError = useMemo(
    () => analysis?.errors.find((err) => err.id === stream?.activeErrorId) ?? analysis?.errors[0],
    [analysis?.errors, stream?.activeErrorId],
  );

  const diagnosis = activeError ? stream?.diagnosisByErrorId[activeError.id] : undefined;

  useEffect(() => {
    let unmount = false;

    async function boot() {
      try {
        const result = await getAnalysis(analysisId);
        if (!unmount) {
          setAnalysis(result);
        }
      } finally {
        if (!unmount) {
          setLoading(false);
        }
      }
    }

    void boot();

    return () => {
      unmount = true;
    };
  }, [analysisId, setAnalysis]);

  useEffect(() => {
    const close = streamAnalysis(analysisId, {
      onEvent: (event) => applyStreamEvent(analysisId, event),
      onError: (message) => setStreamError(message),
    });

    return () => close();
  }, [analysisId, applyStreamEvent]);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#0A0A0A] p-6">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-5">
          <Skeleton className="h-[70vh] rounded-xl lg:col-span-2" />
          <Skeleton className="h-[70vh] rounded-xl lg:col-span-3" />
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0A0A0A] px-4 py-6 text-[#F9FAFB] sm:px-6">
      <div className="mx-auto mb-4 flex w-full max-w-7xl items-center justify-between gap-4">
        <Link href="/history">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4" />
            History
          </Button>
        </Link>
        {streamError && (
          <div className="inline-flex items-center gap-2 rounded-md border border-red-500/30 bg-red-500/10 px-3 py-1 text-xs text-red-300">
            <AlertCircle className="h-3.5 w-3.5" />
            {streamError}
          </div>
        )}
      </div>

      <div className="mx-auto grid w-full max-w-7xl gap-5 lg:grid-cols-5">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Error Feed</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {analysis?.errors?.length ? (
              analysis.errors.map((error) => (
                <ErrorCard
                  key={error.id}
                  error={error}
                  active={activeError?.id === error.id}
                  onClick={() => setActiveError(analysisId, error.id)}
                />
              ))
            ) : (
              <p className="text-sm text-[#9CA3AF]">No errors found yet.</p>
            )}
          </CardContent>
        </Card>

        <div className="lg:col-span-3">
          <DiagnosisStream
            stages={stream?.stages ?? {
              fetching_logs: "started",
              retrieving_code: "started",
              diagnosing: "started",
              generating_fix: "started",
            }}
            diagnosis={diagnosis}
            rootCause={stream?.rootCause ?? ""}
            githubUrl={analysis?.repo}
          />
        </div>
      </div>
    </main>
  );
}
