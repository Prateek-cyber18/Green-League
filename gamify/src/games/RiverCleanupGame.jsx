import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

// Data for each level of the game
const LEVELS = [
  [
    { id: 1, name: "Plastic Bottle", type: "garbage" },
    { id: 2, name: "Algae", type: "natural" },
    { id: 3, name: "Dead Leaf", type: "natural" },
    { id: 4, name: "Aluminium Can", type: "garbage" }
  ],
  [
    { id: 5, name: "Food Wrapper", type: "garbage" },
    { id: 6, name: "Fish", type: "natural" },
    { id: 7, name: "Coconut Husk", type: "natural" },
    { id: 8, name: "Glass Bottle", type: "garbage" },
    { id: 9, name: "Plastic Straw", type: "garbage" }
  ],
  [
    { id: 10, name: "Tin Foil", type: "garbage" },
    { id: 11, name: "Lotus Flower", type: "natural" },
    { id: 12, name: "Orange Peel", type: "natural" },
    { id: 13, name: "Styrofoam Cup", type: "garbage" },
    { id: 14, name: "Plastic Bag", type: "garbage" },
    { id: 15, name: "Leaf", type: "natural" },
    { id: 16, name: "Tin Can", type: "garbage" }
  ]
];

// The main game component
export default function RiverCleanupGame() {
  const [level, setLevel] = useState(0);
  const [items, setItems] = useState([]);
  const [score, setScore] = useState(0);
  const [pollution, setPollution] = useState(0);
  const [message, setMessage] = useState("Click garbage to clean the river, avoid natural things!");
  const [completed, setCompleted] = useState(false);

  // Load items for the current level
  useEffect(() => {
    // Adding a short delay for a smoother transition between levels
    const timeoutId = setTimeout(() => {
        setItems(shuffleArray(LEVELS[level]));
    }, 1000); 

    return () => clearTimeout(timeoutId);
  }, [level]);

  // Handle clicks on river items
  function handleClick(item) {
    if (completed) return;

    if (item.type === "garbage") {
      setScore((s) => s + 10);
      setMessage(`✅ Removed garbage: ${item.name}`);
    } else {
      setPollution((p) => p + 1);
      setMessage(`❌ Wrong! ${item.name} was natural → Pollution increased`);
    }
    const remaining = items.filter((i) => i.id !== item.id);
    setItems(remaining);

    // Check if the level is complete (all garbage removed)
    const anyGarbageLeft = remaining.some((i) => i.type === "garbage");
    if (!anyGarbageLeft) {
      if (level < LEVELS.length - 1) {
        setMessage(`🎉 Level ${level + 1} completed! Moving to Level ${level + 2}`);
        setLevel((lvl) => lvl + 1);
        setItems([]); // Clear items immediately for the "preparing" message to show
      } else {
        setCompleted(true);
        setMessage(`🏆 Congratulations! You have cleaned all levels and completed the game.`);
      }
    }
  }

  // Utility function to shuffle an array
  function shuffleArray(arr) {
    return arr
      .map((x) => ({ sort: Math.random(), value: x }))
      .sort((a, b) => a.sort - b.sort)
      .map((a) => a.value);
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-blue-950 text-white p-6 font-sans">
      <h1 className="text-3xl md:text-4xl font-bold mb-4 text-center">🌊 River Clean-up Game</h1>
      <p className="mb-2 text-blue-200">Level {level + 1} — Garbage In → Garbage Out (EVS Concept)</p>

      <div className="mb-4 text-lg">
        <span className="mr-6">Score: <span className="font-bold text-green-400">{score}</span></span>
        <span>Pollution: <span className="font-bold text-red-400">{pollution}</span></span>
      </div>

      <p className="mb-6 text-sm h-5">{message}</p>

      {/* River area */}
      <div className="relative w-full max-w-3xl h-80 bg-blue-800 rounded-xl overflow-hidden border-2 border-blue-600 shadow-lg">
        {items.length === 0 && !completed ? (
          <div className="flex items-center justify-center h-full text-blue-300 text-lg">Preparing next level...</div>
        ) : (
          items.map((item) => (
            <motion.div
              key={item.id}
              onClick={() => handleClick(item)}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              whileHover={{ scale: 1.1, zIndex: 10, boxShadow: "0px 0px 8px rgb(255,255,255)" }}
              className="absolute px-3 py-2 bg-blue-900/70 rounded-lg cursor-pointer border border-blue-400 text-sm select-none"
              style={{
                top: `${Math.random() * 75 + 5}%`,
                left: `${Math.random() * 80 + 5}%`
              }}
            >
              {item.name}
            </motion.div>
          ))
        )}
      </div>

      <footer className="mt-6 text-xs text-blue-400 text-center">
        Remove plastic, cans, and bottles. Don’t remove fish, leaves, or flowers!
      </footer>
    </div>
  );
}