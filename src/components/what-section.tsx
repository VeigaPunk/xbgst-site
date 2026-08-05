import { axes } from "@/data/repos";

export function WhatSection() {
  return (
    <section id="what" className="scroll-mt-20 border-t border-border py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-fg-subtle">
              What / why
            </p>
            <h2 className="mt-3 text-balance text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
              The Grok-native orchestration surface
            </h2>
            <div className="mt-5 space-y-4 text-pretty text-fg-muted">
              <p>
                <strong className="font-medium text-fg">xbgst</strong> is the judge: it scores
                and routes work across specialist subagents, then fans heavy parallel execution
                into <strong className="font-medium text-fg">sekhmet</strong> L3 (xbrd-spark
                substrate). Two concurrency planes stay deliberately separate.
              </p>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                  <span>
                    <strong className="font-medium text-fg">Host specialists</strong> — Grok Build
                    subagent concurrency default{" "}
                    <code className="rounded-xs bg-bg-subtle px-1.5 py-0.5 font-mono text-[0.875em] text-accent">
                      16
                    </code>{" "}
                    (
                    <code className="rounded-xs bg-bg-subtle px-1.5 py-0.5 font-mono text-[0.8em] text-fg-muted">
                      max_concurrent
                    </code>{" "}
                    /{" "}
                    <code className="rounded-xs bg-bg-subtle px-1.5 py-0.5 font-mono text-[0.8em] text-fg-muted">
                      GROK_SUBAGENTS_MAX_CONCURRENT
                    </code>
                    ).
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-success" aria-hidden />
                  <span>
                    <strong className="font-medium text-fg">L3 sekhmet</strong> — swarm default{" "}
                    <code className="rounded-xs bg-bg-subtle px-1.5 py-0.5 font-mono text-[0.875em] text-success">
                      64
                    </code>{" "}
                    jobs (
                    <code className="rounded-xs bg-bg-subtle px-1.5 py-0.5 font-mono text-[0.8em] text-fg-muted">
                      XBRD_SPARK_JOBS=64
                    </code>
                    ,{" "}
                    <code className="rounded-xs bg-bg-subtle px-1.5 py-0.5 font-mono text-[0.8em] text-fg-muted">
                      sekhmet swarm -j 64
                    </code>
                    ).
                  </span>
                </li>
              </ul>
              <p>
                Livepatch keeps the host CLI hot; marketplace packages install the stack;
                tmux-orch holds the sekhmet session. External product surface:{" "}
                <strong className="font-medium text-fg">ds4cc</strong>.
              </p>
            </div>
          </div>

          <aside className="flex flex-col justify-between gap-6 rounded-xl border border-border bg-bg-elevated p-6 shadow-[var(--shadow-soft)] sm:p-7">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-fg-subtle">
                Evaluation axes
              </p>
              <ul className="mt-4 grid grid-cols-2 gap-2">
                {axes.map((axis) => (
                  <li
                    key={axis}
                    className="rounded-md border border-border/80 bg-bg-subtle/60 px-3 py-2.5 text-sm text-fg-muted"
                  >
                    {axis}
                  </li>
                ))}
              </ul>
            </div>
            <blockquote className="border-l-2 border-accent/50 pl-4 text-sm leading-relaxed text-fg-muted">
              <span className="font-medium text-fg">Godspeed:</span> name axes, iterate cheap in
              parallel, keep Pareto-improving moves, let the frontier walk itself.
            </blockquote>
          </aside>
        </div>
      </div>
    </section>
  );
}
