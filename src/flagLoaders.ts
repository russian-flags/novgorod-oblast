import type { FlagModule, SettlementSlug } from "./types.js";

export const flagLoaders = Object.freeze({
  "borovichi": () => import("./loaders/borovichi.js") as Promise<FlagModule>,
  "valday": () => import("./loaders/valday.js") as Promise<FlagModule>,
  "veliky-novgorod": () => import("./loaders/veliky-novgorod.js") as Promise<FlagModule>,
  "pestovo": () => import("./loaders/pestovo.js") as Promise<FlagModule>,
  "soltsy": () => import("./loaders/soltsy.js") as Promise<FlagModule>,
  "staraya-russa": () => import("./loaders/staraya-russa.js") as Promise<FlagModule>,
  "kholm": () => import("./loaders/kholm.js") as Promise<FlagModule>,
  "chudovo": () => import("./loaders/chudovo.js") as Promise<FlagModule>,
}) as Readonly<Record<SettlementSlug, () => Promise<FlagModule>>>;
