import { trustLabel } from "../pickups.js";

export default function PlayerCard({ rank, player, adds }) {
  if (!player) return null;

  const news = player.news || {
    headline: "News about " + player.full_name + " goes here",
    source: "ESPN",
  };

  return (
    <div className="card">
      <h3>
        #{rank} {player.full_name}
      </h3>
      <p>
        {player.position} - {player.team}
      </p>
      <p>Added by {adds} Sleeper managers today</p>
      <p>
        <span className="label">{trustLabel(news.source)}</span> {news.headline} ({news.source})
      </p>
    </div>
  );
}
