import React from "react";
import { motion } from "framer-motion";

// A single Firefly component for reusability
const Firefly = ({ top, left, duration, delay }) => {
  // Random keyframes for more natural, non-linear movement
  const xKeyframes = [0, Math.random() * 60 - 30, Math.random() * 60 - 30, 0];
  const yKeyframes = [0, Math.random() * 60 - 30, Math.random() * 60 - 30, 0];

  return (
    <motion.div
      className="absolute rounded-full z-20"
      style={{
        top,
        left,
        width: "4px",
        height: "4px",
        backgroundColor: "#f0e68c" /* A soft, firefly yellow */,
        boxShadow:
          "0 0 8px 3px #f0e68c, 0 0 12px 5px rgba(240, 230, 140, 0.5)", // Creates a glowing effect
      }}
      animate={{
        x: xKeyframes, // Drifts horizontally
        y: yKeyframes, // Drifts vertically
        opacity: [0, 1, 0], // Fades in and out
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
};

const RealisticNatureScene = () => {
  // --- Create an array to hold our fireflies ---
  const numFireflies = 25;
  const fireflies = Array.from({ length: numFireflies });

  return (
    <div
      className="relative w-full h-full overflow-hidden"
      style={{
        background: "linear-gradient(to bottom, #2d3a4d 0%, #5d6d7e 100%)", // Muted, dusky sky
      }}
    >
      {/* --- Part 1: The Shimmering Sun / Light Source --- */}
      <motion.div
        className="absolute top-[15%] left-[20%] w-48 h-48 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255,239,186,0.7) 0%, rgba(255,239,186,0) 70%)",
        }}
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.7, 0.9, 0.7],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* --- Part 2: The Ground & Trees Silhouette --- */}
      <div className="absolute bottom-0 left-0 w-full h-1/3 bg-[#1B2631]" />
      <svg
        className="absolute bottom-[33.33%] left-[10%] w-40 h-40 fill-[#1B2631] z-10"
        viewBox="0 0 100 100"
      >
        <path d="M50 0 L 10 100 H 90 Z" />
      </svg>
      <svg
        className="absolute bottom-[33.33%] left-[25%] w-24 h-24 fill-[#1B2631] z-10"
        viewBox="0 0 100 100"
      >
        <path d="M50 0 L 10 100 H 90 Z" />
      </svg>

      {/* --- Part 3: Drifting Fog Layers --- */}
      <motion.div
        className="absolute bottom-[10%] left-0 w-[150%] h-1/4 bg-white opacity-10 blur-2xl"
        initial={{ x: "-50%" }}
        animate={{ x: "0%" }}
        transition={{
          duration: 40,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-[5%] left-0 w-[150%] h-1/3 bg-white opacity-5 blur-3xl"
        initial={{ x: "0%" }}
        animate={{ x: "-50%" }}
        transition={{
          duration: 60,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
        }}
      />

      {/* --- Part 4: Animated Fireflies (NEW) --- */}
      {/* We map over the array and render a Firefly for each item */}
      {fireflies.map((_, index) => (
        <Firefly
          key={index}
          // Position randomly, focusing on the darker, lower half
          top={`${40 + Math.random() * 55}%`}
          left={`${Math.random() * 100}%`}
          // Randomize animation properties for each firefly
          duration={Math.random() * 8 + 6} // Duration between 6s and 14s
          delay={Math.random(5)} // Stagger start times
        />
      ))}
    </div>
  );
};

export default RealisticNatureScene;