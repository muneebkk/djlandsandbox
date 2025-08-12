"use client";

import { useEffect, useState } from "react";
import { ENDPOINTS } from "@/lib/endpoints";

export default function PlaylistsPage() {
  const [playlists, setPlaylists] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    fetch(ENDPOINTS.playlists, { credentials: "include", headers: { Accept: "application/json" } })
      .then((res) => res.json())
      .then(setPlaylists)
      .catch((e) => setErr(e.message));
  }, []);

  if (err) return <p>Error: {err}</p>;
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Playlists</h2>
      <ul>{playlists.map((p, i) => <li key={i}>{JSON.stringify(p)}</li>)}</ul>
    </div>
  );
}
