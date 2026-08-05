import { stackLayers } from "@/data/repos";
import { ArrowDown, ArrowRight } from "lucide-react";

export function StackSection() {
  return (
    <section id="stack" className="scroll-mt-20 border-t border-border py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-fg-subtle">
            Pipeline
          </p>
          <h2 className="mt-3 text-balance text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
            Judge → specialists → swarm
          </h2>
          <p className="mt-3 text-pretty text-fg-muted">
            Four layers, one direction of travel. Concurrency planes stay independent so host
            specialists and L3 workers never compete for the same cap.
          </p>
        </div>

        <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {stackLayers.map((item, i) => (
            <li key={item.layer} className="relative">
              <div className="flex h-full flex-col rounded-xl border border-border bg-bg-elevated p-5 shadow-[var(--shadow-soft)] transition-[border-color,transform] duration-200 hover:border-border-strong">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs tabular-nums text-fg-subtle">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {i < stackLayers.length - 1 ? (
                    <>
                      <ArrowRight
                        className="hidden size-4 text-accent/70 lg:block"
                        aria-hidden
                      />
                      <ArrowDown className="size-4 text-accent/70 lg:hidden" aria-hidden />
                    </>
                  ) : null}
                </div>
                <h3 className="mt-4 font-mono text-sm font-semibold text-fg">{item.layer}</h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-wide text-accent">
                  {item.role}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-fg-muted">{item.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
