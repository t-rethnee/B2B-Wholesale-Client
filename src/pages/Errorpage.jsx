import React, { useState, useEffect } from 'react';
import { Home, RefreshCw, Search, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router';
const Errorpage = () => {
  const [glitchActive, setGlitchActive] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState([]);
 const navigate = useNavigate();
  useEffect(() => {
    // Create floating particles
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      speed: Math.random() * 2 + 1,
    }));
    setParticles(newParticles);

    // Glitch effect interval
    const glitchInterval = setInterval(() => {
      setGlitchActive(true);
      setTimeout(() => setGlitchActive(false), 200);
    }, 3000);

    return () => clearInterval(glitchInterval);
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <div 
      className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 relative overflow-hidden flex items-center justify-center"
      onMouseMove={handleMouseMove}
    >
      {/* Animated background particles */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute bg-white rounded-full opacity-20 animate-pulse"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animation: `float ${particle.speed + 3}s ease-in-out infinite`,
          }}
        />
      ))}

      {/* Interactive gradient orb that follows mouse */}
      <div
        className="absolute w-96 h-96 bg-gradient-radial from-pink-500/30 to-transparent rounded-full blur-xl transition-all duration-300 pointer-events-none"
        style={{
          left: `${mousePosition.x}%`,
          top: `${mousePosition.y}%`,
          transform: 'translate(-50%, -50%)',
        }}
      />

      {/* Main content container */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Glitchy 404 text */}
        <div className="relative mb-8">
          <h1 
            className={`text-8xl md:text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 transition-all duration-200 ${
              glitchActive ? 'animate-pulse filter blur-sm' : ''
            }`}
            style={{
              textShadow: glitchActive ? '2px 0 #ff0000, -2px 0 #00ffff' : 'none',
            }}
          >
            404
          </h1>
          {glitchActive && (
            <h1 className="absolute inset-0 text-8xl md:text-9xl font-bold text-red-500 opacity-70 transform translate-x-1">
              404
            </h1>
          )}
        </div>

        {/* Error message with typewriter effect */}
        <div className="mb-8">
          <h2 className="text-2xl md:text-4xl font-semibold text-white mb-4 animate-pulse">
            Oops! Page Not Found
          </h2>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Looks like you've ventured into the digital void. The page you're looking for has either moved, 
            been deleted, or is hiding in another dimension.
          </p>
        </div>

        {/* Interactive action buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
      <button
        onClick={() => navigate('/')}
        className="group flex items-center gap-3 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25"
      >
        <Home className="w-5 h-5 group-hover:rotate-12 transition-transform" />
        Go to Home
      </button>
    </div>

       

        {/* Fun fact or quote */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-400 italic">
            "Not all who wander are lost... but this page definitely is." 💫
          </p>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-20 h-20 border-2 border-pink-400/30 rounded-full animate-spin"></div>
      <div className="absolute bottom-10 right-10 w-16 h-16 border-2 border-blue-400/30 rounded-full animate-bounce"></div>
      <div className="absolute top-1/2 left-10 w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-pulse opacity-60"></div>
      <div className="absolute top-1/4 right-20 w-8 h-8 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full animate-ping opacity-60"></div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
      `}</style>
    </div>
  );
};

export default Errorpage;