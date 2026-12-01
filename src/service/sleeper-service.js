const BASE = "https://api.sleeper.app/v1";

async function get(path) {
  const res = await fetch(BASE + path);
  if (!res.ok) throw new Error("Sleeper request failed: " + path);
  return res.json();
}

export function getUser(username) {
  return get("/user/" + username);
}

export async function getLeagues(userId) {
  const state = await get("/state/nba");
  return get("/user/" + userId + "/leagues/nba/" + state.season);
}

export function getRosters(leagueId) {
  return get("/league/" + leagueId + "/rosters");
}

export function getTrendingAdds() {
  return get("/players/nba/trending/add?lookback_hours=24&limit=50");
}

export function getAllPlayers() {
  return get("/players/nba");
}
