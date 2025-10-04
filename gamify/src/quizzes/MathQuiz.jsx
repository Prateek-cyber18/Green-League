
import { useEffect, useMemo, useState } from "react";
import { useApp } from "../context/AppContext.jsx";

function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function genQuestion(classId = "6") {
  const level = parseInt(classId, 10) || 6;
  const ops = level <= 6 ? ["+", "-"] : level <= 7 ? ["+", "-", "×"] : ["+", "-", "×", "÷"];
  const op = ops[rand(0, ops.length - 1)];

  let a = rand(1, level <= 6 ? 20 : 50);
  let b = rand(1, level <= 6 ? 20 : 50);
  let answer;

  if (op === "+") answer = a + b;

  if (op === "-") {
    if (a < b) [a, b] = [b, a];
    answer = a - b;
  }

  if (op === "×") {
    a = rand(2, level <= 7 ? 12 : 15);
    b = rand(2, level <= 7 ? 12 : 15);
    answer = a * b;
  }

  if (op === "÷") {
    b = rand(2, 12);
    answer = rand(2, 12);
    a = b * answer;
  }

  return { a, b, op, answer };
}

export default function MathQuiz({ classId = "6" }) {
  const { actions } = useApp();
  const TOTAL = 10;

  const [qs, setQs] = useState([]);
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState("");
  const [correct, setCorrect] = useState(0);
  const [done, setDone] = useState(false);
  const [review, setReview] = useState([]);

  useEffect(() => {
    const arr = Array.from({ length: TOTAL }, () => genQuestion(classId));
    setQs(arr);
    setIdx(0);
    setInput("");
    setCorrect(0);
    setDone(false);
    setReview([]);
  }, [classId]);

  const current = useMemo(() => qs[idx] || null, [qs, idx]);

  const submit = (e) => {
    e.preventDefault();
    if (!current) return;

    const userAns = Number(input);
    const isRight = Number.isFinite(userAns) && userAns === current.answer;

    setReview((r) => [
      ...r,
      {
        ...current,
        userAns: input === "" ? null : userAns,
        isRight,
      },
    ]);

    const newCorrect = isRight ? correct + 1 : correct;

    if (idx + 1 >= TOTAL) {
      const pointsEarned = newCorrect * 10;
      if (pointsEarned > 0) actions.addPoints(pointsEarned);
      actions.completePuzzle(classId, "math");
      setCorrect(newCorrect);
      setDone(true);
    } else {
      setCorrect(newCorrect);
      setIdx((i) => i + 1);
      setInput("");
    }
  };

  const reset = () => {
    const arr = Array.from({ length: TOTAL }, () => genQuestion(classId));
    setQs(arr);
    setIdx(0);
    setInput("");
    setCorrect(0);
    setDone(false);
    setReview([]);
  };

  return (
    <div className="bg-white border rounded p-4">
      <h1 className="text-xl text-black font-bold mb-2">Math Quiz</h1>
      <p className="text-sm text-gray-600 mb-4">
        Answer {TOTAL} random arithmetic questions. +10 points per correct answer.
      </p>

      {!done && current && (
        <form onSubmit={submit} className="space-y-3">
          <div className="text-lg text-black">
            Q{idx + 1}. {current.a} {current.op} {current.b} = ?
          </div>
          <input
            type="number"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="border rounded px-3 py-2 w-40"
            placeholder="Your answer"
            autoFocus
          />
          <div>
            <button className="px-4 py-2 rounded bg-emerald-600 text-white">Submit</button>
          </div>
          <div className="text-xs text-gray-500">Tip: Press Enter to submit.</div>
        </form>
      )}

      {done && (
        <div className="space-y-4">
          <div className="text-lg font-semibold">
            Score: {correct} / {TOTAL} • Points earned: {correct * 10}
          </div>

          <div>
            <button onClick={reset} className="px-3 py-1 rounded bg-blue-600 text-white">
              Try Again
            </button>
          </div>

          <div className="mt-4">
            <h2 className="font-semibold mb-2">Review</h2>
            <ul className="space-y-1 text-sm">
              {review.map((r, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span
                    className={`inline-block w-4 h-4 rounded ${
                      r.isRight ? "bg-emerald-500" : "bg-rose-500"
                    }`}
                  />
                  <span>
                    Q{i + 1}. {r.a} {r.op} {r.b} = {r.answer} • Your answer:{" "}
                    {r.userAns === null ? <em className="text-gray-500">blank</em> : r.userAns}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}