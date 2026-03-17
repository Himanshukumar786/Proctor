"use client";

import { useEffect } from "react";

import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0A0A0A] px-4 text-[#F9FAFB]">
      <div className="w-full max-w-md rounded-xl border border-[#222222] bg-[#111111] p-6 text-center">
        <h2 className="text-2xl font-semibold">Something broke while debugging.</h2>
        <p className="mt-3 text-sm text-[#9CA3AF]">
          Proctor hit an unexpected runtime issue. Try reloading this route or restarting the analysis stream.
        </p>
        <Button className="mt-6" onClick={reset}>
          Retry
        </Button>
      </div>
    </main>
  );
}
