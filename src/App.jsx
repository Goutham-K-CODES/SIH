import React, { useState } from "react";
import Chatbox from './Chatbox'

export default function App() {
  const [showChatbox, setShowChatbox] = useState(false);

  /* 
   * Background Image Concept: Hyper-realistic satellite orbiting Earth
   * - Satellite positioned upper right with blue solar panels and silver dish
   * - Earth's curved horizon with blue aura and atmosphere gradient
   * - Deep black space with distant stars
   * - Dramatic sunlight from top left creating realistic reflections
   * - Style: cinematic realism, 8K resolution, NASA photography aesthetic
   */

  return (
    <div
      className="relative h-screen w-screen bg-cover bg-center bg-no-repeat animate-bg-shift"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3')`,
        backgroundPosition: 'center center',
        backgroundSize: 'cover'
      }}
    >
      {/* Animated space atmosphere overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 via-transparent to-black/30 animate-pulse"></div>
      
      {/* Animated subtle star field overlay */}
      <div className="absolute inset-0 opacity-30 animate-twinkle" 
           style={{
             backgroundImage: `radial-gradient(2px 2px at 20px 30px, #fff, transparent),
                               radial-gradient(2px 2px at 40px 70px, rgba(255,255,255,0.8), transparent),
                               radial-gradient(1px 1px at 90px 40px, #fff, transparent),
                               radial-gradient(1px 1px at 130px 80px, rgba(255,255,255,0.6), transparent),
                               radial-gradient(2px 2px at 160px 30px, #fff, transparent)`,
             backgroundRepeat: 'repeat',
             backgroundSize: '200px 100px'
           }}>
      </div>
      
      {/* Floating satellite animation */}
      <div className="absolute top-20 right-20 opacity-20 animate-float">
        <div className="text-6xl">🛰️</div>
      </div>
      
      {/* Additional floating elements */}
      <div className="absolute top-40 left-20 opacity-15 animate-float" style={{animationDelay: '2s'}}>
        <div className="text-4xl">🌍</div>
      </div>
      
      <div className="absolute bottom-32 right-32 opacity-10 animate-float" style={{animationDelay: '4s'}}>
        <div className="text-5xl">⭐</div>
      </div>
      <div
        className={`absolute inset-0 flex flex-col justify-center items-center text-white text-center px-4 transition-opacity duration-500 ${
          showChatbox ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <h1 className="mb-8 text-3xl md:text-5xl font-[orbitron] drop-shadow-lg mr-3">
          Satellite Vision AI<br />
          <span className="text-2xl md:text-3xl text-blue-300">Exploring Beyond Earth's Horizon</span>
        </h1>
        <p className="mb-8 text-lg md:text-xl text-gray-200 max-w-2xl leading-relaxed">
          Advanced AI-powered satellite imagery analysis for space exploration, 
          Earth observation, and cosmic discovery.
        </p>
        <button
  className="px-8 py-3 rounded-full bg-gradient-to-r from-white to-gray-200 text-black font-semibold shadow-lg hover:from-gray-100 hover:to-gray-300 transition-all duration-300 transform hover:scale-105"
  onClick={() => setShowChatbox(true)}
>
  🛰️ Launch Analysis
</button>

      </div>
      <div
        className={`fixed top-0 right-0 h-full w-1/2 bg-white/20 backdrop-blur-lg shadow-2xl transition-transform duration-700 ease-in-out ${
          showChatbox ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ borderLeft: "1px solid rgba(255,255,255,0.15)" }}
      >
        {/* Close Button */}
        <div className="absolute top-4 right-4 z-10">
          <button
            onClick={() => setShowChatbox(false)}
            className="p-2 bg-red-500/80 hover:bg-red-600 text-white rounded-full transition-all duration-200 transform hover:scale-110 shadow-lg"
            title="Close Chat"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        {/* Render actual chatbox here */}
        <Chatbox />
      </div>
    </div>
  );
}
