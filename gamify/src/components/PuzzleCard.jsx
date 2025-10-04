import { Link } from "react-router-dom";

export default function PuzzleCard({ title, to, description }) {
  return (
    <div className="border rounded-lg p-4 bg-white">
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="text-sm text-gray-600 mb-3">{description}</p>
      <Link to={to} className="inline-block px-3 py-1 rounded bg-emerald-600 text-white">Solve</Link>
    </div>
  );
}