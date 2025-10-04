
import { Link, NavLink } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";

export default function Navbar() {
  const { state, actions } = useApp();
  const linkClass = ({ isActive }) =>
  `px-2 py-1 rounded ${isActive ? "text-blue-600 font-semibold" : "text-gray-700 hover:text-gray-900"}`;
  return (
    <header className="bg-white border-b sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-bold text-xl text-green-800">Learn&Play 🚀</Link>

        <nav className="flex items-center gap-4">
          <NavLink to="/" className={linkClass}>Home</NavLink>
          <NavLink to="/" className={linkClass}>Classes</NavLink>
          <NavLink to="/leaderboard" className={linkClass}>Leaderboard</NavLink>
          <NavLink to="/about" className={linkClass}>About</NavLink>
          {state.user ? (
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600">Hi, {state.user.name} • Pts: <b>{state.points}</b></span>
              <button onClick={actions.logout} className="text-sm px-3 py-1 rounded bg-gray-100 hover:bg-gray-200">Logout</button>
            </div>
          ) : (
            <NavLink to="/login" className="px-3 py-1 rounded bg-blue-600 text-white hover:bg-blue-700">Login</NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}