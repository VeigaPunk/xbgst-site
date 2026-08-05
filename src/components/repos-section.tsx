import { repos } from "@/data/repos";
import { ArrowUpRight, ExternalLink } from "lucide-react";

export function ReposSection() {
  return (
    <section id="repos" className="scroll-mt-20 border-t border-border py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-fg-subtle">
              Ecosystem
            </p>
            <h2 className="mt-3 text-balance text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
              Repos & surfaces
            </h2>
            <p className="mt-3 text-pretty text-fg-muted">
              Install path, host surface, L3 substrate, product marketplace, and ops tooling —
              one map of the stack.
            </p>
          </div>
          <a
            href="https://github.com/VeigaPunk"
            rel="noopener noreferrer"
            target="_blank"
            className="inline-flex h-10 shrink-0 items-center gap-1.5 self-start rounded-full border border-border bg-bg-elevated px-4 text-sm font-medium text-fg no-underline transition-colors duration-150 hover:border-border-strong hover:bg-bg-subtle sm:self-auto"
          >
            VeigaPunk on GitHub
            <ArrowUpRight className="size-3.5" aria-hidden />
          </a>
        </div>

        <ul className="mt-10 grid gap-3 sm:grid-cols-2">
          {repos.map((repo) => (
            <li key={repo.name}>
              <article className="group flex h-full flex-col rounded-xl border border-border bg-bg-elevated p-5 transition-[border-color,background-color,transform] duration-200 hover:border-border-strong hover:bg-bg-subtle/40">
                <div className="flex items-start justify-between gap-3">
                  <span className="rounded-full border border-border bg-bg px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wide text-fg-subtle">
                    {repo.tag}
                  </span>
                  {repo.external ? (
                    <a
                      href={repo.external.href}
                      rel="noopener noreferrer"
                      target="_blank"
                      className="inline-flex items-center gap-1 text-xs font-medium text-fg-muted no-underline hover:text-link hover:underline"
                    >
                      {repo.external.label}
                      <ExternalLink className="size-3" aria-hidden />
                    </a>
                  ) : null}
                </div>
                <a
                  href={repo.href}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="mt-3 inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-link no-underline group-hover:underline"
                >
                  {repo.name}
                  <ArrowUpRight
                    className="size-3.5 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                    aria-hidden
                  />
                </a>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-fg-muted">
                  {repo.description}
                </p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
