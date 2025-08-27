import React, { useState, useEffect, useCallback } from 'react';

const Memories = () => {
  // Sample images - replace these URLs with your actual memory photos
  const memories = [
    {
      url: 'https://ik.imagekit.io/e4sw0ssn2/teacher_profiles/comestro/IMG_3103.HEIC?updatedAt=1756264983400',
      title: 'Team Formation - January 2024',
      description: 'The beginning of our incredible journey at Comestro Tech Labs'
    },
    {
      url: 'https://ik.imagekit.io/e4sw0ssn2/teacher_profiles/comestro/IMG_2258.HEIC?updatedAt=1756264979880',
      title: 'First Project Launch - March 2024',
      description: 'Celebrating our first successful project deployment'
    },
    {
      url: 'https://ik.imagekit.io/e4sw0ssn2/teacher_profiles/comestro/IMG_1532.HEIC?updatedAt=1756264976167',
      title: 'Innovation Workshop - June 2024',
      description: 'Brainstorming sessions that led to breakthrough ideas'
    },
    {
      url: 'https://ik.imagekit.io/e4sw0ssn2/teacher_profiles/comestro/IMG_1522.HEIC?updatedAt=1756264974691',
      title: 'Team Building Event - August 2024',
      description: 'Strengthening bonds beyond work'
    },
    {
      url: 'https://ik.imagekit.io/e4sw0ssn2/teacher_profiles/comestro/IMG_1585.HEIC?updatedAt=1756264975544',
      title: 'Product Demo Day - October 2024',
      description: 'Showcasing our innovations to stakeholders'
    },
    {
      url: 'https://ik.imagekit.io/e4sw0ssn2/teacher_profiles/comestro/IMG_1532.HEIC?updatedAt=1756264976167',
      title: 'Year-End Celebration - December 2024',
      description: 'Reflecting on a year of growth and achievements'
    },
    {
      url: 'https://ik.imagekit.io/e4sw0ssn2/teacher_profiles/comestro/IMG_1590.HEIC?updatedAt=1756264976325',
      title: 'Year-End Celebration - December 2024',
      description: 'Reflecting on a year of growth and achievements'
    },
    {
      url: 'https://ik.imagekit.io/e4sw0ssn2/teacher_profiles/comestro/IMG_2958.HEIC?updatedAt=1756264981181',
      title: 'Year-End Celebration - December 2024',
      description: 'Reflecting on a year of growth and achievements'
    },
    {
      url: 'https://ik.imagekit.io/e4sw0ssn2/teacher_profiles/comestro/IMG_1572.HEIC?updatedAt=1756264975367',
      title: 'Year-End Celebration - December 2024',
      description: 'Reflecting on a year of growth and achievements'
    },
    {
      url: 'https://ik.imagekit.io/e4sw0ssn2/teacher_profiles/comestro/IMG_1522.HEIC?updatedAt=1756264974691',
      title: 'Year-End Celebration - December 2024',
      description: 'Reflecting on a year of growth and achievements'
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const [direction, setDirection] = useState('next');

  const SLIDE_DURATION = 6000; // 6 seconds per slide

  // Auto-play functionality with smooth progress
  useEffect(() => {
    if (!isPlaying) {
      setProgress(0);
      return;
    }

    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const newProgress = (elapsed / SLIDE_DURATION) * 100;
      
      if (newProgress >= 100) {
        setProgress(0);
        setDirection('next');
        setCurrentIndex(prev => (prev + 1) % memories.length);
      } else {
        setProgress(newProgress);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [isPlaying, currentIndex, memories.length]);

  // Hide controls after inactivity
  useEffect(() => {
    const timer = setTimeout(() => {
      if (isPlaying) setShowControls(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [showControls, isPlaying]);


  const goToPrevious = useCallback(() => {
    setDirection('prev');
    setCurrentIndex(prev => (prev - 1 + memories.length) % memories.length);
    setProgress(0);
  }, [memories.length]);

  const goToNext = useCallback(() => {
    setDirection('next');
    setCurrentIndex(prev => (prev + 1) % memories.length);
    setProgress(0);
  }, [memories.length]);

  const togglePlayPause = useCallback(() => {
    setIsPlaying(!isPlaying);
    if (isPlaying) setProgress(0);
  }, [isPlaying]);

  const resetSlideshow = useCallback(() => {
    setCurrentIndex(0);
    setProgress(0);
    setIsPlaying(true);
    setDirection('next');
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  }, []);


  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e) => {
      switch (e.key) {
        case 'ArrowLeft':
          goToPrevious();
          break;
        case 'ArrowRight':
          goToNext();
          break;
        case ' ':
          e.preventDefault();
          togglePlayPause();
          break;
        case 'Escape':
          if (isFullscreen) toggleFullscreen();
          break;
        case 'r':
          resetSlideshow();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [goToPrevious, goToNext, togglePlayPause, isFullscreen, toggleFullscreen, resetSlideshow]);


  return (
    <div 
      className="fixed inset-0 bg-black/20 overflow-hidden cursor-none"
    >
      <div className="relative top-0 right-0 p-4">
        <button className="text-white">
          exit
        </button>
      x</div>
      {/* Dynamic background with parallax effect */}
      <div className="absolute inset-0 transition-all duration-1000 ease-out">
        <div 
          className="absolute inset-0 bg-cover bg-center filter scale-110  transition-all duration-1000"
          style={{ 
            backgroundImage: `url(${memories[currentIndex]?.url})`,
            transform: direction === 'next' ? 'scale(1.1) translateX(-2%)' : 'scale(1.1) translateX(2%)'
          }}
        />
      </div>

      {/* Title and description with enhanced animation */}
      <div className={`absolute bottom-32 left-0 right-0 text-center text-white px-8 transition-all duration-1000 ${
        showControls ? 'opacity-100 transform translate-y-0' : 'opacity-70 transform translate-y-2'
      }`}>
        <h2 className="text-3xl md:text-5xl font-bold mb-3 drop-shadow-2xl bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent animate-pulse">
          {memories[currentIndex]?.title}
        </h2>
        <p className="text-lg md:text-xl opacity-90 drop-shadow-xl max-w-3xl mx-auto leading-relaxed">
          {memories[currentIndex]?.description}
        </p>
      </div>



      {/* Enhanced branding */}
      <div className={`absolute top-8 left-8 text-white transition-all duration-500 ${
        showControls ? 'opacity-100' : 'opacity-60'
      }`}>
        <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text">
          Comestro Tech Labs
        </h1>
        <p className="text-base md:text-lg opacity-80 font-light">Journey Through 2024</p>
      </div>

      {/* Modern progress bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-black/20">
        <div 
          className="h-full bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 transition-all duration-100 ease-linear shadow-lg"
          style={{
            width: isPlaying 
              ? `${((currentIndex / memories.length) * 100) + (progress / memories.length)}%`
              : `${((currentIndex + 1) / memories.length) * 100}%`
          }}
        />
      </div>
    </div>
  );
};

export default Memories;