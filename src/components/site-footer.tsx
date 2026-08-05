export function SiteFooter() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-semibold tracking-tight text-fg">xbgst</p>
          <p className="mt-1 text-sm text-fg-muted">
            Static hub · no app server · polished rebuild of the MVP surface
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-fg-muted">
          <a
            href="https://veigapunk.github.io/xbgst-site/"
            rel="noopener noreferrer"
            target="_blank"
            className="text-link no-underline hover:underline"
          >
            Original Pages
          </a>
          <a
            href="https://github.com/VeigaPunk/xbgst-site"
            rel="noopener noreferrer"
            target="_blank"
            className="text-link no-underline hover:underline"
          >
            Source
          </a>
          <a
            href="https://ds4cc.com"
            rel="noopener noreferrer"
            target="_blank"
            className="text-link no-underline hover:underline"
          >
            ds4cc
          </a>
        </div>
      </div>
    </footer>
  );
}
