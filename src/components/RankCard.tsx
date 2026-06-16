import type { UserProfile } from "@/lib/api";

export default function RankCard({ profile }: { profile: UserProfile }) {
  return (
    <div className="card">
      <h2>Your Rank</h2>
      <div className="rank-big">#{profile.rank}</div>
      <div className="username-big">{profile.username}</div>
      <div className="score-big">{profile.score.toLocaleString()} pts</div>
      <div className="sub-text">
        out of {profile.total_players.toLocaleString()} players
      </div>
    </div>
  );
}
