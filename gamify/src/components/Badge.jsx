const EMOJI = {
  "Math Master": "🏅",
  "Puzzle Solver": "🧠",
  "Game Champion": "🎯",
};

const COLORS = {
  "Math Master": "bg-blue-100 text-blue-800",
  "Puzzle Solver": "bg-green-100 text-green-800",
  "Game Champion": "bg-purple-100 text-purple-800",
};

export default function Badge({ name }) {
  return (
    <span
      className={`inline-flex items-center gap-1 text-xs px-3 py-1.5 rounded-full shadow-sm hover:shadow-md transition ${COLORS[name] || "bg-yellow-200 text-yellow-900"}`}
    >
      <span>{EMOJI[name] || "🏆"}</span>
      {name}
    </span>
  );
}
