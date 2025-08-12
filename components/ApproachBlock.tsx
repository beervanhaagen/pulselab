export default function ApproachBlock() {
  return (
    <section className="section bg-[#0B0E14] text-white">
      <div className="container-px">
        <div className="text-center mb-20">
          <h2 className="section-title mb-8 text-white">Onze aanpak – vinger aan de pols</h2>
          <p className="text-lg text-[#D9E0E7] max-w-3xl mx-auto leading-relaxed">
            We monitoren klantbehoeften en maken het praktisch: inzicht naar actie. Zo ontwikkelen we een consistente, klantgerichte organisatie die vertrouwen wint bij elke interactie.
          </p>
        </div>

        {/* Double Diamond Design Thinking Process */}
        <div className="max-w-7xl mx-auto">
          <div className="relative">
            {/* Process Flow Container */}
            <div className="relative bg-gradient-to-br from-[#111418]/40 to-[#1a1f2a]/40 backdrop-blur-md rounded-3xl p-12 border border-white/15 shadow-2xl">
              {/* Title inside the container */}
              <div className="text-center mb-16">
                <h3 className="text-4xl font-bold text-white mb-6 bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent">Design Thinking Process</h3>
                <p className="text-[#9CA3AF] text-xl max-w-2xl mx-auto">Een gestructureerde aanpak voor innovatie en probleemoplossing</p>
              </div>

              {/* Problem and Solution Labels */}
              <div className="flex justify-between mb-12">
                <div className="text-center">
                  <div className="w-6 h-6 bg-gradient-to-r from-[#FF2E88] to-[#FF6B6B] rounded-full mx-auto mb-3 shadow-lg"></div>
                  <span className="text-[#FF2E88] font-bold text-base">PROBLEM</span>
                </div>
                <div className="text-center">
                  <div className="w-6 h-6 bg-gradient-to-r from-[#00BFFF] to-[#4FC3F7] rounded-full mx-auto mb-3 shadow-lg"></div>
                  <span className="text-[#00BFFF] font-bold text-base">SOLUTION</span>
                </div>
              </div>

              {/* Double Diamond Container */}
              <div className="flex items-center justify-between gap-12 mb-12">
                {/* First Diamond - Research Phase */}
                <div className="flex-1">
                  <div className="relative">
                    {/* Diamond Shape */}
                    <div className="relative w-full h-48">
                      {/* Left Triangle - Discover */}
                      <div className="absolute left-0 top-0 w-1/2 h-full bg-gradient-to-br from-[#FF2E88] via-[#FF6B6B] to-[#FF8E8E] rounded-l-2xl shadow-xl hover:shadow-2xl transition-all duration-300">
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6">
                          <span className="font-bold text-xl mb-2">DISCOVER</span>
                          <span className="text-sm opacity-95 text-center leading-relaxed">Insight into the problem</span>
                        </div>
                      </div>
                      
                      {/* Right Triangle - Define */}
                      <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-br from-[#3B82F6] via-[#60A5FA] to-[#93C5FD] rounded-r-2xl shadow-xl hover:shadow-2xl transition-all duration-300">
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6">
                          <span className="font-bold text-xl mb-2">DEFINE</span>
                          <span className="text-sm opacity-95 text-center leading-relaxed">Scope down the focus</span>
                        </div>
                      </div>
                      
                      {/* Divider Line */}
                      <div className="absolute left-1/2 top-0 h-full w-1 bg-white/30 transform -translate-x-1/2"></div>
                    </div>
                    
                    {/* Research Label */}
                    <div className="text-center mt-6">
                      <span className="text-[#FF2E88] font-bold text-base bg-[#111418]/80 backdrop-blur-sm px-6 py-2 rounded-full border border-[#FF2E88]/40 shadow-lg">RESEARCH</span>
                    </div>
                  </div>
                </div>

                {/* Pulsing Heart Connection */}
                <div className="flex items-center justify-center">
                  <div className="relative">
                    {/* Heart SVG */}
                    <svg 
                      className="w-16 h-16 text-[#FF2E88] animate-pulse" 
                      viewBox="0 0 24 24" 
                      fill="currentColor"
                      style={{
                        animationDuration: '1.5s',
                        animationTimingFunction: 'ease-in-out',
                        animationIterationCount: 'infinite'
                      }}
                    >
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                    
                    {/* Pulse rings */}
                    <div className="absolute inset-0 w-16 h-16 border-2 border-[#FF2E88]/30 rounded-full animate-ping" style={{animationDuration: '2s', animationDelay: '0.5s'}}></div>
                    <div className="absolute inset-0 w-16 h-16 border-2 border-[#FF2E88]/20 rounded-full animate-ping" style={{animationDuration: '2s', animationDelay: '1s'}}></div>
                    
                    {/* Connection lines */}
                    <div className="absolute -left-8 top-1/2 w-8 h-0.5 bg-gradient-to-r from-transparent to-[#FF2E88]/50 transform -translate-y-1/2"></div>
                    <div className="absolute -right-8 top-1/2 w-8 h-0.5 bg-gradient-to-l from-transparent to-[#FF2E88]/50 transform -translate-y-1/2"></div>
                  </div>
                </div>

                {/* Second Diamond - Design Phase */}
                <div className="flex-1">
                  <div className="relative">
                    {/* Diamond Shape */}
                    <div className="relative w-full h-48">
                      {/* Left Triangle - Develop */}
                      <div className="absolute left-0 top-0 w-1/2 h-full bg-gradient-to-br from-[#4CAF50] via-[#66BB6A] to-[#81C784] rounded-l-2xl shadow-xl hover:shadow-2xl transition-all duration-300">
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6">
                          <span className="font-bold text-xl mb-2">DEVELOP</span>
                          <span className="text-sm opacity-95 text-center leading-relaxed">Potential solutions & prototype</span>
                        </div>
                      </div>
                      
                      {/* Right Triangle - Deliver */}
                      <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-br from-[#FF6B35] via-[#FF8C42] to-[#FFA726] rounded-r-2xl shadow-xl hover:shadow-2xl transition-all duration-300">
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6">
                          <span className="font-bold text-xl mb-2">DELIVER</span>
                          <span className="text-sm opacity-95 text-center leading-relaxed">Solutions that work</span>
                        </div>
                      </div>
                      
                      {/* Divider Line */}
                      <div className="absolute left-1/2 top-0 h-full w-1 bg-white/30 transform -translate-x-1/2"></div>
                    </div>
                    
                    {/* Design Label */}
                    <div className="text-center mt-6">
                      <span className="text-[#4CAF50] font-bold text-base bg-[#111418]/80 backdrop-blur-sm px-6 py-2 rounded-full border border-[#4CAF50]/40 shadow-lg">DESIGN</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Process Description */}
              <div className="grid md:grid-cols-2 gap-10 mt-16">
                <div className="bg-gradient-to-br from-[#111418]/60 to-[#1a1f2a]/60 backdrop-blur-sm border border-white/15 rounded-2xl p-8 hover:border-white/25 hover:bg-gradient-to-br hover:from-[#111418]/80 hover:to-[#1a1f2a]/80 transition-all duration-500 hover:scale-[1.02] shadow-xl">
                  <h4 className="text-xl font-bold mb-6 text-white">Onze filosofie</h4>
                  <p className="text-[#D9E0E7] leading-relaxed text-base">
                    Alles begint bij inzicht. We lezen data en gedrag tot we het kloppend hart van behoeften vinden. Elk ontwerp – van propositie tot campagne of flow – beantwoorden we met één vraag: maakt dit de ervaring beter?
                  </p>
                </div>
                
                <div className="bg-gradient-to-br from-[#111418]/60 to-[#1a1f2a]/60 backdrop-blur-sm border border-white/15 rounded-2xl p-8 hover:border-white/25 hover:bg-gradient-to-br hover:from-[#111418]/80 hover:to-[#1a1f2a]/80 transition-all duration-500 hover:scale-[1.02] shadow-xl">
                  <h4 className="text-xl font-bold mb-6 text-white">Co-creatie</h4>
                  <p className="text-[#D9E0E7] leading-relaxed text-base">
                    We bouwen samen met jouw team. Heldere verwachtingen, slimme keuzes en pragmatische actie zorgen dat iedereen in hetzelfde ritme naar resultaat beweegt.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
