
import { useEffect, useRef, useState } from "react";
import { useApp } from "../context/AppContext.jsx";

const GRID = 20;
const CELL = 20;
const WIDTH = GRID * CELL;
const HEIGHT = GRID * CELL;

const DIRS = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  w: { x: 0, y: -1 },
  s: { x: 0, y: 1 },
  a: { x: -1, y: 0 },
  d: { x: 1, y: 0 },
};

function randCell() {
  return {
    x: Math.floor(Math.random() * GRID),
    y: Math.floor(Math.random() * GRID),
  };
}

export default function Snake({ classId = "6" }) {
  const canvasRef = useRef(null);
  const { actions } = useApp();
  const [running, setRunning] = useState(true);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);

  const stateRef = useRef({
    snake: [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }],
    dir: { x: 1, y: 0 },
    pendingDir: { x: 1, y: 0 },
    apple: randCell(),
    speedMs: 140,
    lastTick: 0,
  });

  useEffect(() => {
    const onKey = (e) => {
      const key = e.key;
      if (!DIRS[key]) return;
      const nd = DIRS[key];
      const { dir } = stateRef.current;
      if (dir.x + nd.x === 0 && dir.y + nd.y === 0) return;
      stateRef.current.pendingDir = nd;
      if (gameOver) return;
      setRunning(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [gameOver]);

  useEffect(() => {
    const ctx = canvasRef.current.getContext("2d");

    const draw = () => {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, WIDTH, HEIGHT);

      ctx.strokeStyle = "#f0f0f0";
      for (let i = 0; i <= GRID; i++) {
        ctx.beginPath();
        ctx.moveTo(i * CELL, 0);
        ctx.lineTo(i * CELL, HEIGHT);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i * CELL);
        ctx.lineTo(WIDTH, i * CELL);
        ctx.stroke();
      }

      const { apple } = stateRef.current;
      ctx.fillStyle = "#ef4444";
      ctx.fillRect(apple.x * CELL, apple.y * CELL, CELL, CELL);

      ctx.fillStyle = "#10b981";
      for (const s of stateRef.current.snake) {
        ctx.fillRect(s.x * CELL, s.y * CELL, CELL, CELL);
      }

      if (gameOver) {
        ctx.fillStyle = "rgba(0,0,0,0.6)";
        ctx.fillRect(0, 0, WIDTH, HEIGHT);
        ctx.fillStyle = "#fff";
        ctx.font = "bold 20px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("Game Over", WIDTH / 2, HEIGHT / 2 - 10);
        ctx.font = "14px sans-serif";
        ctx.fillText(`Score: ${score}, WIDTH / 2, HEIGHT / 2 + 12`);
      }
    };

    let raf;
    const loop = (t) => {
      raf = requestAnimationFrame(loop);
      if (!running || gameOver) {
        draw();
        return;
      }
      const st = stateRef.current;
      if (t - st.lastTick < st.speedMs) {
        draw();
        return;
      }
      st.lastTick = t;

      st.dir = st.pendingDir;
      const head = st.snake[0];
      const nx = head.x + st.dir.x;
      const ny = head.y + st.dir.y;

      if (nx < 0 || nx >= GRID || ny < 0 || ny >= GRID) {
        endGame();
        return;
      }
      for (let i = 0; i < st.snake.length; i++) {
        if (st.snake[i].x === nx && st.snake[i].y === ny) {
          endGame();
          return;
        }
      }

      const newHead = { x: nx, y: ny };
      st.snake.unshift(newHead);

      if (nx === st.apple.x && ny === st.apple.y) {
        setScore((s) => s + 1);
        actions.addPoints(5);
        st.speedMs = Math.max(70, st.speedMs - 3);
        let next = randCell();
        while (st.snake.some((s) => s.x === next.x && s.y === next.y)) {
          next = randCell();
        }
        st.apple = next;
      } else {
        st.snake.pop();
      }

      draw();
    };

    const endGame = () => {
      setGameOver(true);
      setRunning(false);
      actions.recordGame(classId);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [running, gameOver, actions, classId, score]);

  const reset = () => {
    stateRef.current = {
      snake: [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }],
      dir: { x: 1, y: 0 },
      pendingDir: { x: 1, y: 0 },
      apple: randCell(),
      speedMs: 140,
      lastTick: 0,
    };
    setScore(0);
    setGameOver(false);
    setRunning(true);
  };

  return (
    <div className="bg-white border rounded p-4">
      <div className="flex items-center justify-between mb-3">
        <h1 className="text-xl font-bold">Snake</h1>
        <div className="text-sm text-gray-700">Score: <b>{score}</b></div>
      </div>

      <canvas
        ref={canvasRef}
        width={WIDTH}
        height={HEIGHT}
        className="border rounded w-full"
        style={{ maxWidth: WIDTH, background: "#fff" }}
      />

      <div className="mt-3 flex flex-wrap items-center gap-2">
        {!gameOver && (
          <button onClick={() => setRunning((r) => !r)} className="px-3 py-1 rounded bg-blue-600 text-white">
            {running ? "Pause" : "Resume"}
          </button>
        )}
        <button onClick={reset} className="px-3 py-1 rounded bg-gray-100">Reset</button>
        <span className="text-xs text-gray-500">Controls: Arrow keys or WASD • Eat apples • Avoid walls/self</span>
      </div>
    </div>
  );
}