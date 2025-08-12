"use client";

import { useEffect, useState } from "react";
import { ENDPOINTS } from "@/lib/endpoints";

export default function AirRecordingsPage() {
  const [records, setRecords] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    fetch(ENDPOINTS.air, { credentials: "include", headers: { Accept: "application/json" } })
      .then((res) => res.json())
      .then(setRecords)
      .catch((e) => setErr(e.message));
  }, []);

  if (err) return <p>Error: {err}</p>;
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Air Recordings</h2>
      <ul>{records.map((r, i) => <li key={i}>{JSON.stringify(r)}</li>)}</ul>
    </div>
  );
}
