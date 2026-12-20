import type { SettlementMeta, SettlementSlug } from "./types.js";

export const settlements = Object.freeze([
  {
    "slug": "borovichi",
    "code": "BOROVICHI",
    "nameRu": "Боровичи",
    "nameEn": "Borovichi",
    "aliases": []
  },
  {
    "slug": "valday",
    "code": "VALDAY",
    "nameRu": "Валдай",
    "nameEn": "Valday",
    "aliases": []
  },
  {
    "slug": "veliky-novgorod",
    "code": "VELIKY_NOVGOROD",
    "nameRu": "Великий Новгород",
    "nameEn": "Veliky Novgorod",
    "aliases": []
  },
  {
    "slug": "pestovo",
    "code": "PESTOVO",
    "nameRu": "Пестово",
    "nameEn": "Pestovo",
    "aliases": []
  },
  {
    "slug": "soltsy",
    "code": "SOLTSY",
    "nameRu": "Сольцы",
    "nameEn": "Soltsy",
    "aliases": []
  },
  {
    "slug": "staraya-russa",
    "code": "STARAYA_RUSSA",
    "nameRu": "Старая Русса",
    "nameEn": "Staraya Russa",
    "aliases": []
  },
  {
    "slug": "kholm",
    "code": "KHOLM",
    "nameRu": "Холм",
    "nameEn": "Kholm",
    "aliases": []
  },
  {
    "slug": "chudovo",
    "code": "CHUDOVO",
    "nameRu": "Чудово",
    "nameEn": "Chudovo",
    "aliases": []
  }
]) as readonly SettlementMeta[];

export const settlementSlugs = Object.freeze(settlements.map((settlement) => settlement.slug)) as readonly SettlementSlug[];
