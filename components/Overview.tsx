export function Overview() {
  return (
    <section className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-[#6953DA] to-transparent mb-20"></div>

        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="mb-8 text-[#FFFFFF] text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">What Is SPKZ</h2>
        </div>

        <div className="bg-gradient-to-br from-[#6953DA]/20 to-[#1E97E6]/20 border border-[#6953DA]/30 rounded-2xl p-8 sm:p-12 lg:p-16 backdrop-blur-sm animate-fade-in-up animation-delay-200">
          <p className="text-[#D2D2D5] text-center max-w-4xl mx-auto leading-relaxed text-base sm:text-lg md:text-xl font-federo">
            <span className="text-[#D3FE3D]">SPKZ (The Speakeasy Token)</span>
            unlocks the first gated layer of the Mostroverse a new on-chain music infrastructure. Holding SPKZ means unlocking community status, early early access, and perks.
          </p>
        </div>

        {/* Decorative glow */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#6953DA] rounded-full blur-[150px] opacity-10 pointer-events-none"></div>
      </div>
    </section>
  );
}