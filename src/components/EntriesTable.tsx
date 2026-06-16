import type { RawEntry } from "@/lib/api";

export default function EntriesTable({
  entries,
  highlightUserId,
}: {
  entries: RawEntry[];
  highlightUserId?: string | null;
}) {
  if (entries.length === 0) {
    return <div className="empty-state">No entries yet.</div>;
  }

  return (
    <table>
      <thead>
        <tr>
          <th>#</th>
          <th>Username</th>
          <th className="num">Score</th>
          <th>Date</th>
        </tr>
      </thead>
      <tbody>
        {entries.map((e) => (
          <tr
            key={e.id}
            className={e.user_id === highlightUserId ? "highlight" : ""}
          >
            <td>{e.id}</td>
            <td>{e.username}</td>
            <td className="num">{e.score.toLocaleString()}</td>
            <td>{new Date(e.created_at).toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
