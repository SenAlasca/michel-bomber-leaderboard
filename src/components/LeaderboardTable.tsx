import type { LeaderboardEntry } from "@/lib/api";

export default function LeaderboardTable({
  entries,
  highlightUserId,
}: {
  entries: LeaderboardEntry[];
  highlightUserId?: string | null;
}) {
  if (entries.length === 0) {
    return <div className="empty-state">No players yet.</div>;
  }

  return (
    <table>
      <thead>
        <tr>
          <th>#</th>
          <th>Username</th>
          <th className="num">Score</th>
        </tr>
      </thead>
      <tbody>
        {entries.map((e) => (
          <tr
            key={e.user_id}
            className={e.user_id === highlightUserId ? "highlight" : ""}
          >
            <td>{e.rank}</td>
            <td>{e.username}</td>
            <td className="num">{e.score.toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
