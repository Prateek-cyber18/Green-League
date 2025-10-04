
import { useParams, useSearchParams } from "react-router-dom";
import Snake from "../games/Snake.jsx";
import { useApp } from "../context/AppContext.jsx";

export default function GamePage() {
  const { gameId } = useParams();
  const [params] = useSearchParams();
  const classId = params.get("class") || "6";
  const { actions } = useApp();
  const canPlay = actions.canPlayGames(classId);

  if (!canPlay) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="bg-white border rounded p-6">
          <h1 className="text-xl font-bold mb-2">Locked</h1>
          <p className="text-gray-700">Solve at least 1 puzzle in Class {classId} to unlock games.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {gameId === "snake" ? (
        <Snake classId={classId} />
      ) : (
        <div className="bg-white border rounded p-6">
          <h1 className="text-xl font-bold">Game: {gameId}</h1>
          <p className="text-gray-600">Coming soon.</p>
        </div>
      )}
    </div>
  );
}