import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import AnimatedBackground from './AnimatedBackground.jsx';

export default function MainLayout() {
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
          {/* The Outlet will render the specific page component (e.g., HomePage) */}
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}