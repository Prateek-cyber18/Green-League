import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";

const classes = ["Food And Nutrition", "Bio Diversity", "Living Organisms", "Material Around Us"];

export default function HomePage() {
  const { state } = useApp();
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
    <section className="bg-gradient-to-r from-green-300 to-emerald-600 border rounded-xl p-8 mb-8">

        <h1 className="text-3xl font-bold mb-2">Learn While You Play 🚀</h1>
        <p className="text-gray-700">Quizzes, puzzles, and games to make learning fun.</p>
        {!state.user && (
          <Link to="/login" className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded">Get Started</Link>
        )}
      </section>

      <h2 className="text-xl font-semibold mb-4">Choose Your Chapter</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {classes.map((c) => (
          
          <Link key={c} to={`/class/${c}`} className="border rounded-lg p-4 bg-green-500 hover:shadow">
            <div className="text-2xl font-bold text-black-800">{c}</div>
            <div className="text-sm text-gray-600">Games + Puzzles for Class {c}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}