"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { getUserProfile, setUser, getUser, type UserProfile } from "@/lib/api";
import RankCard from "@/components/RankCard";

export default function HomeContent() {
  const searchParams = useSearchParams();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const uid = searchParams.get("user_id");
    const uname = searchParams.get("username");

    if (uid && uname) {
      setUser(uid, uname);
    }

    const user = getUser();
    if (!user) {
      setLoading(false);
      setError("Open this page from the game to see your stats.");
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

  if (loading) return <div className="container"><p>Loading...</p></div>;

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
