export type Repo = {
  name: string;
  href: string;
  description: string;
  tag: string;
  external?: { label: string; href: string };
};

export const repos: Repo[] = [
  {
    name: "VeigaPunk/xbrd-grok",
    href: "https://github.com/VeigaPunk/xbrd-grok",
    description: "Core xbrd / xbgst Grok host surface (or install via marketplace xbgst-stack).",
    tag: "Host",
  },
  {
    name: "VeigaPunk/grok-marketplace",
    href: "https://github.com/VeigaPunk/grok-marketplace",
    description: "Marketplace packages — install path for xbgst-stack.",
    tag: "Install",
  },
  {
    name: "VeigaPunk/grok-build-livepatch",
    href: "https://github.com/VeigaPunk/grok-build-livepatch",
    description: "Livepatch for Grok Build host CLI — hot path updates without full reinstall.",
    tag: "Ops",
  },
  {
    name: "VeigaPunk/xbrd-spark",
    href: "https://github.com/VeigaPunk/xbrd-spark",
    description: "Sekhmet L3 spark substrate — swarm runners and xbgst-l3-orch (−j 64).",
    tag: "L3",
  },
  {
    name: "VeigaPunk/sekhmet-l3",
    href: "https://github.com/VeigaPunk/sekhmet-l3",
    description: "Public L3 usage + GATE evidence pack — luna + service_tier=fast, j=64.",
    tag: "L3",
  },
  {
    name: "VeigaPunk/ds4cc-marketplace",
    href: "https://github.com/VeigaPunk/ds4cc-marketplace",
    description: "ds4cc product marketplace + public site.",
    tag: "Product",
    external: { label: "ds4cc.com", href: "https://ds4cc.com" },
  },
  {
    name: "VeigaPunk/tmux-orch",
    href: "https://github.com/VeigaPunk/tmux-orch",
    description: "tmux orchestration — ensure/attach protected sekhmet session (do not kill session 0).",
    tag: "Ops",
  },
  {
    name: "VeigaPunk/xbrd-sol-ultra",
    href: "https://github.com/VeigaPunk/xbrd-sol-ultra",
    description: "xbrd sol-ultra toolkit.",
    tag: "Toolkit",
  },
  {
    name: "VeigaPunk/xbrd-selector",
    href: "https://github.com/VeigaPunk/xbrd-selector",
    description: "xbrd selector — routing / selection helpers.",
    tag: "Routing",
  },
  {
    name: "VeigaPunk/xbgst-site",
    href: "https://github.com/VeigaPunk/xbgst-site",
    description: "This hub — polished surface for the stack.",
    tag: "Hub",
    external: {
      label: "Pages",
      href: "https://veigapunk.github.io/xbgst-site/",
    },
  },
];

export const stackLayers = [
  {
    layer: "xbgst judge",
    role: "route / score / gate",
    detail: "Orchestration surface that scores work and routes to specialists.",
  },
  {
    layer: "specialists",
    role: "host subagents",
    detail: "Grok Build sibling specialists — default max concurrent 16.",
  },
  {
    layer: "sekhmet L3",
    role: "xbrd-spark swarm",
    detail: "Heavy parallel fan-out — default −j 64 swarm jobs.",
  },
  {
    layer: "tmux-orch",
    role: "session substrate",
    detail: "Protected sekhmet session — ensure, attach, never kill session 0.",
  },
];

export const axes = [
  "site freshness",
  "clarity",
  "consistency",
  "ship readiness",
];
