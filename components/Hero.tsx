"use client";
import React from "react";

/**
 * Pulse Labs – Hero Section
 * -----------------------------------------------------------
 * - Dark premium canvas
 * - Gradient-accented headline (with the word "heart" highlighted)
 * - Heart humanoid illustration with fade effect
 * - CTA with gradient + accessible focus states
 * - Fully responsive, mobile-first
 *
 * TailwindCSS and Framer Motion required.
 */

const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-[#0B0E14] text-white">
      {/* Dynamic Background with Moving Elements */}
      <div className="pointer-events-none absolute inset-0">
        {/* Large gradient blob in corner */}
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full blur-3xl opacity-40 animate-pulse"
             style={{ background: "radial-gradient(60% 60% at 50% 50%, rgba(0,191,255,0.4) 0%, rgba(255,46,136,0.2) 50%, transparent 80%)" }}
        />
        
        {/* Soft spot effect behind character */}
        <div className="absolute top-1/2 right-1/4 h-64 w-64 rounded-full blur-2xl opacity-20 animate-pulse"
             style={{ 
               animationDelay: '1s',
               background: "radial-gradient(60% 60% at 50% 50%, rgba(111,123,255,0.3) 0%, transparent 70%)"
             }}
        />
        
        {/* Floating elements */}
        <div className="absolute top-20 left-1/4 w-3 h-3 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full blur-sm animate-bounce" style={{animationDelay: '0.3s'}}></div>
        <div className="absolute top-40 right-1/3 w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full blur-sm animate-bounce" style={{animationDelay: '0.8s'}}></div>
        <div className="absolute bottom-32 left-1/3 w-2.5 h-2.5 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full blur-sm animate-bounce" style={{animationDelay: '1.2s'}}></div>
        
        {/* Additional ambient glow */}
        <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full blur-3xl opacity-25 animate-pulse"
             style={{ 
               animationDelay: '2s',
               background: "radial-gradient(60% 60% at 50% 50%, rgba(255,46,136,0.2) 0%, transparent 70%)"
             }}
        />
        
        {/* Subtle moving circles */}
        <div className="absolute top-1/3 left-1/6 w-4 h-4 border border-white/10 rounded-full animate-spin" style={{animationDuration: '8s'}}></div>
        <div className="absolute bottom-1/4 right-1/6 w-3 h-3 border border-white/8 rounded-full animate-spin" style={{animationDuration: '12s', animationDirection: 'reverse'}}></div>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 pb-20 pt-28 md:grid-cols-2 md:gap-12 md:px-10 lg:pb-28 lg:pt-36">
        {/* Copy block */}
        <div className="relative z-10">
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Van klantinzicht naar <span className="text-[#2D7BFF]">strategie die impact maakt</span>
            
          </h1>
          <p className="mt-5 max-w-xl text-base/7 text-[#D9E0E7] sm:text-lg">
          Wij vertalen de stem van jouw klant naar strategische keuzes en verbeterideeën die merkloyaliteit versterken en bedrijfsgroei stimuleren.
          <p className="mt-6 max-w-2xl text-base/7 text-[#D9E0E7] sm:text-lg">
            Pulse Labs werkt als verlengstuk van jouw team.
            We duiken diep in klantgedrag en data om te ontdekken waar kansen liggen.
            Daarna ontwikkelen we de juiste strategie en concrete verbeterconcepten die teams helpen de klantbeleving naar een hoger niveau te tillen — met zichtbare impact op merk en resultaat.
          </p>
          </p>

          <div className="mt-8 flex items-center gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center rounded-2xl px-5 py-3 text-base font-semibold text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-pink-500/40"
              style={{
                background:
                  "linear-gradient(135deg, #00BFFF 0%, #6F7BFF 40%, #FF2E88 100%)",
                boxShadow:
                  "0 10px 30px rgba(111,123,255,0.25), 0 6px 18px rgba(255,46,136,0.20)",
              }}
            >
              Get started
              <svg
                className="ml-2 size-5 transition-transform duration-300 group-hover:translate-x-0.5"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path d="M7 5l6 5-6 5" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href="#services"
              className="rounded-2xl border border-white/15 px-5 py-3 text-base font-semibold text-white/90 backdrop-blur-sm transition hover:border-white/30 hover:text-white"
            >
              Explore services
            </a>
          </div>
        </div>

        {/* Illustration block */}
        <div className="relative z-10 flex items-start justify-center md:justify-end">
          <div className="relative aspect-[3/4] w-full max-w-xs md:max-w-sm lg:max-w-md -mt-24">
            {/* floating particles */}
            <div className="absolute -top-6 right-6 h-8 w-8 rounded-full bg-white/10 blur-md" />
            <div className="absolute bottom-10 -left-6 h-5 w-5 rounded-full bg-white/10 blur-sm" />

            {/* Heart Humanoid Image */}
            <div className="relative w-full h-full">
              <img 
                src="/hearthumanoid.svg" 
                alt="Heart Humanoid - Pulse Labs mascot" 
                className="w-full h-auto object-contain"
                loading="lazy"
                decoding="async"
                style={{
                  maskImage: 'linear-gradient(to bottom, black 0%, black 60%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 60%, transparent 100%)',
                  objectPosition: 'top center',
                  clipPath: 'polygon(0 0, 100% 0, 100% 95%, 0 95%)'
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;


