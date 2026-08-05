export function ConcurrencySection() {
  return (
    <section id="concurrency" className="scroll-mt-20 border-t border-border py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-fg-subtle">
            Concurrency
          </p>
          <h2 className="mt-3 text-balance text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
            Host 16 vs L3 64
          </h2>
          <p className="mt-3 text-pretty text-fg-muted">
            Two independent planes. Host specialists run beside the parent session; sekhmet L3
            scales swarm jobs on its own substrate.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <article className="group relative overflow-hidden rounded-xl border border-border bg-bg-elevated p-6 shadow-[var(--shadow-soft)] sm:p-8">
            <div
              className="pointer-events-none absolute -right-8 -top-8 size-40 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--color-accent-dim)_28%,transparent),transparent_70%)]"
              aria-hidden
            />
            <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-fg-subtle">
              Host · Grok Build
            </p>
            <p className="mt-4 font-mono text-[clamp(3.5rem,8vw,4.5rem)] font-semibold leading-none tracking-tight text-accent tabular-nums">
              16
            </p>
            <p className="mt-1 text-sm font-medium text-fg">Sibling specialist subagents</p>
            <p className="mt-4 text-sm leading-relaxed text-fg-muted">
              Per parent session. Not Codex thread caps. Not L3 workers. Controlled by{" "}
              <code className="rounded-xs bg-bg-subtle px-1.5 py-0.5 font-mono text-[0.8em]">
                max_concurrent
              </code>{" "}
              /{" "}
              <code className="rounded-xs bg-bg-subtle px-1.5 py-0.5 font-mono text-[0.8em]">
                GROK_SUBAGENTS_MAX_CONCURRENT
              </code>
              .
            </p>
          </article>

          <article className="group relative overflow-hidden rounded-xl border border-border bg-bg-elevated p-6 shadow-[var(--shadow-soft)] sm:p-8">
            <div
              className="pointer-events-none absolute -right-8 -top-8 size-40 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--color-success)_22%,transparent),transparent_70%)]"
              aria-hidden
            />
            <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-fg-subtle">
              L3 · sekhmet
            </p>
            <p className="mt-4 font-mono text-[clamp(3.5rem,8vw,4.5rem)] font-semibold leading-none tracking-tight text-success tabular-nums">
              64
            </p>
            <p className="mt-1 text-sm font-medium text-fg">xbrd-spark swarm jobs</p>
            <p className="mt-4 text-sm leading-relaxed text-fg-muted">
              Independent of host 16. Source{" "}
              <code className="rounded-xs bg-bg-subtle px-1.5 py-0.5 font-mono text-[0.8em]">
                ~/.xbgst/env.l3-sekhmet.sh
              </code>
              . Invoke with{" "}
              <code className="rounded-xs bg-bg-subtle px-1.5 py-0.5 font-mono text-[0.8em]">
                sekhmet swarm -j 64
              </code>
              .
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
