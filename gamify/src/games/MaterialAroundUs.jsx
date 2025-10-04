import React, { useEffect, useState, useRef } from "react";

// --- Game Data ---

const OBJECTS = [
  { name: "Spoon", material: "Metal", emoji: "🥄" },
  { name: "Chair", material: "Wood", emoji: "🪑" },
  { name: "Water Bottle", material: "Plastic", emoji: "🧴" },
  { name: "Window", material: "Glass", emoji: "🪟" },
  { name: "T-shirt", material: "Fabric", emoji: "👕" },
  { name: "Rock", material: "Stone", emoji: "🪨" },
  { name: "Fork", material: "Metal", emoji: "🍴" },
  { name: "Book", material: "Paper", emoji: "📚" },
  { name: "Plate", material: "Ceramic", emoji: "🍽️" },
  { name: "Toy Car", material: "Plastic", emoji: "🚗" },
  { name: "Key", material: "Metal", emoji: "🔑" },
  { name: "Bookshelf", material: "Wood", emoji: " M" },
  { name: "Credit Card", material: "Plastic", emoji: "💳" },
  { name: "Mirror", material: "Glass", emoji: "🪞" },
  { name: "Jeans", material: "Fabric", emoji: "👖" },
  { name: "Brick", material: "Stone", emoji: "🧱" },
  { name: "Envelope", material: "Paper", emoji: "✉️" },
  { name: "Mug", material: "Ceramic", emoji: "☕" },
  { name: "Tire", material: "Rubber", emoji: "⚙️" },
  { name: "Leather Belt", material: "Leather", emoji: " M" },
  { name: "Nail", material: "Metal", emoji: " M" },
  { name: "Pencil", material: "Wood", emoji: "✏️" },
  { name: "Lego Brick", material: "Plastic", emoji: " M" },
  { name: "Lightbulb", material: "Glass", emoji: "💡" },
  { name: "Sock", material: "Fabric", emoji: "🧦" },
  { name: "Marble Statue", material: "Stone", emoji: " M" },
  { name: "Cardboard Box", material: "Paper", emoji: "📦" },
  { name: "Vase", material: "Ceramic", emoji: "🏺" },
  { name: "Eraser", material: "Rubber", emoji: " M" },
  { name: "Leather Wallet", material: "Leather", emoji: " M" },
  { name: "Coin", material: "Metal", emoji: "🪙" },
  { name: "Baseball Bat", material: "Wood", emoji: "⚾" },
  { name: "Comb", material: "Plastic", emoji: " M" },
  { name: "Magnifying Glass", material: "Glass", emoji: "🔍" },
  { name: "Towel", material: "Fabric", emoji: " M" },
  { name: "Pebble", material: "Stone", emoji: " M" },
  { name: "Newspaper", material: "Paper", emoji: "📰" },
  { name: "Tile", material: "Ceramic", emoji: " M" },
  { name: "Rubber Duck", material: "Rubber", emoji: " M" },
  { name: "Leather Shoe", material: "Leather", emoji: "👞" },
  { name: "Paperclip", material: "Metal", emoji: "📎" },
  { name: "Cutting Board", material: "Wood", emoji: " M" },
  { name: "Toothbrush", material: "Plastic", emoji: " M" },
  { name: "Eyeglasses", material: "Glass", emoji: "👓" },
  { name: "Blanket", material: "Fabric", emoji: " M" },
  { name: "Granite Countertop", material: "Stone", emoji: " M" },
  { name: "Magazine", material: "Paper", emoji: " M" },
  { name: "Flower Pot", material: "Ceramic", emoji: " M" },
  { name: "Rubber Gloves", material: "Rubber", emoji: " M" },
  { name: "Leather Jacket", material: "Leather", emoji: "🧥" },
  { name: "Wrench", material: "Metal", emoji: "🔧" },
  { name: "Picture Frame", material: "Wood", emoji: "🖼️" },
  { name: "Frisbee", material: "Plastic", emoji: " M" },
  { name: "Glass Jar", material: "Glass", emoji: " M" },
  { name: "Pillow", material: "Fabric", emoji: " M" },
  { name: "Concrete Block", material: "Stone", emoji: " M" },
  { name: "Calendar", material: "Paper", emoji: "📅" },
  { name: "Figurine", material: "Ceramic", emoji: " M" },
  { name: "Bouncy Ball", material: "Rubber", emoji: " M" },
  { name: "Football", material: "Leather", emoji: "🏈" },
  { name: "Can Opener", material: "Metal", emoji: " M" },
  { name: "Hanger", material: "Wood", emoji: " M" },
  { name: "Keyboard", material: "Plastic", emoji: "⌨️" },
  { name: "Beaker", material: "Glass", emoji: "🧪" },
  { name: "Rope", material: "Fabric", emoji: " M" },
  { name: "Fossil", material: "Stone", emoji: " M" },
  { name: "Ticket", material: "Paper", emoji: "🎟️" },
  { name: "Insulator", material: "Ceramic", emoji: " M" },
  { name: "Rubber Boot", material: "Rubber", emoji: " M" },
  { name: "Sofa", material: "Leather", emoji: "🛋️" },
  { name: "Ring", material: "Metal", emoji: "💍" },
  { name: "Rolling Pin", material: "Wood", emoji: " M" },
  { name: "Computer Mouse", material: "Plastic", emoji: "🖱️" },
  { name: "Glass Pitcher", material: "Glass", emoji: " M" },
  { name: "Flag", material: "Fabric", emoji: " M" },
  { name: "Slate", material: "Stone", emoji: " M" },
  { name: "Napkin", material: "Paper", emoji: " M" },
  { name: "Terracotta Pot", material: "Ceramic", emoji: " M" },
  { name: "Car Tire", material: "Rubber", emoji: " M" },
  { name: "Purse", material: "Leather", emoji: "👛" },
  { name: "Chain", material: "Metal", emoji: "⛓️" },
  { name: "Chopsticks", material: "Wood", emoji: " M" },
  { name: "Ruler", material: "Plastic", emoji: "📏" },
  { name: "Marbles", material: "Glass", emoji: " M" },
  { name: "Backpack", material: "Fabric", emoji: "🎒" },
  { name: "Diamond", material: "Stone", emoji: "💎" },
  { name: "Poster", material: "Paper", emoji: " M" },
  { name: "Crock Pot", material: "Ceramic", emoji: " M" },
  { name: "Door Stop", material: "Rubber", emoji: " M" },
  { name: "Baseball Glove", material: "Leather", emoji: " M" },
];

