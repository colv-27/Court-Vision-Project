import { useState } from "react";
import ConnectLeague from "./components/ConnectLeague.jsx";
import TopPickups from "./components/TopPickups.jsx";
import "./App.css";

export default function App() {
  const [league, setLeague] = useState(null);

  return (
    <div className="app">
      <h1>Court Vision</h1>
      <p>Top 5 fantasy basketball pickups for your league.</p>

      {league === null ? (
        <ConnectLeague onConnect={setLeague} />
      ) : (
        <TopPickups league={league} onBack={() => setLeague(null)} />
      )}
    </div>
  );
}
