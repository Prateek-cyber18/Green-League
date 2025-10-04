
import { useApp } from "../context/AppContext.jsx";
import Leaderboard from "../components/Leaderboard.jsx";

export default function LeaderboardPage() {
  const { state } = useApp();
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-4">Leaderboard</h1>
      <Leaderboard entries={state.leaderboard || []} />
    </div>
  );
}