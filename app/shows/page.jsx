"use client";

import { useEffect, useState } from "react";
import { ENDPOINTS } from "@/lib/endpoints";

export default function ShowsPage() {
  const [shows, setShows] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    fetch(ENDPOINTS.shows, { credentials: "include", headers: { Accept: "application/json" } })
      .then((res) => res.json())
      .then(setShows)
      .catch((e) => setErr(e.message));
  }, []);

  if (err) return <p>Error: {err}</p>;
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Shows</h2>
      <ul>{shows.map((s, i) => <li key={i}>{JSON.stringify(s)}</li>)}</ul>
    </div>
  );
}
