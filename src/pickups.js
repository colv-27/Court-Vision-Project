export function findFreeAgents(trending, rosters, limit = 5) {
  const taken = [];
  for (const roster of rosters) {
    taken.push(...(roster.players || []));
  }

  const freeAgents = trending.filter((p) => !taken.includes(p.player_id));
  return freeAgents.slice(0, limit);
}

export function trustLabel(source) {
  if (source === "NBA" || source === "Team") return "Official";
  if (source === "ESPN" || source === "The Athletic") return "Reporter";
  return "Rumor";
}
