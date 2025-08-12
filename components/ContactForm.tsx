"use client";
import { useState } from "react";
import Image from "next/image";

type FormState = {
  name: string;
  email: string;
  message: string;
  consent: boolean;
  company?: string; // honeypot
};

export default function ContactForm() {
  const [state, setState] = useState<FormState>({
    name: "",
    email: "",
    message: "",
    consent: false,
    company: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (state.company) return; // honeypot
    if (state.name.trim().length < 2) return setError("Vul een geldige naam in.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email)) return setError("Vul een geldig e-mailadres in.");
    if (state.message.trim().length < 20) return setError("Bericht is te kort (minimaal 20 tekens).");
    if (!state.consent) return setError("Geef toestemming voor het opslaan van je gegevens.");
    try {
      setStatus("submitting");
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(state),
      });
      if (!res.ok) throw new Error("Versturen mislukt");
      setStatus("success");
      setState({ name: "", email: "", message: "", consent: false, company: "" });
    } catch {
      setStatus("error");
      setError("Er ging iets mis. Probeer het later opnieuw.");
    }
  }

  return (
    <section className="section bg-[#0B0E14] text-white py-20 lg:py-28">
      <div className="container-px">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <div className="mb-8">
              <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-300 via-white to-gray-300 bg-clip-text text-transparent leading-tight">
                Klaar om het hart van jouw klanten sneller te laten kloppen?
              </h2>
              <p className="text-xl text-[#D9E0E7] leading-relaxed max-w-2xl">
                Neem vandaag nog contact met ons op. We denken graag met je mee — van strategie tot uitvoering.
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-[#00BFFF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a className="text-[#D9E0E7] hover:text-white transition-colors duration-300 font-medium" href="mailto:info@pulselabs.nl">
                  info@pulselabs.nl
                </a>
              </div>
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-[#FF2E88]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a className="text-[#D9E0E7] hover:text-white transition-colors duration-300 font-medium" href="tel:+31101234567">
                  010 – 123 4567
                </a>
              </div>
            </div>
          </div>
          <div className="bg-[#111418]/70 backdrop-blur-xl border border-white/20 rounded-2xl p-8 shadow-2xl hover:border-white/30 transition-all duration-300">
            <form onSubmit={onSubmit} className="space-y-6">
              <div>
                <label className="block text-base font-semibold text-white mb-3">Naam*</label>
                <input
                  className="w-full px-5 py-4 bg-white/15 border-2 border-white/25 rounded-xl focus:ring-4 focus:ring-[#00BFFF]/20 focus:border-[#00BFFF] outline-none transition-all duration-300 text-white placeholder-white/60 text-base font-medium"
                  value={state.name}
                  onChange={(e) => setState({ ...state, name: e.target.value })}
                  required
                  minLength={2}
                  placeholder="Jouw naam"
                />
              </div>
              <div>
                <label className="block text-base font-semibold text-white mb-3">E-mail*</label>
                <input
                  type="email"
                  className="w-full px-5 py-4 bg-white/15 border-2 border-white/25 rounded-xl focus:ring-4 focus:ring-[#00BFFF]/20 focus:border-[#00BFFF] outline-none transition-all duration-300 text-white placeholder-white/60 text-base font-medium"
                  value={state.email}
                  onChange={(e) => setState({ ...state, email: e.target.value })}
                  required
                  placeholder="jouw@email.nl"
                />
              </div>
              <div>
                <label className="block text-base font-semibold text-white mb-3">Bericht*</label>
                <textarea
                  className="w-full px-5 py-4 bg-white/15 border-2 border-white/25 rounded-xl focus:ring-4 focus:ring-[#00BFFF]/20 focus:border-[#00BFFF] outline-none transition-all duration-300 min-h-36 resize-none text-white placeholder-white/60 text-base font-medium"
                  value={state.message}
                  onChange={(e) => setState({ ...state, message: e.target.value })}
                  required
                  minLength={20}
                  placeholder="Vertel ons over jouw project..."
                />
              </div>
              {/* Honeypot */}
              <input
                type="text"
                name="company"
                value={state.company}
                onChange={(e) => setState({ ...state, company: e.target.value })}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />
              <div className="flex items-start gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                <input
                  type="checkbox"
                  checked={state.consent}
                  onChange={(e) => setState({ ...state, consent: e.target.checked })}
                  required
                  className="mt-1 w-5 h-5 text-[#00BFFF] border-white/40 rounded focus:ring-[#00BFFF] bg-white/10 focus:ring-2"
                />
                <label className="text-sm text-[#D9E0E7] leading-relaxed">
                  Ik geef toestemming om mijn gegevens te bewaren voor het afhandelen van mijn aanvraag. Lees onze <a className="text-[#00BFFF] hover:text-[#FF2E88] transition-colors duration-300 underline" href="#">privacyverklaring</a>.
                </label>
              </div>
              <button 
                disabled={status === "submitting"} 
                className="w-full bg-gradient-to-r from-[#00BFFF] to-[#FF2E88] text-white font-semibold py-3 px-6 rounded-full hover:shadow-lg hover:shadow-[#00BFFF]/25 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-lg"
                style={{
                  background: "linear-gradient(135deg, #00BFFF 0%, #FF2E88 100%)",
                }}
              >
                {status === "submitting" ? "Versturen…" : "Verstuur"}
              </button>
              {error && (
                <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl">
                  <p className="text-red-400 text-sm font-medium">{error}</p>
                </div>
              )}
              {status === "success" && (
                <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-xl">
                  <p className="text-green-400 text-sm font-medium">Bedankt — we nemen snel contact op.</p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}


