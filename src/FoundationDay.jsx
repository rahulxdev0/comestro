import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

// Simple confetti component using canvas
const ConfettiCanvas = () => {
  const canvasRef = React.useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const confettiPieces = [];
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#f0932b', '#eb4d4b', '#6c5ce7', '#a29bfe'];

    // Create confetti pieces
    for (let i = 0; i < 80; i++) {
      confettiPieces.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        vx: (Math.random() - 0.5) * 2,
        vy: Math.random() * 3 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 5 + 3,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      confettiPieces.forEach((piece, index) => {
        piece.x += piece.vx;
        piece.y += piece.vy;
        piece.rotation += piece.rotationSpeed;

        ctx.save();
        ctx.translate(piece.x, piece.y);
        ctx.rotate((piece.rotation * Math.PI) / 180);
        ctx.fillStyle = piece.color;
        ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size);
        ctx.restore();

        // Reset confetti when it goes off screen
        if (piece.y > canvas.height + 10) {
          piece.y = -10;
          piece.x = Math.random() * canvas.width;
        }
        
        if (piece.x > canvas.width + 10 || piece.x < -10) {
          piece.x = Math.random() * canvas.width;
          piece.y = -10;
        }
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-10"
    />
  );
};

const FoundationDay = () => {
  return (
    <div className="h-screen bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Confetti Effect */}
      <ConfettiCanvas />

      {/* Decorative Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-16 left-16 w-20 h-20 bg-blue-100 rounded-full opacity-40 animate-pulse"></div>
        <div className="absolute top-32 right-20 w-16 h-16 bg-purple-100 rounded-full opacity-40 animate-bounce"></div>
        <div className="absolute bottom-20 left-24 w-24 h-24 bg-pink-100 rounded-full opacity-40 animate-pulse"></div>
        <div className="absolute bottom-32 right-32 w-12 h-12 bg-indigo-100 rounded-full opacity-40"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-20 h-full flex flex-col items-center justify-center px-6 text-center">
        {/* Company Logo */}
        <div className="mb-10 transform hover:scale-110 transition-transform duration-300 -mt-10">
          <h1 className='text-8xl font-bold tracking-wide text-blue-600'><span className='text-orange-600'>Com</span>estro</h1>
        </div>

        {/* Celebration Badge */}
        <div className="mb-4 px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full text-white font-semibold text-sm animate-pulse shadow-lg">
          🎉 FOUNDATION DAY CELEBRATION 🎉
        </div>

        {/* Main Heading */}
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-3">
          <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            One Year
          </span>
          <br />
          <span className="text-gray-800">of Excellence</span>
        </h1>

        {/* Company Name */}
        <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold text-gray-700 mb-6">
          Comestro Techlabs Pvt. Ltd.
        </h2>

        {/* Celebration Message */}
        <p className="text-base md:text-lg text-gray-700 max-w-3xl mb-6 leading-relaxed">
          Today marks a significant milestone in our journey. One year of innovation, dedication, and 
          transforming the technological landscape together.
        </p>

        {/* Call to Action */}
        <Link to="/memories" className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-full transform hover:scale-105 transition-all duration-300 shadow-lg mb-4">
          Here’s Our Journey! 🚀
        </Link>

        {/* Footer Message */}
        <p className="text-sm text-gray-500 max-w-2xl">
          Thank you to everyone who has been part of this incredible journey. Together, we build the future.
        </p>
      </div>
    </div>
  );
};

export default FoundationDay;