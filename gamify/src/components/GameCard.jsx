import { Link } from "react-router-dom";

export default function GameCard({ title, locked, description }) {
  return (
    // Use a template literal for cleaner conditional classes
    <div className={`border rounded-lg p-4 bg-white relative ${locked ? "opacity-60 cursor-not-allowed" : ""}`}>

      {/* This badge only shows if the card is locked */}
      {locked && (
        <div className="absolute top-2 right-2 text-xs bg-gray-200 px-2 py-0.5 rounded">
          Unlock: Solve 1
        </div>
      )}

      <h1 className="font-semibold text-lg">{title}</h1>
      <p className="text-sm text-gray-600 mb-3">{description}</p>
      
      {/* 💡 Use a single ternary to switch between the locked and unlocked button */}
      {locked ? (
        <span className="inline-block px-3 py-1 rounded bg-gray-400 text-white">
          Locked
        </span>
      ) : (
        <Link to={`/play/${title.toLowerCase()}`} className="inline-block px-3 py-1 rounded bg-purple-600 text-white hover:bg-purple-700">
          Play
        </Link>
      )}
    </div>
  );
}