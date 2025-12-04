import Image from "next/image";
import { Federo } from "next/font/google";
import spkzMascot from "../public/spkz-mascot.png";

const federo = Federo({
  variable: "--font-federo",
  subsets: ["latin"],
  weight: "400",
});

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8 rounded-3xl">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#6953DA] via-[#000000] to-[#1E97E6] opacity-50"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(211,254,61,0.1),transparent_50%)]"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-20 text-center">
        <div className="mb-8 flex justify-center animate-fade-in-up">
          <Image
            src={spkzMascot}
            alt="SPKZ Token"
            width={446}
            height={335}
            className="w-full h-auto max-w-md mx-auto"
            priority
          />
        </div>

        <h1 className={`${federo.variable} mb-8 bg-gradient-to-r from-[#FFFFFF] via-[#3FD9FF] to-[#9C8BE7] bg-clip-text text-transparent px-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight animate-fade-in-up animation-delay-200 font-federo`}>
          SPKZ Token – Welcome to the Underground
        </h1>

        <p className="text-[#D2D2D5] mb-6 max-w-2xl mx-auto px-4 text-lg sm:text-xl animate-fade-in-up animation-delay-400">
          1M SPKZ gets you a key.
        </p>

        <p className="text-[#FFFFFF] mb-12 max-w-3xl mx-auto opacity-90 px-4 text-base sm:text-lg animate-fade-in-up animation-delay-600">
          SPKZ is a limited-supply social token unlocking
          exclusive access, perks, and early experiences across
          the Mostro.xyz ecosystem.
        </p>

        <a
          href="https://docs.google.com/document/d/1FaawtI4u7LHMNTkRupKkzwLOATpWfV_6Z_IQEi2Oe40/edit?tab=t.0"
          className="inline-flex items-center gap-3 px-8 sm:px-10 py-4 sm:py-5 bg-gradient-to-r from-[#D3FE3D] to-[#3FD9FF] text-[#000000] rounded-lg hover:shadow-[0_0_30px_rgba(211,254,61,0.5)] transition-all duration-300 group font-semibold text-lg animate-fade-in-up animation-delay-800 hover:scale-105"
        >
          <span className="whitespace-nowrap">
            Buy SPKZ Token
          </span>
          <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </a>

        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-[#D3FE3D] rounded-full blur-[100px] opacity-20 animate-pulse"></div>
        <div
          className="absolute bottom-20 right-10 w-40 h-40 bg-[#3FD9FF] rounded-full blur-[120px] opacity-20 animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>
    </section>
  );
}