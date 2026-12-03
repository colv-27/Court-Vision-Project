import { useEffect, useState } from "react";
import { getRosters, getTrendingAdds, getAllPlayers } from "../service/sleeper-service.js";
import { findFreeAgents } from "../pickups.js";
import PlayerCard from "./PlayerCard.jsx";
import demo from "../data/demo-league.json";

export default function TopPickups({ league, onBack }) {
  const [pickups, setPickups] = useState([]);
  const [players, setPlayers] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (league.demo) {
        setPickups(findFreeAgents(demo.trending, demo.rosters));
        setPlayers(demo.players);
        setLoading(false);
        return;
      }

      const rosters = await getRosters(league.league_id);
      const trending = await getTrendingAdds();
      const allPlayers = await getAllPlayers();
      setPickups(findFreeAgents(trending, rosters));
      setPlayers(allPlayers);
      setLoading(false);
    }
    load();
  }, [league]);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <button onClick={onBack}>Change league</button>
      <h2>Top 5 pickups for {league.name}</h2>
      {league.demo && <p>These players and numbers are made up for the demo.</p>}
      {pickups.map((pickup, i) => (
        <PlayerCard
          key={pickup.player_id}
          rank={i + 1}
          player={players[pickup.player_id]}
          adds={pickup.count}
        />
      ))}
    </div>
  );
}
