"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Custom SVG Icons with gradient fills
function IconCX() {
  return (
    <svg viewBox="0 0 48 48" width="48" height="48" className="w-10 h-10">
      <defs>
        <linearGradient id="cxGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{stopColor: "#00BFFF"}}/>
          <stop offset="50%" style={{stopColor: "#8B5CF6"}}/>
          <stop offset="100%" style={{stopColor: "#FF2D92"}}/>
        </linearGradient>
      </defs>
      {/* Heart with route path */}
      <path 
        d="M24 36c-1.5-1.5-3-3-4.5-4.5C17 29 15 27 13 25c-2-2-4-4-6-6 2-2 4-4 6-6 2-2 4-4 6-6 2 2 4 4 6 6 2 2 4 4 6 6-2 2-4 4-6 6-2 2-4 4-6 6z" 
        fill="url(#cxGradient)"
      />
      <path 
        d="M12 20l8 8 8-8" 
        stroke="white" 
        strokeWidth="2" 
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="opacity-80"
      />
    </svg>
  );
}

function IconStrategy() {
  return (
    <svg viewBox="0 0 48 48" width="48" height="48" className="w-10 h-10">
      <defs>
        <linearGradient id="strategyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{stopColor: "#00BFFF"}}/>
          <stop offset="50%" style={{stopColor: "#8B5CF6"}}/>
          <stop offset="100%" style={{stopColor: "#FF2D92"}}/>
        </linearGradient>
      </defs>
      {/* Lightbulb */}
      <path 
        d="M24 8c-2 0-4 1-5 3-1 2-1 4-1 6 0 2 1 4 2 6 1 2 2 4 3 6 1 2 1 4 1 6h2c0-2 0-4 1-6 1-2 2-4 3-6 1-2 2-4 2-6 0-2 0-4-1-6-1-2-3-3-5-3z" 
        fill="url(#strategyGradient)"
      />
      {/* Compass */}
      <circle cx="24" cy="24" r="12" stroke="white" strokeWidth="2" fill="none" className="opacity-60"/>
      <path d="M24 12l2 12-2 12" stroke="white" strokeWidth="2" fill="none" className="opacity-60"/>
      <path d="M12 24l12 2 12-2" stroke="white" strokeWidth="2" fill="none" className="opacity-60"/>
    </svg>
  );
}

function IconCampaign() {
  return (
    <svg viewBox="0 0 48 48" width="48" height="48" className="w-10 h-10">
      <defs>
        <linearGradient id="campaignGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{stopColor: "#00BFFF"}}/>
          <stop offset="50%" style={{stopColor: "#8B5CF6"}}/>
          <stop offset="100%" style={{stopColor: "#FF2D92"}}/>
        </linearGradient>
      </defs>
      {/* Speaker */}
      <path 
        d="M16 20h8l6-4v12l-6-4h-8z" 
        fill="url(#campaignGradient)"
      />
      {/* Hearts coming out */}
      <path d="M28 16l2 2 2-2" fill="none" stroke="white" strokeWidth="1.5" className="opacity-80"/>
      <path d="M30 18l1 1 1-1" fill="none" stroke="white" strokeWidth="1.5" className="opacity-60"/>
      <path d="M32 20l0.5 0.5 0.5-0.5" fill="none" stroke="white" strokeWidth="1.5" className="opacity-40"/>
    </svg>
  );
}

function IconData() {
  return (
    <svg viewBox="0 0 48 48" width="48" height="48" className="w-10 h-10">
      <defs>
        <linearGradient id="dataGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{stopColor: "#00BFFF"}}/>
          <stop offset="50%" style={{stopColor: "#8B5CF6"}}/>
          <stop offset="100%" style={{stopColor: "#FF2D92"}}/>
        </linearGradient>
      </defs>
      {/* Funnel */}
      <path 
        d="M8 8h32l-4 8-4 8-4 8-4 8-4 8-4 8-4 8z" 
        fill="url(#dataGradient)"
      />
      {/* Hearts/pulses going through */}
      <circle cx="24" cy="16" r="1" fill="white" className="opacity-80 animate-pulse"/>
      <circle cx="24" cy="24" r="1" fill="white" className="opacity-60 animate-pulse" style={{animationDelay: '0.2s'}}/>
      <circle cx="24" cy="32" r="1" fill="white" className="opacity-40 animate-pulse" style={{animationDelay: '0.4s'}}/>
    </svg>
  );
}

