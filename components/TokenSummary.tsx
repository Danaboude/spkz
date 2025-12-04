export function TokenSummary() {
  const tokenInfo = [
    { label: "Token Name", value: "The Speakeasy Token" },
    { label: "Ticker", value: "SPKZ" },
    { label: "Total Supply", value: "1,000,000,000" },
    { label: "Platform", value: "Pump.fun (Solana)" },
    { label: "Bonding Curve", value: "Linear (price rises with each buy)" },
    { label: "Launch Price", value: "Fractions of a cent (standard Pump.fun base)" },
    { label: "Creator Fee", value: "0.30%" },
    { label: "Protocol Fee", value: "0.95%" },
    { label: "Total Transaction Fee", value: "1.25%" },
    { label: "Perk Threshold", value: "1M SPKZ = \"Speakeasy Key\"" }
  ];

  return (
    <section className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-[#9C8BE7] to-transparent mb-20"></div>

        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="mb-6 text-[#FFFFFF] text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">Token Summary</h2>
        </div>

        <div className="bg-gradient-to-br from-[#6953DA]/20 via-[#000000] to-[#1E97E6]/20 border border-[#6953DA]/40 rounded-2xl overflow-hidden backdrop-blur-sm animate-fade-in-up animation-delay-200">
          <div className="divide-y divide-[#6953DA]/20">
            {tokenInfo.map((info, index) => (
              <div
                key={index}
                className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6 sm:p-8 hover:bg-[#6953DA]/10 transition-colors group animate-fade-in-up"
                style={{ animationDelay: `${0.2 + index * 0.05}s` }}
              >
                <div className="text-[#3FD9FF] group-hover:text-[#D3FE3D] transition-colors break-words text-sm sm:text-base md:text-lg">
                  {info.label}
                </div>
                <div className="text-[#FFFFFF] md:text-right break-words text-sm sm:text-base md:text-lg">
                  {info.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute right-0 top-1/2 w-64 h-64 bg-[#1E97E6] rounded-full blur-[150px] opacity-10 pointer-events-none"></div>
      </div>
    </section>
  );
}