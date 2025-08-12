export default function Footer() {
  return (
    <footer className="bg-[#0B0E14] border-t border-white/10">
      <div className="container-px py-16">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-gray-300 via-white to-gray-300 bg-clip-text text-transparent mb-2">
                Pulse Labs
              </h3>
              <p className="text-[#D9E0E7] text-lg max-w-md leading-relaxed">
                We monitoren klantbehoeften en maken het praktisch: inzicht naar actie.
              </p>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-[#9CA3AF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a className="text-[#D9E0E7] hover:text-white transition-colors duration-300 font-medium" href="mailto:info@pulselabs.nl">
                  info@pulselabs.nl
                </a>
              </div>
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-[#9CA3AF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a className="text-[#D9E0E7] hover:text-white transition-colors duration-300 font-medium" href="tel:+31101234567">
                  0623596139
                </a>
              </div>
            </div>
          </div>
          <div className="text-[#9CA3AF] text-sm bg-[#111418]/50 backdrop-blur-sm border border-white/10 rounded-xl px-6 py-4">
            © {new Date().getFullYear()} Pulse Labs. Alle rechten voorbehouden.
          </div>
        </div>
      </div>
    </footer>
  );
}


