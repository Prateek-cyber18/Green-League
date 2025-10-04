import React from 'react';
import { Outlet } from 'react-router-dom';
import AnimatedBackground from './AnimatedBackground.jsx';

// A simpler layout for authentication pages (Login, SignUp)
export default function AuthLayout() {
  return (
    <div className="relative min-h-screen flex flex-col text-white overflow-hidden">
      {/* Background Layer */}
      <div className="fixed inset-0 -z-10">
        <AnimatedBackground />
      </div>

      {/* Foreground Content (no Navbar or Footer) */}
      <div className="relative z-10 flex flex-col flex-1">
        <main className="flex-1 flex items-center justify-center">
          {/* The Outlet will render either LoginPage or SignUp */}
          <Outlet />
        </main>
      </div>
    </div>
  );
}