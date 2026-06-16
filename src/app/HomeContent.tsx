"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { getUserProfile, setUser, getUser, loginWithDeLinda, type UserProfile } from "@/lib/api";
import RankCard from "@/components/RankCard";

export default function HomeContent() {
  const searchParams = useSearchParams();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [manualId, setManualId] = useState("");
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [looking, setLooking] = useState(false);

  useEffect(() => {
    const uid = searchParams.get("user_id");
    const uname = searchParams.get("username");

    if (uid && uname) {
      setUser(uid, uname);
    }

    const user = getUser();
    if (!user) {
      setLoading(false);
      return;
    }

    getUserProfile(user.userId)
      .then((data) => {
        setProfile(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [searchParams]);

  function handleLogin() {
    loginWithDeLinda().then((url) => {
      window.location.href = url;
    });
  }

  function handleManualLookup(e: React.FormEvent) {
    e.preventDefault();
    const id = manualId.trim();
    if (!id) return;

    setLooking(true);
    setLookupError(null);

    getUserProfile(id)
      .then((data) => {
        setUser(data.user_id, data.username);
        setProfile(data);
        setLoading(false);
        setLooking(false);
      })
      .catch((err) => {
        setLookupError(err.message || "ID not found.");
        setLooking(false);
      });
  }

  if (loading && !looking) return <div className="container"><p>Loading...</p></div>;

  if (!loading && !profile && !error) {
    return (
      <div className="container">
        <div className="card">
          <h2>Sign in</h2>
          <button
            onClick={handleLogin}
            style={{
              marginTop: 12,
              padding: "10px 20px",
              borderRadius: 8,
              border: "none",
              background: "#333",
              color: "#fff",
              fontSize: 15,
              cursor: "pointer",
            }}
          >
            Login with De Linda
          </button>
        </div>

        <div className="card">
          <h2>Or enter your De Linda ID manually</h2>
          <form onSubmit={handleManualLookup} style={{ display: "flex", gap: 8, marginTop: 8 }}>
            <input
              type="text"
              value={manualId}
              onChange={(e) => setManualId(e.target.value)}
              placeholder="e.g. user_3Df4R4BU8IOtXFNH4ff737C0IPR"
              style={{
                flex: 1,
                padding: "8px 12px",
                borderRadius: 8,
                border: "1px solid #ddd",
                fontSize: 15,
              }}
            />
            <button
              type="submit"
              disabled={looking}
              style={{
                padding: "8px 16px",
                borderRadius: 8,
                border: "none",
                background: "#555",
                color: "#fff",
                fontSize: 15,
                cursor: "pointer",
              }}
            >
              {looking ? "Looking..." : "Look up"}
            </button>
          </form>
          {lookupError && <p style={{ color: "#c00", marginTop: 8, fontSize: 14 }}>{lookupError}</p>}
        </div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="container">
        <div className="card">
          <p>{error || "No profile found."}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <RankCard profile={profile} />

      <div className="card">
        <h2>Last 5 Plays</h2>
        {profile.last_5_entries.length === 0 ? (
          <p className="sub-text">No plays recorded yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th className="num">Score</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {profile.last_5_entries.map((e, i) => (
                <tr key={i}>
                  <td className="num">{e.score.toLocaleString()}</td>
                  <td>{new Date(e.created_at).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
