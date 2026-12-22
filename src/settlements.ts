import type { SettlementMeta, SettlementSlug } from "./types.js";

export const settlements = Object.freeze([
  {
    "slug": "borovichi",
    "code": "BOROVICHI",
    "nameRu": "Боровичи",
    "nameEn": "Borovichi",
    "flagAlt": "Флаг городского поселения города Боровичи Боровичского муниципального района",
    "aliases": []
  },
  {
    "slug": "valday",
    "code": "VALDAY",
    "nameRu": "Валдай",
    "nameEn": "Valday",
    "flagAlt": "Флаг Валдайского городского поселения Валдайского муниципального района",
    "aliases": []
  },
  {
    "slug": "veliky-novgorod",
    "code": "VELIKY_NOVGOROD",
    "nameRu": "Великий Новгород",
    "nameEn": "Veliky Novgorod",
    "flagAlt": "Флаг городского округа Великий Новгород",
    "aliases": []
  },
  {
    "slug": "pestovo",
    "code": "PESTOVO",
    "nameRu": "Пестово",
    "nameEn": "Pestovo",
    "flagAlt": "Флаг Пестовского городского поселения Пестовского муниципального района",
    "aliases": []
  },
  {
    "slug": "soltsy",
    "code": "SOLTSY",
    "nameRu": "Сольцы",
    "nameEn": "Soltsy",
    "flagAlt": "Флаг Солецкого муниципального округа",
    "aliases": []
  },
  {
    "slug": "staraya-russa",
    "code": "STARAYA_RUSSA",
    "nameRu": "Старая Русса",
    "nameEn": "Staraya Russa",
    "flagAlt": "Флаг муниципального образования город Старая Русса Старорусского муниципального района",
    "aliases": []
  },
  {
    "slug": "kholm",
    "code": "KHOLM",
    "nameRu": "Холм",
    "nameEn": "Kholm",
    "flagAlt": "Флаг муниципального образования · Холм",
    "aliases": []
  },
  {
    "slug": "chudovo",
    "code": "CHUDOVO",
    "nameRu": "Чудово",
    "nameEn": "Chudovo",
    "flagAlt": "Флаг Чудовского муниципального района",
    "aliases": []
  }
]) as readonly SettlementMeta[];

export const settlementSlugs = Object.freeze(settlements.map((settlement) => settlement.slug)) as readonly SettlementSlug[];
