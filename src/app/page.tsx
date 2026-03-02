'use client';

import SmokeScene from '@/components/SmokeScene';

export default function Home() {
  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      <SmokeScene />
      
      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="text-center">
          <h1 className="text-8xl md:text-9xl font-bold mb-4 animate-pulse drop-shadow-2xl">
            <span className="bg-gradient-to-r from-pink-400 via-yellow-300 to-green-400 bg-clip-text text-transparent">
              Happy
            </span>
          </h1>
          <h1 className="text-8xl md:text-9xl font-bold animate-pulse drop-shadow-2xl">
            <span className="bg-gradient-to-r from-orange-400 via-red-400 to-purple-400 bg-clip-text text-transparent">
              Holi!
            </span>
          </h1>
          <p className="text-2xl mt-8 text-white/90 animate-bounce">
            🎨 Festival of Colors 🎨
          </p>
        </div>
      </div>
    </div>
  );
}
