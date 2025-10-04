import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import HomePage from "./pages/HomePage.jsx";
import ClassPage from "./pages/ClassPage.jsx";
import PlantGame from "./games/PlantGame";
import GamePage from "./pages/GamePage.jsx";
import QuizPage from "./pages/QuizPage.jsx";
import LeaderboardPage from "./pages/LeaderboardPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import SignUp from "./pages/SignUp.jsx";  
import AboutPage from "./pages/AboutPage.jsx";
import { useApp } from "./context/AppContext.jsx";
import FoodNutrientGame from "./games/FoodNutrientGame";
import MaterialAroundUs from "./games/MaterialAroundUs";
import BiodiversityGame from "./games/BioDiveristyGame";
import FoodChainGame from "./games/FoodChainGame";
import AnimatedBackground from "./components/AnimatedBackground.jsx";
import RiverCleanupGame from "./games/RiverCleanupGame.jsx";

function Protected({ children }) {
  const { state } = useApp();
  if (!state.user) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
    <div className="relative min-h-screen flex flex-col text-white overflow-hidden">
      {/* Background Layer */}
      <div className="fixed inset-0 -z-10">
        <AnimatedBackground />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignUp />} /> 
            <Route path="/leaderboard" element={<LeaderboardPage />} />
            <Route path="/plant-game" element={<PlantGame />} />
            <Route path="/food-nutrient" element={<FoodNutrientGame />} />
            <Route path="/material-around" element={<MaterialAroundUs/>} />
            <Route path="/bio-diversity" element={<BiodiversityGame/>} />
            <Route path="/food-chain" element={<FoodChainGame/>} />
            <Route path="/river-cleanup" element={<RiverCleanupGame/>} />
            <Route
              path="/class/:classId"
              element={
                <Protected>
                  <ClassPage />
                </Protected>
              }
            />
            <Route
              path="/game/:gameId"
              element={
                <Protected>
                  <GamePage />
                </Protected>
              }
            />
            <Route
              path="/quiz/:quizId"
              element={
                <Protected>
                  <QuizPage />
                </Protected>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </div>
  );
}
