import { Federo } from "next/font/google";

const federo = Federo({
  variable: "--font-federo",
  subsets: ["latin"],
  weight: "400",
});

export function FinalCTA() {
  return (
    <section className="relative py-32 sm:py-40 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#6953DA]/30 via-[#1E97E6]/20 to-transparent"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(211,254,61,0.1),transparent_70%)]"></div>

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {/* Section divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-[#D3FE3D] to-transparent mb-20"></div>

        <div className="mb-10 animate-fade-in-up">
          <span className="inline-block w-16 h-16 sm:w-20 sm:h-20 text-[#D3FE3D] mx-auto mb-8 text-4xl sm:text-6xl">🔑</span>
        </div>

        <h2 className={`${federo.variable} mb-8 bg-gradient-to-r from-[#D3FE3D] via-[#3FD9FF] to-[#9C8BE7] bg-clip-text text-transparent text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl animate-fade-in-up animation-delay-200 font-federo`}>
          The Speakeasy isn't a club.<br className="hidden sm:block" />It's a password to the future of music culture.
        </h2>

        <p className="text-[#FFFFFF] mb-6 text-xl sm:text-2xl animate-fade-in-up animation-delay-400">
          Become a SPKZ Millionaire.
        </p>

        <p className="text-[#D2D2D5] mb-12 text-xl sm:text-2xl animate-fade-in-up animation-delay-600">
          Buy a Key. Get Perks.
        </p>

        <a
          href="[PLACEHOLDER FOR PUMP.FUN TOKEN LINK]"
          className="inline-flex items-center gap-3 px-10 py-5 sm:px-12 sm:py-6 bg-gradient-to-r from-[#D3FE3D] to-[#3FD9FF] text-[#000000] rounded-lg hover:shadow-[0_0_40px_rgba(211,254,61,0.6)] transition-all duration-300 group hover:scale-105 font-semibold text-lg animate-fade-in-up animation-delay-800"
        >
          <span className="whitespace-nowrap">Buy SPKZ Token</span>
          <svg className="w-6 h-6 group-hover:translate-x-2 transition-transform flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </a>

        {/* Decorative glows */}
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-[#D3FE3D] rounded-full blur-[150px] opacity-20 animate-pulse"></div>
        <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-[#3FD9FF] rounded-full blur-[150px] opacity-20 animate-pulse" style={{ animationDelay: '1.5s' }}></div>
      </div>

      {/* Bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#6953DA] to-transparent"></div>
    </section>
  );
}