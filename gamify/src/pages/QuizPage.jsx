
import { useParams, useSearchParams } from "react-router-dom";
import MathQuiz from "../quizzes/MathQuiz.jsx";

export default function QuizPage() {
  const { quizId } = useParams();
  const [params] = useSearchParams();
  const classId = params.get("class") || "6";

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {quizId === "math" ? (
        <MathQuiz classId={classId} />
      ) : (
        <div className="bg-white border rounded p-6">
          <h1 className="text-xl font-bold">Puzzle: {quizId}</h1>
          <p className="text-gray-600">Coming soon.</p>
        </div>
      )}
    </div>
  );
}