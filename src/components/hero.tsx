import { ArrowUpRight } from "lucide-react";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-24">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,color-mix(in_oklab,var(--color-accent-dim)_22%,transparent),transparent)]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
        <div className="fade-up inline-flex items-center gap-2 rounded-full border border-border bg-bg-elevated/80 px-3 py-1.5 text-xs font-medium text-fg-muted">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-40" />
            <span className="relative inline-flex size-2 rounded-full bg-success shadow-[0_0_8px_var(--color-success)]" />
          </span>
          <span className="font-mono tabular-nums">2026-08-05</span>
          <span className="text-fg-subtle">·</span>
          <span>MVP hub live</span>
        </div>

        <h1 className="fade-up stagger-1 mt-6 max-w-3xl text-balance text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-fg">
          xbgst
          <span className="mt-1 block text-fg-muted sm:mt-0 sm:inline">
            <span className="hidden sm:inline" aria-hidden>
              {" · "}
            </span>
            Grok-native godspeed
          </span>
        </h1>

        <p className="fade-up stagger-2 mt-5 max-w-2xl text-pretty text-base leading-relaxed text-fg-muted sm:text-lg">
          Static hub for the Grok Build / xbreed stack — judge, specialists, livepatch, and
          Sekhmet L3 swarm. Name axes, iterate cheap in parallel, keep Pareto-improving moves.
        </p>

        <div className="fade-up stagger-3 mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#repos"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-fg px-5 text-sm font-semibold text-accent-fg no-underline transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.98]"
          >
            Explore repos
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
          <a
            href="#concurrency"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-bg-elevated px-5 text-sm font-medium text-fg no-underline transition-colors duration-150 hover:border-border-strong hover:bg-bg-subtle"
          >
            Host 16 · L3 64
          </a>
          <a
            href="https://ds4cc.com"
            rel="noopener noreferrer"
            target="_blank"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full px-4 text-sm font-medium text-fg-muted no-underline transition-colors duration-150 hover:text-fg"
          >
            ds4cc product
            <ArrowUpRight className="size-3.5" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
