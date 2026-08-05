import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#what", label: "What" },
  { href: "#stack", label: "Stack" },
  { href: "#concurrency", label: "Concurrency" },
  { href: "#repos", label: "Repos" },
];

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-[background,border-color,backdrop-filter] duration-200",
        scrolled || open
          ? "border-border/80 bg-bg/85 backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className="group flex items-baseline gap-2 no-underline">
          <span className="font-semibold tracking-tight text-fg transition-colors group-hover:text-accent">
            xbgst
          </span>
          <span className="hidden text-sm text-fg-subtle sm:inline">godspeed</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-sm px-3 py-2 text-sm text-fg-muted no-underline transition-colors duration-150 hover:bg-bg-subtle hover:text-fg"
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://github.com/VeigaPunk/xbrd-grok"
            rel="noopener noreferrer"
            target="_blank"
            className="ml-2 inline-flex h-9 items-center rounded-full border border-border bg-bg-elevated px-3.5 text-sm font-medium text-fg no-underline transition-colors duration-150 hover:border-border-strong hover:bg-bg-subtle"
          >
            GitHub
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-md border border-border bg-bg-elevated text-fg md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-border bg-bg/95 px-4 py-3 backdrop-blur-md md:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="block rounded-md px-3 py-3 text-base text-fg no-underline hover:bg-bg-subtle"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="https://github.com/VeigaPunk/xbrd-grok"
                rel="noopener noreferrer"
                target="_blank"
                className="mt-1 block rounded-md border border-border bg-bg-elevated px-3 py-3 text-base font-medium text-fg no-underline"
                onClick={() => setOpen(false)}
              >
                GitHub
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
