"use client";
import React from "react";
import { motion } from "framer-motion";

const services = [
  {
    title: "INNOVATIE & STRATEGIE",
    subtitle: "Van visie naar roadmap",
    description: "Wij vertalen klant- en marktinzichten naar een scherpe strategie. Ontdek nieuwe kansen, doorbreek de status quo en zet koers richting een merk dat relevant blijft in een veranderende wereld.",
    icon: "💡", // Icon removed from rendering
    color: "from-purple-500 to-pink-500",
    bgColor: "from-indigo-900 to-purple-900"
  },
  {
    title: "CX & KLANTREIZEN",
    subtitle: "Ervaringen die raken én converteren",
    description: "Wij ontwerpen klantreizen die emoties en resultaten combineren. Zicht op je touchpoints. Van eerste interactie tot blijvende loyaliteit, passend bij het merk.",
    icon: "🗺️", // Icon removed from rendering
    color: "from-purple-500 to-pink-500",
    bgColor: "from-indigo-900 to-purple-900"
  },
  {
    title: "DATA & SALES FUNNELS",
    subtitle: "Data als groeiversneller",
    description: "Wij optimaliseren je conversiepad met data-gedreven inzichten. Meet, test en verbeter continu voor voorspelbare én schaalbare groei. Altijd in co-creatie.",
    icon: "📊", // Icon removed from rendering
    color: "from-purple-500 to-pink-500",
    bgColor: "from-indigo-900 to-purple-900"
  },
  {
    title: "CREATIEVE CAMPAGNES",
    subtitle: "Van idee naar impact",
    description: "Wij ontwikkelen creatieve concepten die opvallen én verbinden. Van social tot omni-channel: campagnes die mensen raken en activeren.",
    icon: "📢", // Icon removed from rendering
    color: "from-purple-500 to-pink-500",
    bgColor: "from-indigo-900 to-purple-900"
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

export default function ServicesGridPlayful() {
  return (
    <section className="relative bg-gradient-to-br from-[#0B0E14] via-[#111418] to-[#0B0E14] text-white py-20 lg:py-28 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-[#00BFFF]/10 to-[#FF2E88]/10 rounded-full blur-3xl animate-pulse" style={{animationDuration: '4s'}}></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-tl from-[#FF2E88]/8 to-[#00BFFF]/5 rounded-full blur-2xl animate-pulse" style={{animationDuration: '5s', animationDelay: '1s'}}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl lg:text-6xl font-bold mb-8 bg-gradient-to-r from-gray-300 via-white to-gray-300 bg-clip-text text-transparent leading-tight">
            Kerngebieden voor groei door inzicht
          </h2>
          <p className="text-[#9CA3AF] max-w-3xl mx-auto text-xl">
            Van inzicht naar strategie en creatie – wij helpen je merk groeien met een aanpak die merk, klant en resultaat verbindt.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map(({ title, subtitle, description, icon, color, bgColor }, index) => (
            <motion.article 
              key={title}
              variants={cardVariants}
              className="group relative"
            >
              <div className="relative bg-[#111418]/90 backdrop-blur-sm rounded-3xl p-6 border border-white/10 hover:border-white/30 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-[#00BFFF]/20 overflow-hidden h-full flex flex-col">

                {/* Corner circles */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-3 left-3 w-2 h-2 border-2 border-white/30 rounded-full"></div>
                  <div className="absolute top-3 right-3 w-2 h-2 border-2 border-white/30 rounded-full"></div>
                  <div className="absolute bottom-3 left-3 w-2 h-2 border-2 border-white/30 rounded-full"></div>
                  <div className="absolute bottom-3 right-3 w-2 h-2 border-2 border-white/30 rounded-full"></div>
                </div>

                {/* Top section - fixed height */}
                <div className="flex flex-col items-center text-center mb-6 flex-shrink-0" style={{ minHeight: '120px' }}>
                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-lg font-bold mb-2 text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 group-hover:bg-clip-text transition-all duration-300">
                      {title}
                    </h3>
                    <p className="text-sm font-semibold mb-3 text-[#00BFFF]">
                      {subtitle}
                    </p>
                    <p className="text-[#D9E0E7] leading-relaxed text-xs">
                      {description}
                    </p>
                  </div>
                </div>

                {/* Bottom illustration - fixed height container */}
                <div className="relative flex-1" style={{ minHeight: '160px' }}>
                  <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${bgColor} h-full p-4`}>
                    {/* Subtle bottom fade overlay */}
                    <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-black/20 to-transparent pointer-events-none z-20"></div>
                    
                    {index === 0 ? (
                      // Strategy SVG humanoid fills entire section for first card
                      <div className="absolute inset-0">
                        {/* Animated background elements - more in front */}
                        <div className="absolute inset-0 overflow-hidden">
                          {/* Pulsing glow behind humanoid */}
                          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-gradient-to-r from-yellow-400/15 to-orange-500/15 rounded-full blur-2xl animate-pulse" style={{animationDuration: '3s'}}></div>
                          
                          {/* Rotating spheres - positioned more in front */}
                          <div className="absolute top-1/4 right-1/4 w-4 h-4 bg-yellow-400/20 rounded-full animate-spin" style={{animationDuration: '8s'}}></div>
                          <div className="absolute bottom-1/3 left-1/3 w-3 h-3 bg-orange-400/15 rounded-full animate-spin" style={{animationDuration: '6s', animationDirection: 'reverse'}}></div>
                          <div className="absolute top-1/3 left-1/4 w-2 h-2 bg-yellow-300/15 rounded-full animate-spin" style={{animationDuration: '10s'}}></div>
                          
                          {/* Floating geometric shapes */}
                          <div className="absolute top-1/2 right-1/4 w-6 h-6 border border-yellow-400/15 rotate-45 animate-spin" style={{animationDuration: '12s'}}></div>
                          <div className="absolute bottom-1/3 right-1/4 w-5 h-5 bg-orange-400/10 rotate-45 animate-spin" style={{animationDuration: '7s', animationDirection: 'reverse'}}></div>
                          
                          {/* Triangle shape */}
                          <div className="absolute top-1/3 left-1/4 w-0 h-0 border-l-2 border-r-2 border-b-4 border-l-transparent border-r-transparent border-b-yellow-400/20 animate-spin" style={{animationDuration: '9s'}}></div>
                          
                          {/* Diamond shape */}
                          <div className="absolute bottom-1/3 right-1/3 w-4 h-4 bg-orange-300/15 rotate-45 animate-spin" style={{animationDuration: '11s', animationDirection: 'reverse'}}></div>
                        </div>
                        
                        {/* Strategy Human */}
                        <div className="absolute inset-0 flex items-end justify-center">
                          <img 
                            src="/human1.svg" 
                            alt="Strategy Humanoid" 
                            className="w-full h-full object-contain object-bottom"
                            style={{ transform: 'scale(1.36)', transformOrigin: 'center bottom', marginBottom: '-15%' }}
                          />
                        </div>
                      </div>
                    ) : index === 1 ? (
                      // Customer Journey SVG for second card
                      <div className="absolute inset-0">
                        {/* Animated background elements - same as strategy */}
                        <div className="absolute inset-0 overflow-hidden">
                          {/* Pulsing glow behind humanoid */}
                          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-gradient-to-r from-yellow-400/15 to-orange-500/15 rounded-full blur-2xl animate-pulse" style={{animationDuration: '3s'}}></div>
                          
                          {/* Rotating spheres - positioned more in front */}
                          <div className="absolute top-1/4 right-1/4 w-4 h-4 bg-yellow-400/20 rounded-full animate-spin" style={{animationDuration: '8s'}}></div>
                          <div className="absolute bottom-1/3 left-1/3 w-3 h-3 bg-orange-400/15 rounded-full animate-spin" style={{animationDuration: '6s', animationDirection: 'reverse'}}></div>
                          <div className="absolute top-1/3 left-1/4 w-2 h-2 bg-yellow-300/15 rounded-full animate-spin" style={{animationDuration: '10s'}}></div>
                          
                          {/* Floating geometric shapes */}
                          <div className="absolute top-1/2 right-1/4 w-6 h-6 border border-yellow-400/15 rotate-45 animate-spin" style={{animationDuration: '12s'}}></div>
                          <div className="absolute bottom-1/3 right-1/4 w-5 h-5 bg-orange-400/10 rotate-45 animate-spin" style={{animationDuration: '7s', animationDirection: 'reverse'}}></div>
                          
                          {/* Triangle shape */}
                          <div className="absolute top-1/3 left-1/4 w-0 h-0 border-l-2 border-r-2 border-b-4 border-l-transparent border-r-transparent border-b-yellow-400/20 animate-spin" style={{animationDuration: '9s'}}></div>
                          
                          {/* Diamond shape */}
                          <div className="absolute bottom-1/3 right-1/3 w-4 h-4 bg-orange-300/15 rotate-45 animate-spin" style={{animationDuration: '11s', animationDirection: 'reverse'}}></div>
                        </div>
                        
                        {/* Customer Journey SVG - properly centered */}
                        <div className="absolute inset-0 flex items-end justify-center">
                          <img 
                            src="/human2.svg" 
                            alt="Customer Journey Human" 
                            className="w-full h-full object-contain object-bottom"
                            style={{ transform: 'scale(1.235)', transformOrigin: 'center bottom', marginBottom: '-15%' }}
                          />
                        </div>
                      </div>
                    ) : index === 2 ? (
                      // Data & Funnels with funnel.svg for third card
                      <div className="absolute inset-0">
                        {/* Animated background elements - same as strategy */}
                        <div className="absolute inset-0 overflow-hidden">
                          {/* Pulsing glow behind humanoid */}
                          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-gradient-to-r from-yellow-400/15 to-orange-500/15 rounded-full blur-2xl animate-pulse" style={{animationDuration: '3s'}}></div>
                          
                          {/* Rotating spheres - positioned more in front */}
                          <div className="absolute top-1/4 right-1/4 w-4 h-4 bg-yellow-400/20 rounded-full animate-spin" style={{animationDuration: '8s'}}></div>
                          <div className="absolute bottom-1/3 left-1/3 w-3 h-3 bg-orange-400/15 rounded-full animate-spin" style={{animationDuration: '6s', animationDirection: 'reverse'}}></div>
                          <div className="absolute top-1/3 left-1/4 w-2 h-2 bg-yellow-300/15 rounded-full animate-spin" style={{animationDuration: '10s'}}></div>
                          
                          {/* Floating geometric shapes */}
                          <div className="absolute top-1/2 right-1/4 w-6 h-6 border border-yellow-400/15 rotate-45 animate-spin" style={{animationDuration: '12s'}}></div>
                          <div className="absolute bottom-1/3 right-1/4 w-5 h-5 bg-orange-400/10 rotate-45 animate-spin" style={{animationDuration: '7s', animationDirection: 'reverse'}}></div>
                          
                          {/* Triangle shape */}
                          <div className="absolute top-1/3 left-1/4 w-0 h-0 border-l-2 border-r-2 border-b-4 border-l-transparent border-r-transparent border-b-yellow-400/20 animate-spin" style={{animationDuration: '9s'}}></div>
                          
                          {/* Diamond shape */}
                          <div className="absolute bottom-1/3 right-1/3 w-4 h-4 bg-orange-300/15 rotate-45 animate-spin" style={{animationDuration: '11s', animationDirection: 'reverse'}}></div>
                        </div>
                        
                        {/* Funnel SVG - properly centered and aligned to bottom */}
                        <div className="absolute inset-0 flex items-end justify-center">
                          <img 
                            src="/human3.svg" 
                            alt="Data Funnel Human" 
                            className="w-full h-full object-contain object-bottom"
                            style={{ transform: 'scale(1.1)', transformOrigin: 'center bottom' }}
                          />
                        </div>
                      </div>
                    ) : (
                      // Creative Campaigns animations for fourth card
                      <div className="absolute inset-0">
                        {/* Animated background elements - same as strategy */}
                        <div className="absolute inset-0 overflow-hidden">
                          {/* Pulsing glow behind humanoid */}
                          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-gradient-to-r from-yellow-400/15 to-orange-500/15 rounded-full blur-2xl animate-pulse" style={{animationDuration: '3s'}}></div>
                          
                          {/* Rotating spheres - positioned more in front */}
                          <div className="absolute top-1/4 right-1/4 w-4 h-4 bg-yellow-400/20 rounded-full animate-spin" style={{animationDuration: '8s'}}></div>
                          <div className="absolute bottom-1/3 left-1/3 w-3 h-3 bg-orange-400/15 rounded-full animate-spin" style={{animationDuration: '6s', animationDirection: 'reverse'}}></div>
                          <div className="absolute top-1/3 left-1/4 w-2 h-2 bg-yellow-300/15 rounded-full animate-spin" style={{animationDuration: '10s'}}></div>
                          
                          {/* Floating geometric shapes */}
                          <div className="absolute top-1/2 right-1/4 w-6 h-6 border border-yellow-400/15 rotate-45 animate-spin" style={{animationDuration: '12s'}}></div>
                          <div className="absolute bottom-1/3 right-1/4 w-5 h-5 bg-orange-400/10 rotate-45 animate-spin" style={{animationDuration: '7s', animationDirection: 'reverse'}}></div>
                          
                          {/* Triangle shape */}
                          <div className="absolute top-1/3 left-1/4 w-0 h-0 border-l-2 border-r-2 border-b-4 border-l-transparent border-r-transparent border-b-yellow-400/20 animate-spin" style={{animationDuration: '9s'}}></div>
                          
                          {/* Diamond shape */}
                          <div className="absolute bottom-1/3 right-1/3 w-4 h-4 bg-orange-300/15 rotate-45 animate-spin" style={{animationDuration: '11s', animationDirection: 'reverse'}}></div>
                        </div>
                        
                        {/* Creative Campaigns Human */}
                        <div className="absolute inset-0 flex items-end justify-center">
                          <img 
                            src="/human4.svg" 
                            alt="Creative Campaigns Human" 
                            className="w-full h-full object-contain object-bottom"
                            style={{ transform: 'scale(1.15)', transformOrigin: 'center bottom' }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                
                {/* Hover glow */}
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none`}></div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
