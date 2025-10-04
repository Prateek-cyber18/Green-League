import React from 'react';
import { Link } from 'react-router-dom';

const chapters = [
    { name: "Food And Nutrition", path: "/food-nutrient" },
    { name: "Bio Diversity", path: "/bio-diversity" },
    { name: "Living Organisms", path: "/food-chain" },
    { name: "Material Around Us", path: "/material-around" },
    { name: "Water Management", path: "/river-cleanup" }
];

export default function HomePage() {
    
    const state = { user: null }; 

    return (
        <div className="container mx-auto px-4 py-8">
            
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
                    Welcome to Gamify 🚀
                </h1>
                <p className="text-lg text-gray-300">
                    Your learning adventure starts here. Quizzes, puzzles, and games to make learning fun.
                </p>
                {!state.user && (
                    <Link to="/login" className="mt-6 inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-lg transition">
                        Get Started
                    </Link>
                )}
            </div>

            <div className="mb-16">
                <h2 className="text-2xl font-semibold text-white mb-6 text-center">Choose Your Chapter</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {chapters.map((chapter) => (
                        <Link 
                            key={chapter.name} 
                            to={chapter.path} 
                            className="bg-emerald-800 bg-opacity-40 backdrop-blur-md border border-emerald-600 rounded-xl p-4 text-center transform hover:scale-105 hover:shadow-2xl transition-all duration-300"
                        >
                            <div className="text-xl font-bold text-white">{chapter.name}</div>
                            <div className="text-sm text-emerald-200 mt-1">Games & Puzzles</div>
                        </Link>
                    ))}
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-semibold text-white mb-6 text-center">Fun Activities</h2>
                <div className="flex flex-wrap justify-center gap-8">
                    <Link 
                        to="/plant-game" 
                        className="bg-blue-700 bg-opacity-40 backdrop-blur-md border border-blue-500 rounded-xl p-6 w-full max-w-sm text-center transform hover:scale-105 hover:shadow-2xl transition-all duration-300"
                    >
                        <div className="text-6xl mb-4">🌱</div>
                        <h2 className="text-2xl font-bold text-white mb-2">Plant Identifier</h2>
                        <p className="text-green-200">
                            Have a plant you don't recognize? Snap a photo and let's find out what it is!
                        </p>
                    </Link>

                    <Link to="/food-nutrient" className="bg-blue-700 bg-opacity-40 backdrop-blur-md border border-blue-500 rounded-xl p-6 w-full max-w-sm text-center transform hover:scale-105 hover:shadow-2xl transition-all duration-300">
                        <div className="text-6xl mb-4">🍔</div>
                        <h2 className="text-2xl font-bold text-white mb-2">Nutrients Matching</h2>
                        <p className="text-blue-200">Match the food to the correct nutrient to win!</p>
                    </Link>
                </div>
            </div>
        </div>
    );
}