const carouselItems = [
  {
    id: 1,
    title: "CX & Klantreizen",
    icon: IconCX,
    body: "Wij ontwerpen klantreizen die vloeiend en consistent aanvoelen, afgestemd op wat jouw klanten écht beweegt. Empathie + data zorgen voor ervaringen die raken én converteren — van eerste klik tot blijvende loyaliteit.",
  },
  {
    id: 2,
    title: "Innovatie & Strategie",
    icon: IconStrategy,
    body: "Nieuwe inzichten leiden tot nieuwe kansen. Wij helpen je koers te zetten met een scherpe digitale strategie en plannen die flexibel inspelen op verandering, zodat jouw merk voorop blijft lopen.",
  },
  {
    id: 3,
    title: "Creatieve Campagnes",
    icon: IconCampaign,
    body: "Van social tot omni-channel: wij bedenken campagnes die opvallen, verbinden en aanzetten tot interactie. Concepten die je merkverhaal tot leven brengen en impact maken.",
  },
  {
    id: 4,
    title: "Data & Funnels",
    icon: IconData,
    body: "Maximaliseer conversie met data-gedreven funnels. Wij meten, testen en optimaliseren continu, zodat jouw marketingbudget meetbare resultaten oplevert.",
  },
];

export default function CarouselSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % carouselItems.length);
    }, 6000); // 6 seconds

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % carouselItems.length);
    setIsAutoPlaying(false);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + carouselItems.length) % carouselItems.length);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

  return (
    <section className="relative bg-[#0B0E14] text-white py-20 lg:py-28">
      {/* Background gradient elements */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 left-1/4 w-64 h-64 bg-gradient-to-r from-pink-500/5 to-blue-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold leading-tight">
              Waarom{" "}
              <span className="bg-gradient-to-r from-[#00BFFF] via-[#8B5CF6] to-[#FF2D92] bg-clip-text text-transparent">
                klantinzicht
              </span>{" "}
              het hart van onze aanpak is
            </h2>
            
            <p className="text-[#9CA3AF] text-lg leading-relaxed">
              Inzicht vormt de &apos;pulse&apos; van elke succesvolle customer experience. Deze focus op wat klanten voelen en verwachten vertaalt zich in digitale ervaringen die écht verbinding maken.
            </p>
            
            <a 
              href="#contact"
              className="inline-flex items-center text-white hover:text-transparent hover:bg-gradient-to-r hover:from-[#00BFFF] hover:via-[#8B5CF6] hover:to-[#FF2D92] hover:bg-clip-text transition-all duration-300 font-medium"
            >
              Lees verder →
            </a>
          </motion.div>

          {/* Right Carousel */}
          <div className="relative">
            {/* Carousel Container */}
            <div className="relative h-80 lg:h-96">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="absolute inset-0"
                >
                  <div className="relative bg-gradient-to-br from-[#0B0E14] to-[#1A1D2A] rounded-2xl p-8 border border-white/5 hover:border-white/10 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 h-full">
                    {/* Icon */}
                    <div className="mb-6">
                      {React.createElement(carouselItems[currentIndex].icon)}
                    </div>
                    
                    {/* Content */}
                    <div className="space-y-4">
                      <h3 className="text-xl font-bold text-white">
                        {carouselItems[currentIndex].title}
                      </h3>
                      <p className="text-[#D9E0E7] leading-relaxed">
                        {carouselItems[currentIndex].body}
                      </p>
                      <a 
                        href="#contact"
                        className="inline-flex items-center text-white hover:text-transparent hover:bg-gradient-to-r hover:from-[#00BFFF] hover:via-[#8B5CF6] hover:to-[#FF2D92] hover:bg-clip-text transition-all duration-300 text-sm font-medium"
                      >
                        Lees verder →
                      </a>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation Dots */}
            <div className="flex justify-center mt-6 space-x-2">
              {carouselItems.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? "bg-gradient-to-r from-[#00BFFF] via-[#8B5CF6] to-[#FF2D92]"
                      : "bg-[#9CA3AF] hover:bg-[#D1D5DB]"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            {/* Navigation Arrows (Desktop only) */}
            <div className="hidden lg:block">
              <button
                onClick={goToPrevious}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#111418] border border-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/5 transition-all duration-300 opacity-0 group-hover:opacity-100"
                aria-label="Previous slide"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              
              <button
                onClick={goToNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#111418] border border-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/5 transition-all duration-300 opacity-0 group-hover:opacity-100"
                aria-label="Next slide"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
