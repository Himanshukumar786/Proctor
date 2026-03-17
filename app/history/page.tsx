"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { listAnalyses } from "@/lib/api";
import { useAnalysisStore } from "@/lib/store";
import { Analysis } from "@/lib/types";

const statusVariant: Record<Analysis["status"], "success" | "warning" | "error"> = {
  completed: "success",
  running: "warning",
  failed: "error",
};

export default function HistoryPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");
  const { analyses, setAnalyses } = useAnalysisStore();

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        const rows = await listAnalyses();
        if (!ignore) setAnalyses(rows);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    void load();
    return () => {
      ignore = true;
    };
  }, [setAnalyses]);

  const rows = useMemo(
    () =>
      Object.values(analyses)
        .filter((analysis) => analysis.repo.toLowerCase().includes(filter.toLowerCase().trim()))
        .sort((a, b) => +new Date(b.created_at) - +new Date(a.created_at)),
    [analyses, filter],
  );

  return (
    <main className="min-h-screen bg-[#0A0A0A] px-4 py-14 text-[#F9FAFB] sm:px-6 lg:px-10">
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <header className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7C3AED]">History</p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Past Analyses</h1>
        </header>

        <Card>
          <CardHeader className="gap-3 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle>Analysis Runs</CardTitle>
            <Input
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              placeholder="Filter by repo name"
              className="max-w-xs"
            />
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-2">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Repo</TableHead>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>Errors Found</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.map((analysis) => (
                    <TableRow
                      key={analysis.id}
                      className="cursor-pointer"
                      onClick={() => router.push(`/analysis/${analysis.id}`)}
                    >
                      <TableCell>
                        <Link href={`/analysis/${analysis.id}`} className="font-medium text-[#E5E7EB] hover:text-white">
                          {analysis.repo}
                        </Link>
                      </TableCell>
                      <TableCell>{new Date(analysis.created_at).toLocaleString()}</TableCell>
                      <TableCell>{analysis.errors.length}</TableCell>
                      <TableCell>
                        <Badge variant={statusVariant[analysis.status]}>{analysis.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
