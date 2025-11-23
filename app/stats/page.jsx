"use client";

import { useEffect, useState } from "react";

export default function Stats() {
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/statlines")
      .then((res) => res.json())
      .then((data) => {
        setStats(data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch statlines:", err);
        setLoading(false);
      });
  }, []);

  if (loading)
    return (
      <main className="p-6">
        <p>Loading stats...</p>
      </main>
    );

  return (
    <main className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Your Stats</h1>

      {stats.length === 0 ? (
        <div className="text-center text-gray-500">
          <p>No statlines added yet.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="table table-zebra w-full">
            <thead>
              <tr>
                <th>Game</th>
                <th>Date</th>
                <th>Player</th>
                <th>Kills</th>
                <th>Serves</th>
                <th>Reception</th>
              </tr>
            </thead>
            <tbody>
              {stats.map((stat) => (
                <tr key={stat._id}>
                  <td>
                    {stat.game?.teamA?.name || "?"} vs{" "}
                    {stat.game?.teamB?.name || "?"}
                  </td>
                  <td>
                    {stat.game?.date
                      ? new Date(stat.game.date).toLocaleDateString()
                      : "Unknown"}
                  </td>
                  <td>{stat.player?.name || "Unknown"}</td>
                  <td>
                    {stat.kills?.kill || 0} / {stat.kills?.totalAttempt || 0}
                    {stat.kills?.error ? ` (E: ${stat.kills.error})` : ""}
                  </td>
                  <td>
                    A: {stat.serves?.ace || 0} / {stat.serves?.attempts || 0}
                    {stat.serves?.error ? ` (E: ${stat.serves.error})` : ""}
                  </td>
                  <td>
                    E: {stat.reception?.errors || 0} /{" "}
                    {stat.reception?.attempt || 0}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
