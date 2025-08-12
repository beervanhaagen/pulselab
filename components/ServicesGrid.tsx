"use client";
import React from "react";
import { motion } from "framer-motion";

// Clean, modern SVG Icons
function IconJourney() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" className="w-8 h-8">
      <path 
        d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" 
        stroke="currentColor" 
        strokeWidth="2" 
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-[#00BFFF]"
      />
    </svg>
  );
}

function IconStrategy() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" className="w-8 h-8">
      <path 
        d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" 
        stroke="currentColor" 
        strokeWidth="2" 
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-[#FF2E88]"
      />
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" fill="none" className="text-[#00BFFF]"/>
    </svg>
  );
}

function IconCampaign() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" className="w-8 h-8">
      <path 
        d="M9 18V5l12-2v13" 
        stroke="currentColor" 
        strokeWidth="2" 
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-[#00BFFF]"
      />
      <circle cx="6" cy="18" r="3" stroke="currentColor" strokeWidth="2" fill="none" className="text-[#FF2E88]"/>
      <circle cx="18" cy="16" r="3" stroke="currentColor" strokeWidth="2" fill="none" className="text-[#00BFFF]"/>
    </svg>
  );
}

function IconData() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" className="w-8 h-8">
      <path 
        d="M3 3v18h18" 
        stroke="currentColor" 
        strokeWidth="2" 
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-[#00BFFF]"
      />
      <path 
        d="M18 17V9M12 17V5M6 17v-3" 
        stroke="currentColor" 
        strokeWidth="2" 
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-[#FF2E88]"
      />
    </svg>
  );
}

const services = [
  {
    title: "CX & Klantreizen",
    icon: IconJourney,
    body: "Ontwerp klantreizen die raken en converteren. Van eerste klik tot blijvende loyaliteit – altijd op basis van empathie én data.",
  },
  {
    title: "Innovatie & Strategie",
    icon: IconStrategy,
    body: "Zet koers met een scherpe digitale strategie. Ontdek kansen, daag de status quo uit en speel flexibel in op verandering.",
  },
  {
    title: "Creatieve Campagnes",
    icon: IconCampaign,
    body: "Val op met campagnes die verbinden. Van social tot omni-channel – sterke concepten die aanzetten tot interactie.",
  },
  {
    title: "Data & Sales Funnels",
    icon: IconData,
    body: "Maximaliseer conversie met data-gedreven funnels. Meet, test en optimaliseer voor voorspelbare groei.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

export default function ServicesGrid() {
  return (
    <section className="relative bg-[#0B0E14] text-white py-20 lg:py-28">
      {/* Subtle background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-gradient-to-br from-[#00BFFF]/5 to-[#FF2E88]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-gradient-to-tl from-[#FF2E88]/8 to-[#00BFFF]/5 rounded-full blur-2xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 bg-gradient-to-r from-gray-300 via-white to-gray-300 bg-clip-text text-transparent">
            Onze diensten & expertise
          </h2>
          <p className="text-[#9CA3AF] max-w-3xl mx-auto text-lg">
            Vier kerngebieden die naadloos aansluiten om jouw klanten te raken en te activeren in elke fase van hun journey.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map(({ title, icon: Icon, body }) => (
            <motion.article 
              key={title}
              variants={cardVariants}
              className="group relative"
            >
              <div className="relative bg-[#111418]/50 backdrop-blur-sm rounded-xl p-8 border border-white/10 hover:border-[#00BFFF]/30 transition-all duration-300 hover:bg-[#111418]/70">
                <div className="flex items-start gap-6">
                  {/* Icon */}
                  <div className="flex-shrink-0">
                    <div className="relative p-3 bg-gradient-to-br from-[#00BFFF]/10 to-[#FF2E88]/10 rounded-lg border border-white/5 group-hover:border-[#00BFFF]/20 transition-all duration-300">
                      <Icon />
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-[#00BFFF] transition-colors duration-300">
                      {title}
                    </h3>
                    <p className="text-[#D9E0E7] leading-relaxed text-sm">
                      {body}
                    </p>
                  </div>
                </div>
                
                {/* Subtle hover effect */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#00BFFF]/5 to-[#FF2E88]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}


