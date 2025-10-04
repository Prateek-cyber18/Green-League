import React, { useState } from "react";
import "./FoodNutrientGame.css"; // optional for styling

export default function FoodNutrientGame() {
  const [draggedFood, setDraggedFood] = useState(null);
  const [score, setScore] = useState(0);
  const [usedFoods, setUsedFoods] = useState([]);

  const foods = [
    { id: 1, name: "Apple", img: "https://img.icons8.com/color/96/apple.png", nutrient: "Vitamin C" },
    { id: 2, name: "Milk", img: "https://img.icons8.com/color/96/milk-bottle.png", nutrient: "Calcium" },
    { id: 3, name: "Steak", img: "https://img.icons8.com/color/96/steak.png", nutrient: "Protein" },
    { id: 4, name: "Carrot", img: "https://img.icons8.com/color/96/carrot.png", nutrient: "Vitamin A" },
  ];

  const nutrients = ["Vitamin C", "Protein", "Calcium", "Vitamin A"];

  const handleDragStart = (food) => {
    setDraggedFood(food);
  };

  const handleDrop = (nutrient) => {
    if (!draggedFood) return;

    if (draggedFood.nutrient === nutrient) {
      setScore(score + 10);
      setUsedFoods([...usedFoods, draggedFood.id]);
    } else {
      setScore(score - 5);
    }
    setDraggedFood(null);
  };

  return (
    <div style={{ textAlign: "center", color: "white", padding: "20px" }}>
      <h2>🥗 Match the Food to Its Nutrient!</h2>
      <h3 style={{ color: "lightgreen" }}>Score: {score}</h3>

      {/* Foods to drag */}
      <div style={{ display: "flex", justifyContent: "center", gap: "20px", margin: "20px" }}>
        {foods.map((food) => (
          <img
            key={food.id}
            src={food.img}
            alt={food.name}
            draggable={!usedFoods.includes(food.id)}
            onDragStart={() => handleDragStart(food)}
            style={{
              width: "80px",
              opacity: usedFoods.includes(food.id) ? 0.4 : 1,
              cursor: usedFoods.includes(food.id) ? "not-allowed" : "grab",
              transition: "0.3s",
            }}
          />
        ))}
      </div>

      {/* Nutrient drop zones */}
      <div style={{ display: "flex", justifyContent: "center", gap: "25px", flexWrap: "wrap" }}>
        {nutrients.map((nutrient, i) => (
          <div
            key={i}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => handleDrop(nutrient)}
            style={{
              border: "2px dashed #ccc",
              borderRadius: "10px",
              width: "150px",
              height: "150px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#222",
              color: "orange",
              fontWeight: "bold"
            }}
          >
            {nutrient}
          </div>
        ))}
      </div>
    </div>
  );
}