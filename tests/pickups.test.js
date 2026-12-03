import { test } from "node:test";
import assert from "node:assert/strict";
import { findFreeAgents, trustLabel } from "../src/pickups.js";

test("players already on a team are skipped", () => {
  const trending = [{ player_id: "1" }, { player_id: "2" }, { player_id: "3" }];
  const rosters = [{ players: ["2"] }];
  assert.deepEqual(findFreeAgents(trending, rosters), [{ player_id: "1" }, { player_id: "3" }]);
});

test("only the top 5 are returned", () => {
  const trending = ["1", "2", "3", "4", "5", "6", "7"].map((id) => ({ player_id: id }));
  assert.equal(findFreeAgents(trending, []).length, 5);
});

test("trust labels", () => {
  assert.equal(trustLabel("NBA"), "Official");
  assert.equal(trustLabel("ESPN"), "Reporter");
  assert.equal(trustLabel("some random account"), "Rumor");
});

test("demo league skips rostered players and shows 5", async () => {
  const { default: demo } = await import("../src/data/demo-league.json", { with: { type: "json" } });
  const ids = findFreeAgents(demo.trending, demo.rosters).map((p) => p.player_id);
  assert.deepEqual(ids, ["1", "3", "4", "5", "7"]);
});
