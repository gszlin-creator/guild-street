/**
 * Guild Street balance knobs.
 * Times are real milliseconds. Gold is whole coins.
 * One in-game day is two real hours. A season is twelve in-game days.
 * Offline progress uses these same numbers, at 1x, and never the debug clock.
 */
export const TIME = {
  dayMs: 2 * 60 * 60 * 1000,
  seasonDays: 12,
  /** Dawn is when the guild sleeps and levels are announced. */
  dawnHour: 5,
  /** First launch sits in the lilac hour before night. */
  startHour: 16.75,
  offlineCapMs: 8 * 60 * 60 * 1000,
  /** Shorter absences catch up quietly, with no ledger ceremony. */
  offlineIgnoreMs: 3 * 60 * 1000,
}

export const RUN = {
  floorMs: 46_000,
  bossFloorMs: 62_000,
  marchMs: 16_000,
  returnMs: 20_000,
  flareMs: 40_000,
  courierFastMs: 7_000,
  courierSlowMs: 22_000,
  upgradeMs: 26_000,
  restMs: 42_000,
  recruitMs: 7 * 60 * 1000,
  foodEveryMs: 70_000,
  runnerCost: 5,
  rescueCost: 14,
  mercCost: 12,
  healerGold: 4,
  scoutCost: 5,
  recruitCost: 44,
  startGold: 18,
  tavernGoldPerDay: 16,
  foodCapBase: 6,
  heroCap: 12,
  maxLevel: 12,
  maxGuildLevel: 4,
  ledgerCap: 80,
  partyCapBase: 1,
}

/** Floor clear awards this much xp before the night and cope modifiers. */
export function floorXp(floor: number, cleared: boolean): number {
  const base = 8 + floor * 4
  return cleared ? base : Math.ceil(base * 0.45)
}

export function xpToNext(level: number): number {
  return 18 + (level - 1) * 14
}

export function guildXpNeed(level: number): number {
  return [0, 24, 60, 120][level] ?? 999
}

export const MOD = {
  nightThreat: 1.2,
  nightLoot: 1.28,
  nightIncome: 1.75,
  snowDelve: 1.1,
  winterThreat: 1.08,
  summerSell: 1.1,
  autumnFood: 1.35,
  autumnMealCost: 0.75,
  springRecruit: 0.85,
  springRecruitTime: 0.75,
  winterIncome: 1.25,
  nudgeSell: 1.12,
  forgeMarketSell: 1.08,
  hearthRest: 0.85,
  copeStep: 0.18,
  copeFloor: 0.55,
  retreatKeep: 0.8,
  rescueKeep: 0.78,
  retreatMinGold: 4,
  noFoodPower: 0.84,
  hungryMorale: 6,
  masteryEvery: 5,
  masteryLoot: 0.05,
  craftMasteryOre: 1,
  rainCourier: 1.45,
  snowCourier: 1.7,
  stormCourier: 1.85,
  fogCourier: 1.15,
  cloudyCourier: 1.05,
  rainIncome: 1.25,
  snowIncome: 1.35,
  stormIncome: 1.4,
  fogThreat: 1.1,
  stormThreat: 1.12,
  rainThreat: 1.05,
  marketLevelSell: 0.06,
  swiftCourier: 0.85,
  ropeRescue: 0.8,
  guildRescue: 0.9,
  burrowRescue: 0.75,
  foodHealMorale: 8,
  potionHeal: 0.4,
  gearPower: 6,
  mercPower: 8,
  scoutLoot: 0.1,
  pushInjury: 0.25,
  pushLoot: 0.08,
  sunnyMorale: 8,
  loyalInjury: 0.72,
  gloryBoss: 1.15,
  glorySkip: 0.82,
  greedyLoot: 1.22,
  tinkererThreat: 0.88,
  ratwiseLoot: 1.12,
  packratExtra: 0.35,
  lockearSpeed: 1.1,
  limpSpeed: 1.12,
}
