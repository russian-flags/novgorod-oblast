import assert from "node:assert/strict";
import {
  normalizeSettlementInput,
  resolveSettlementSlug,
  settlementSlugs,
  settlements,
} from "../dist/meta.js";

assert.ok(Object.isFrozen(settlements), "settlements should be frozen");
assert.ok(Object.isFrozen(settlementSlugs), "settlementSlugs should be frozen");
assert.equal(settlements.length, 8);
assert.equal(settlementSlugs.length, settlements.length);
assert.deepEqual(
  settlementSlugs,
  settlements.map((settlement) => settlement.slug)
);
assert.equal(new Set(settlementSlugs).size, settlementSlugs.length);

assert.deepEqual(settlementSlugs, [
  "borovichi",
  "valday",
  "veliky-novgorod",
  "pestovo",
  "soltsy",
  "staraya-russa",
  "kholm",
  "chudovo"
]);

assert.equal(normalizeSettlementInput("  BOROVICHI  "), "borovichi");
assert.equal(normalizeSettlementInput("VELIKY_NOVGOROD"), "veliky-novgorod");
assert.equal(normalizeSettlementInput("Ёлка_Тест"), "елка-тест");

for (const settlement of settlements) {
  assert.equal(typeof settlement.nameRu, "string");
  assert.equal(typeof settlement.nameEn, "string");
  assert.ok(Array.isArray(settlement.aliases), "settlement aliases should be an array");
  assert.equal(resolveSettlementSlug(settlement.slug), settlement.slug);
  assert.equal(resolveSettlementSlug(settlement.code), settlement.slug);
  assert.equal(resolveSettlementSlug(settlement.nameRu), settlement.slug);
  assert.equal(resolveSettlementSlug(settlement.nameEn), settlement.slug);
  for (const alias of settlement.aliases) {
    assert.equal(resolveSettlementSlug(alias), settlement.slug);
  }
}

assert.equal(resolveSettlementSlug(" Боровичи "), "borovichi");
assert.equal(resolveSettlementSlug("BOROVICHI"), "borovichi");
assert.equal(resolveSettlementSlug("VELIKY_NOVGOROD"), "veliky-novgorod");
assert.equal(resolveSettlementSlug("Великий Новгород"), "veliky-novgorod");
assert.equal(resolveSettlementSlug("Veliky Novgorod"), "veliky-novgorod");
assert.equal(resolveSettlementSlug("unknown"), undefined);
