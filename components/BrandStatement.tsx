"use client";

export default function BrandStatement() {
  return (
    <section className="relative bg-[#0B0E14] text-white py-20 lg:py-28 overflow-hidden">
      {/* Dynamic heartbeat background */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Heartbeat pulse waves - more prominent */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 border-2 border-[#FF2E88]/30 rounded-full animate-ping" style={{animationDuration: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 border-2 border-[#00BFFF]/25 rounded-full animate-ping" style={{animationDuration: '2.5s', animationDelay: '0.3s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 border-2 border-[#FF2E88]/20 rounded-full animate-ping" style={{animationDuration: '3s', animationDelay: '0.6s'}}></div>
        
        {/* Floating heartbeat particles */}
        <div className="absolute top-1/3 left-1/4 w-4 h-4 bg-[#FF2E88]/60 rounded-full animate-bounce" style={{animationDelay: '0.5s', animationDuration: '2s'}}></div>
        <div className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-[#00BFFF]/50 rounded-full animate-bounce" style={{animationDelay: '1s', animationDuration: '2.5s'}}></div>
        <div className="absolute top-1/4 right-1/3 w-2 h-2 bg-[#FF2E88]/40 rounded-full animate-bounce" style={{animationDelay: '1.5s', animationDuration: '3s'}}></div>
        
        {/* Ambient glow effects */}
        <div className="absolute top-1/6 left-1/6 w-72 h-72 bg-gradient-to-br from-[#00BFFF]/10 to-[#FF2E88]/10 rounded-full blur-3xl animate-pulse" style={{animationDuration: '4s'}}></div>
        <div className="absolute bottom-1/6 right-1/6 w-64 h-64 bg-gradient-to-tl from-[#FF2E88]/12 to-[#00BFFF]/8 rounded-full blur-2xl animate-pulse" style={{animationDuration: '5s', animationDelay: '1s'}}></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-5xl mx-auto">
          <div className="space-y-8">
            {/* Enhanced main title with heartbeat emphasis */}
            <div className="relative">
              <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                <span className="text-white">Klantinzicht</span> is de{" "}
                <span className="text-[#FF2E88] animate-pulse" style={{animationDuration: '1.5s'}}>hartslag</span>
                <br />
                van jouw merk.
              </h1>
            </div>
            
            {/* Divider line */}
            <div className="flex justify-center">
              <div className="w-32 h-1 bg-gradient-to-r from-transparent via-[#FF2E88] to-transparent"></div>
            </div>
            
            {/* Enhanced descriptive paragraph */}
            <div>
              <h2 className="text-2xl lg:text-4xl font-semibold leading-relaxed bg-gradient-to-r from-gray-300 via-white to-gray-300 bg-clip-text text-transparent">
                Bij Pulse Labs vertalen we inzichten uit data en gedrag naar heldere strategieën die merken sterker maken. Zo brengen we richting, focus en ideeën die écht impact maken op klantbeleving én merkloyaliteit.
              </h2>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
