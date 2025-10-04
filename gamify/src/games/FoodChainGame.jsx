import React, { useState, useEffect, useRef } from "react";

// FoodChainGame.jsx
// Tailwind CSS styling included

export default function FoodChainGame() {
  const LEVELS = [
    {
      id: 1,
      title: "Grassland Chain",
      correct: ["Grass", "Grasshopper", "Frog", "Snake", "Hawk"],
      description:
        "Order the organisms from producer -> primary consumer -> secondary consumer -> tertiary -> apex predator",
    },
    {
      id: 2,
      title: "Pond Chain",
      correct: ["Algae", "Zooplankton", "Small Fish", "Big Fish", "Heron"],
      description: "A pond food chain — arrange correctly.",
    },
    {
      id: 3,
      title: "Forest Chain",
      correct: ["Leaves", "Caterpillar", "Bird", "Cat", "Fox"],
      description: "A short forest chain.",
    },
  ];

  const [levelIndex, setLevelIndex] = useState(0);
  const level = LEVELS[levelIndex];

  const [items, setItems] = useState(shuffle([...level.correct]));
  const [dragIndex, setDragIndex] = useState(null);
  const [message, setMessage] = useState("");
  const [hintsUsed, setHintsUsed] = useState(0);
  const [lastScore, setLastScore] = useState(null);
  const [leaderboard, setLeaderboard] = useState(() => loadLeaderboard());

  const itemsRef = useRef(items);
  itemsRef.current = items;

  useEffect(() => {
    setItems(shuffle([...level.correct]));
    setDragIndex(null);
    setMessage("");
    setHintsUsed(0);
  }, [levelIndex]);

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function onDragStart(e, index) {
    setDragIndex(index);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", index);
  }

  function onDragOver(e) {
    e.preventDefault();
  }

  function onDrop(e, dropIndex) {
    e.preventDefault();
    const from =
      dragIndex !== null ? dragIndex : Number(e.dataTransfer.getData("text/plain"));
    if (from === dropIndex) return;
    const newItems = [...itemsRef.current];
    const [moved] = newItems.splice(from, 1);
    newItems.splice(dropIndex, 0, moved);
    setItems(newItems);
    setDragIndex(null);
  }

  function moveUp(index) {
    if (index === 0) return;
    const newItems = [...items];
    [newItems[index - 1], newItems[index]] = [newItems[index], newItems[index - 1]];
    setItems(newItems);
  }

  function moveDown(index) {
    if (index === items.length - 1) return;
    const newItems = [...items];
    [newItems[index + 1], newItems[index]] = [newItems[index], newItems[index + 1]];
    setItems(newItems);
  }

  function checkAnswer() {
    let score = 0;
    level.correct.forEach((c, i) => {
      if (items[i] === c) score += 20;
    });
    const hintPenalty = hintsUsed * 5;
    score = Math.max(0, score - hintPenalty);
    setLastScore(score);

    if (score === 100) setMessage("Perfect! You ordered the chain correctly!");
    else if (score >= 60) setMessage("Great job — mostly correct!");
    else setMessage("Keep practicing — try again or use a hint.");

    const entry = { name: "You", score, level: level.title, date: new Date().toISOString() };
    setLeaderboard(saveToLeaderboard(entry));
  }

  function useHint() {
    const wrongIndices = level.correct
      .map((c, i) => (items[i] !== c ? i : null))
      .filter((i) => i !== null);

    if (wrongIndices.length === 0) {
      setMessage("All positions are already correct!");
      return;
    }

    const revealIndex = wrongIndices[Math.floor(Math.random() * wrongIndices.length)];
    const correctItem = level.correct[revealIndex];
    const fromIndex = items.indexOf(correctItem);

    if (fromIndex !== -1) {
      const newItems = [...items];
      newItems.splice(fromIndex, 1);
      newItems.splice(revealIndex, 0, correctItem);
      setItems(newItems);
    }

    setHintsUsed((h) => h + 1);
    setMessage(`Hint used — position ${revealIndex + 1} revealed (penalty -5 pts).`);
  }

  function nextLevel() {
    setLevelIndex((i) => (i + 1) % LEVELS.length);
  }

  function prevLevel() {
    setLevelIndex((i) => (i - 1 + LEVELS.length) % LEVELS.length);
  }

  function resetGame() {
    setItems(shuffle([...level.correct]));
    setMessage("");
    setHintsUsed(0);
    setLastScore(null);
  }

  function loadLeaderboard() {
    try {
      const raw = localStorage.getItem("gl_leaderboard_v1");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveToLeaderboard(entry) {
    const board = loadLeaderboard();
    board.push(entry);
    board.sort((a, b) => b.score - a.score);
    const trimmed = board.slice(0, 10);
    localStorage.setItem("gl_leaderboard_v1", JSON.stringify(trimmed));
    return trimmed;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-green-500 to-white p-6">
      <div className="max-w-4xl w-full bg-white shadow-2xl rounded-2xl p-6">
        <header className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              The Green League — Food Chain Game
            </h1>
            <p className="text-sm text-gray-500">
              Level: <span className="font-medium">{level.title}</span>
            </p>
          </div>
          <div className="text-right text-green-800">
            <div className="flex gap-2">
              <button onClick={prevLevel} className="px-3 py-1 rounded-lg border">
                Prev
              </button>
              <button onClick={nextLevel} className="px-3 py-1 rounded-lg border">
                Next
              </button>
              <button
                onClick={resetGame}
                className="px-3 py-1 rounded-lg bg-green-500 text-white"
              >
                Reset
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-1">Hints used: {hintsUsed}</p>
          </div>
        </header>

        <main className="grid grid-cols-1 md:grid-cols-2 gap-6 text-green-500 font-bold">
          {/* Draggable List */}
          <section>
            <h2 className="font-semibold mb-2">Drag to reorder</h2>
            <div className="space-y-2">
              {items.map((it, idx) => (
                <div
                  key={it}
                  draggable
                  onDragStart={(e) => onDragStart(e, idx)}
                  onDragOver={onDragOver}
                  onDrop={(e) => onDrop(e, idx)}
                  className="flex items-center justify-between p-3 rounded-lg border bg-gradient-to-r from-white to-green-50 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-green-100 text-green-700 font-semibold">
                      {idx + 1}
                    </div>
                    <div className="text-gray-800 font-medium">{it}</div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => moveUp(idx)} className="px-2 py-1 rounded border">
                      ↑
                    </button>
                    <button onClick={() => moveDown(idx)} className="px-2 py-1 rounded border">
                      ↓
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex gap-2">
              <button
                onClick={checkAnswer}
                className="px-4 py-2 rounded-lg bg-blue-600 text-white"
              >
                Submit
              </button>
              <button onClick={useHint} className="px-4 py-2 rounded-lg border">
                Hint (-5)
              </button>
            </div>

            <div className="mt-4 text-sm text-gray-600">
              <p>{level.description}</p>
              {lastScore !== null && (
                <div className="mt-2">
                  <p className="font-semibold">Score: {lastScore} / 100</p>
                  <p className="text-sm text-gray-700">{message}</p>
                </div>
              )}
            </div>
          </section>

          {/* Right Column: Correct preview & leaderboard */}
          <aside>
            <div className="mb-4 p-4 rounded-lg border bg-gray-50">
              <h3 className="font-semibold mb-2">Correct Order (locked)</h3>
              <ol className="list-decimal list-inside text-gray-700">
                {level.correct.map((c) => (
                  <li key={c} className="py-1">
                    {c}
                  </li>
                ))}
              </ol>
            </div>

            <div className="p-4 rounded-lg border bg-white">
              <h3 className="font-semibold mb-2">Local Leaderboard</h3>
              {leaderboard.length === 0 ? (
                <p className="text-sm text-gray-500">No scores yet — be the first!</p>
              ) : (
                <ol className="list-decimal list-inside text-gray-700">
                  {leaderboard.map((e, i) => (
                    <li key={i} className="py-1 flex justify-between">
                      <span className="font-medium">
                        {e.name} ({e.level})
                      </span>
                      <span className="text-sm">{e.score}</span>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </aside>
        </main>
      </div>
    </div>
  );
}

function BadgeLabel({ label, desc }) {
  return (
    <div className="px-3 py-1 rounded-full border text-sm bg-green-50">
      <span className="font-semibold">{label}</span>
      <span className="ml-2 text-xs text-gray-500">{desc}</span>
    </div>
  );
}