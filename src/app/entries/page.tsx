"use client";

import { useEffect, useState } from "react";
import { getEntries, getUser, type RawEntry } from "@/lib/api";
import EntriesTable from "@/components/EntriesTable";

export default function EntriesPage() {
  const [entries, setEntries] = useState<RawEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const user = getUser();
    if (user) setUserId(user.userId);

    getEntries(500)
      .then((data) => {
        setEntries(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="container"><p>Loading...</p></div>;

  return (
    <div className="container">
      <div className="card">
        <h2>All Entries</h2>
        <EntriesTable entries={entries} highlightUserId={userId} />
      </div>
    </div>
  );
}
