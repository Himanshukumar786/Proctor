import { AnalysisForm } from "@/components/AnalysisForm";

export default function AnalyzePage() {
  return (
    <main className="relative min-h-screen bg-[#0A0A0A] px-4 py-14 text-[#F9FAFB] sm:px-6 lg:px-10">
      <div className="mx-auto w-full max-w-5xl">
        <header className="mb-8 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7C3AED]">New Analysis</p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Start a Proctor Run</h1>
          <p className="max-w-2xl text-sm text-[#9CA3AF] sm:text-base">
            Plug in your repository and observability stack. The platform will clone code, correlate logs and traces,
            diagnose root cause, and stream a patch suggestion in real time.
          </p>
        </header>
        <AnalysisForm />
      </div>
    </main>
  );
}
