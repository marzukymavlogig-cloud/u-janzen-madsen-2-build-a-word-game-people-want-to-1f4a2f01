// Root & Branch — The Word Alchemist: game-wide constants and tuning.
export const CONFIG = {
  canvasWidth: 1280,
  canvasHeight: 860,
  roundsPerGame: 10,
  secondsPerRound: 45,
  rackSize: 6,
  hintsPerGame: 3,
  basePoints: 100,
  timeBonusPerSecond: 5,
  streakBonusPerStreak: 25,
  correctHoldMs: 1900,
  timeoutHoldMs: 1400,
  // Score bands for the end-of-game rank.
  ranks: [
    { min: 0, name: 'APPRENTICE BREWER' },
    { min: 900, name: 'JOURNEYMAN BREWER' },
    { min: 1800, name: 'ADEPT ALCHEMIST' },
    { min: 2700, name: 'MASTER ALCHEMIST' },
    { min: 3600, name: 'GRAND MASTER ALCHEMIST' },
  ],
  title: 'Root & Branch',
  subtitle: 'THE WORD ALCHEMIST',
};

export function rankForScore(score) {
  let rank = CONFIG.ranks[0].name;
  for (const r of CONFIG.ranks) if (score >= r.min) rank = r.name;
  return rank;
}
