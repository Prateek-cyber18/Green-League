
export function computeBadges(state) {
  const badges = new Set(state.badges || []);
  const totalPoints = state.points || 0;

  if (totalPoints >= 200) badges.add("Game Champion");
  if (totalPoints >= 100) badges.add("Math Master");

  const totalPuzzles = Object.values(state.progress || {}).reduce(
    (sum, c) => sum + (c?.puzzlesCompleted?.length || 0),
    0
  );
  if (totalPuzzles >= 5) badges.add("Puzzle Solver");

  return Array.from(badges);
}