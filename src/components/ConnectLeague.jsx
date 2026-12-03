import { useState } from "react";
import { getUser, getLeagues } from "../service/sleeper-service.js";
import demo from "../data/demo-league.json";

export default function ConnectLeague({ onConnect }) {
  const [username, setUsername] = useState("");
  const [leagues, setLeagues] = useState([]);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      const user = await getUser(username);
      if (!user) {
        setError("User not found");
        return;
      }
      setLeagues(await getLeagues(user.user_id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <h2>Connect your Sleeper league</h2>
      <form onSubmit={handleSubmit}>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Sleeper username"
        />
        <button type="submit">Find leagues</button>
      </form>
      {error && <p>{error}</p>}

      <p>
        No Sleeper league?{" "}
        <button onClick={() => onConnect(demo.league)}>Try demo league</button>
      </p>

      {leagues.map((league) => (
        <button key={league.league_id} onClick={() => onConnect(league)}>
          {league.name}
        </button>
      ))}
    </div>
  );
}