const MATERIALS = [
  "Metal",
  "Wood",
  "Plastic",
  "Glass",
  "Fabric",
  "Stone",
  "Paper",
  "Ceramic",
  "Rubber",
  "Leather",
];

// Helper function to get a new random object for the game
function getRandomObject() {
  return OBJECTS[Math.floor(Math.random() * OBJECTS.length)];
}

// --- Main Game Component ---

export default function MaterialAroundUsGame({ startingTime = 60 }) {
  // --- State Management ---
  const [timeLeft, setTimeLeft] = useState(startingTime);
  const [score, setScore] = useState(0);
  const [current, setCurrent] = useState(getRandomObject);
  const [message, setMessage] = useState("");
  const [running, setRunning] = useState(false);
  const [highScore, setHighScore] = useState(() => {
    // Safely get high score from localStorage
    try {
      return Number(localStorage.getItem("maus_highscore")) || 0;
    } catch {
      return 0;
    }
  });
  const [streak, setStreak] = useState(0);
  const timerRef = useRef(null);

  // --- Game Logic Effects ---

  // Timer effect
  useEffect(() => {
    if (running && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((t) => t - 1);
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [running, timeLeft]);

  // End game when timer hits zero
  useEffect(() => {
    if (timeLeft === 0 && running) {
      endGame();
    }
  }, [timeLeft, running]);

  // Save high score to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem("maus_highscore", String(highScore));
    } catch {}
  }, [highScore]);

  // --- Game Functions ---

  function handleChoice(material) {
    if (!running) return;
    const correct = material === current.material;
    if (correct) {
      setScore((s) => s + 10 + Math.floor(streak / 3) * 2);
      setMessage("Great! ✅");
      setStreak((st) => st + 1);
    } else {
      setMessage(`Oops — it's ${current.material}. ❌`);
      setStreak(0);
    }
    setTimeout(() => {
      setMessage("");
      setCurrent(getRandomObject());
    }, 700);
  }

  function startGame() {
    setScore(0);
    setTimeLeft(startingTime);
    setRunning(true);
    setCurrent(getRandomObject());
    setStreak(0);
    setMessage("");
  }

  function endGame() {
    setRunning(false);
    setMessage(`Time's up! Final score: ${score}`);
    if (score > highScore) setHighScore(score);
  }

  function resetGame() {
    setScore(0);
    setTimeLeft(startingTime);
    setRunning(false);
    setCurrent(getRandomObject());
    setStreak(0);
    setMessage("");
  }

  // Calculate progress for the timer bar
  const progress = Math.max(0, (timeLeft / startingTime));

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-3xl mx-auto p-6 bg-white rounded-2xl shadow-lg text-gray-800">
            <header className="flex items-center justify-between mb-4">
                <div>
                <h1 className="text-2xl font-bold">Material Around Us</h1>
                <p className="text-sm text-gray-500">
                    Identify the material of everyday objects — fast!
                </p>
                </div>
                <div className="text-right">
                <div className="text-sm text-gray-600">Time</div>
                <div className="font-mono text-xl">{timeLeft}s</div>
                </div>
            </header>

            <main className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
                {/* Left: object card and material choices */}
                <section className="col-span-1 md:col-span-2">
                <div className="p-6 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-4">
                        <div className="text-6xl">{current.emoji}</div>
                        <div>
                            <div className="text-xl font-semibold">{current.name}</div>
                            <div className="text-sm text-gray-500">
                                Pick which material it's made of
                            </div>
                        </div>
                        <div className="ml-auto text-right">
                            <div className="text-sm text-gray-500">Score</div>
                            <div className="text-2xl font-bold">{score}</div>
                            <div className="text-xs text-gray-500 mt-2">Streak: {streak}</div>
                        </div>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                        {MATERIALS.map((m) => (
                            <button
                            key={m}
                            onClick={() => handleChoice(m)}
                            disabled={!running}
                            className={`px-3 py-1.5 rounded-full border text-sm transition-shadow active:scale-95 focus:outline-none ${
                                running
                                ? "bg-white hover:bg-gray-100 hover:shadow-md"
                                : "opacity-60 cursor-not-allowed bg-gray-100"
                            }`}
                            >
                            {m}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="mt-4">
                    <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-gradient-to-r from-green-400 to-yellow-400 transition-all duration-500"
                        style={{ width: `${progress * 100}%` }} // Corrected style syntax
                    />
                    </div>
                </div>

                <div className="mt-3 text-sm text-gray-600 h-5">{message}</div>
                </section>

                {/* Right: Controls */}
                <aside className="p-4 bg-gray-50 rounded-xl flex flex-col gap-3">
                <div>
                    <div className="text-xs text-gray-500">High score</div>
                    <div className="text-xl font-semibold">{highScore}</div>
                </div>

                <div>
                    {!running ? (
                    <button
                        onClick={startGame}
                        className="w-full px-4 py-2 rounded-xl font-medium bg-blue-500 text-white shadow hover:bg-blue-600 transition-colors"
                    >
                        Start Game
                    </button>
                    ) : (
                    <button
                        onClick={endGame}
                        className="w-full px-4 py-2 rounded-xl font-medium bg-red-500 text-white hover:bg-red-600 transition-colors"
                    >
                        End Game
                    </button>
                    )}
                </div>

                <div>
                    <button
                    onClick={resetGame}
                    className="w-full px-3 py-2 rounded-md border text-sm hover:bg-gray-100 transition-colors"
                    >
                    Reset
                    </button>
                </div>

                <div className="text-xs text-gray-500 pt-2 border-t mt-2">
                    Tip: correct answers increase your streak and bonus
                    points!
                </div>
                </aside>
            </main>

            <footer className="mt-6 text-xs text-gray-500 text-center">
                Made for classrooms and kids — feel free to add images or sounds to make
                it more lively.
            </footer>
        </div>
    </div>
  );
}

