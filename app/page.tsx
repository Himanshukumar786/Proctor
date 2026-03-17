export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0A0A0A] px-4 pb-20 pt-16 text-[#F9FAFB] sm:px-6">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(124,58,237,0.24),transparent_40%),radial-gradient(circle_at_80%_80%,rgba(16,185,129,0.18),transparent_40%)]" />
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "linear-gradient(#161616 1px, transparent 1px), linear-gradient(90deg, #161616 1px, transparent 1px)", backgroundSize: "42px 42px", animation: "gridShift 14s linear infinite" }} />

      <section className="relative mx-auto w-full max-w-6xl text-center">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#A78BFA]">Autonomous Debugging</p>
        <h1 className="mx-auto max-w-4xl text-balance text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
          Stop Chasing Stack Traces. Let Proctor Ship the Root Cause.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-sm leading-7 text-[#9CA3AF] sm:text-base">
          Proctor ingests logs and traces, maps failures directly to code, and streams production-ready fixes while your
          team watches the diagnosis unfold in real time.
        </p>
        <a
          href="/analyze"
          className="mt-9 inline-flex h-11 items-center justify-center rounded-md bg-[#7C3AED] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#6D28D9]"
        >
          Start Debugging
        </a>
      </section>

      <section className="relative mx-auto mt-20 grid w-full max-w-6xl gap-4 sm:grid-cols-3">
        {[
          {
            step: "01",
            title: "Submit Repo",
            body: "Connect GitHub, MongoDB logs, and CubeAPM telemetry in one command center.",
          },
          {
            step: "02",
            title: "AI Analyzes",
            body: "Proctor clones code, correlates failures, and pinpoints the exact root-cause location.",
          },
          {
            step: "03",
            title: "Get Fix",
            body: "Receive an explainable code diff with confidence scoring and direct GitHub jump-links.",
          },
        ].map((item) => (
          <article key={item.step} className="group rounded-xl border border-[#222222] bg-[#111111]/90 p-5 backdrop-blur-sm transition-transform hover:-translate-y-1">
            <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#151515] text-xs font-bold text-[#A78BFA]">
              {item.step}
            </div>
            <h2 className="text-lg font-semibold tracking-tight text-white">{item.title}</h2>
            <p className="mt-2 text-sm leading-6 text-[#9CA3AF]">{item.body}</p>
          </article>
        ))}
      </section>

      <section className="relative mx-auto mt-24 w-full max-w-6xl border-t border-[#1A1A1A] pt-16">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">Built for Developers</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#6B7280] sm:text-base">
            Everything you need for fast, reliable debugging
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {[
            "Real-time streaming diagnosis",
            "Syntax-highlighted code diffs",
            "Confidence scoring",
            "Direct GitHub links",
            "Full error history",
            "Multi-framework support",
            "Fast analysis (< 30s)",
            "Production-ready fixes",
          ].map((feature) => (
            <div
              key={feature}
              className="flex items-center gap-3 rounded-lg border border-[#1E1E1E] bg-[#0B0B0B]/70 px-4 py-4 text-sm text-[#E5E7EB]"
            >
              <span className="h-2 w-2 rounded-full bg-[#A855F7]" />
              <span>{feature}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="relative mx-auto mt-20 w-full max-w-6xl border-t border-[#1A1A1A] py-20 text-center">
        <h3 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">Ready to debug like a pro?</h3>
        <p className="mx-auto mt-4 max-w-xl text-base text-[#6B7280]">
          Start your first analysis today. Free tier available.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="/analyze"
            className="inline-flex h-11 items-center justify-center rounded-md bg-[#A020F0] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#8B5CF6]"
          >
            Start Debugging
          </a>
          <a
            href="#"
            className="inline-flex h-11 items-center justify-center rounded-md border border-[#A020F0] px-6 text-sm font-semibold text-[#C084FC] transition-colors hover:bg-[#2A103A]"
          >
            Documentation
          </a>
        </div>
      </section>

      <footer className="relative mx-auto w-full max-w-6xl border-t border-[#1A1A1A] py-8 text-xs text-[#6B7280] sm:flex sm:items-center sm:justify-between">
        <p>© 2026 Proctor. All rights reserved.</p>
        <div className="mt-3 flex items-center gap-5 sm:mt-0">
          <a href="#" className="transition-colors hover:text-[#C4B5FD]">
            Privacy
          </a>
          <a href="#" className="transition-colors hover:text-[#C4B5FD]">
            Terms
          </a>
        </div>
      </footer>
    </main>
  );
}
