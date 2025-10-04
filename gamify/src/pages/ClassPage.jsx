import { useParams } from "react-router-dom";
import PuzzleCard from "../components/PuzzleCard.jsx";
import GameCard from "../components/GameCard.jsx";
import { useApp } from "../context/AppContext.jsx";
import Badge from "../components/Badge.jsx";

export default function ClassPage() {
  const { classId } = useParams();
  const { state, actions } = useApp();
  const unlocked = actions.canPlayGames(classId);
  const progress = actions.getClassProgress(classId);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Class {classId} Dashboard</h1>
        <div className="flex items-center gap-2">
          {(state.badges || []).map((b) => <Badge key={b} name={b} />)}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8 text-black">
        <section>
          <h2 className="text-lg font-semibold mb-3">📚 Learning Puzzles</h2>
          <div className="grid gap-4">
            <PuzzleCard
              title="Math Quiz"
              description="Answer 10 random arithmetic questions."
              to={`/quiz/math?class=${classId}`}
            />
            <PuzzleCard
              title="Word Puzzle"
              description="Vocabulary word search (coming soon)."
              to={`/quiz/word?class=${classId}`}
            />
            <PuzzleCard
              title="Science Quiz"
              description="Fun science questions (coming soon)."
              to={`/quiz/science?class=${classId}`}
            />
          </div>
          <div className="text-sm text-gray-600 mt-2">
            Completed: {progress.puzzlesCompleted?.length || 0}
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">🎮 Fun Games</h2>
          <div className="grid gap-4">
            <GameCard
              title="Snake"
              description="Classic snake. Eat apples, grow, score!"
              to={`/game/snake?class=${classId}`}
              locked={!unlocked}
            />
            <GameCard
              title="Tic-Tac-Toe"
              description="Play vs. a friend (coming soon)."
              to="#"
              locked={!unlocked}
            />
            <GameCard
              title="Memory Match"
              description="Flip and match science terms (coming soon)."
              to="#"
              locked={!unlocked}
            />
          </div>
        </section>
      </div>
    </div>
  );
}