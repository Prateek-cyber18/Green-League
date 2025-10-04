
import Badge from "./Badge.jsx";

export default function Leaderboard({ entries }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="text-left border-b">
            <th className="py-2 pr-4">#</th>
            <th className="py-2 pr-4">Student</th>
            <th className="py-2 pr-4">Points</th>
            <th className="py-2">Badges</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((e, idx) => (
            <tr key={e.userId || idx} className="border-b">
              <td className="py-2 pr-4">{idx + 1}</td>
              <td className="py-2 pr-4">{e.name}</td>
              <td className="py-2 pr-4 font-semibold">{e.points}</td>
              <td className="py-2 space-x-1">
                {(e.badges || []).map((b) => <Badge key={b} name={b} />)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}