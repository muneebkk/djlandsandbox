"use client";

import { useEffect, useState } from "react";
import { ENDPOINTS } from "@/lib/endpoints";

export default function HealthPage() {
  const [data, setData] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    fetch(ENDPOINTS.health, {
      credentials: "include",
      headers: { Accept: "application/json" }
    })
      .then((res) => {
        if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
        return res.json();
      })
      .then((json) => setData(json))
      .catch((e) => setErr(e.message));
  }, []);

  if (err) return <pre>Backend health check failed: {err}</pre>;
  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}
