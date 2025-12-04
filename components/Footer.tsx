export function Footer() {
    return (
        <footer className="relative py-6.5 sm:py-9 border-t border-[#6953DA]/30 bg-gradient-to-b from-transparent to-[#000000]">
            <div className="px-4 sm:px-6 lg:px-8 animate-fade-in-up">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-center">
                    {/* Left Section */}
                    <div className="text-center lg:text-left">
                        <div className="text-[#D3FE3D] mb-3 text-xl sm:text-2xl font-bold">SPKZ</div>
                        <p className="text-[#D2D2D5] text-sm sm:text-base">The Speakeasy Token</p>
                    </div>

                    {/* Center Section */}
                    <div className="text-center">
                        <p className="text-[#D2D2D5] mb-3 text-sm sm:text-base">
                            Part of the   <a
                                href="https://www.Mostro.xyz"
                                target="_blank"
                                rel="noopener noreferrer"
                            ><span className="text-[#3FD9FF]">Mostro.xyz</span></a> ecosystem
                        </p>
                        <p className="text-[#D2D2D5] text-xs sm:text-sm opacity-70">
                            © 2025 SPKZ. Built on Solana via Pump.fun
                        </p>
                    </div>

                    {/* Right Section - Links */}
                    <div className="text-center lg:text-right">
                        <div className="flex flex-wrap justify-center lg:justify-end gap-2 mb-4">
                            <a
                                href="https://pump.fun/"
                                className="flex items-center gap-2 px-3 py-2 bg-[#6953DA]/20 hover:bg-[#6953DA]/30 rounded-lg transition-all duration-300 text-[#D2D2D5] hover:text-[#3FD9FF] text-xs sm:text-sm"
                                title="Pump.fun link"
                            >
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                                </svg>
                                Pump.fun
                            </a>
                            <a
                                href="https://www.Revelcy.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-3 py-2 bg-[#6953DA]/20 hover:bg-[#6953DA]/30 rounded-lg transition-all duration-300 text-[#D2D2D5] hover:text-[#3FD9FF] text-xs sm:text-sm"
                            >
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                                </svg>
                                Revelcy
                            </a>
                            <a
                                href="https://x.com/mostroxyz"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-3 py-2 bg-[#6953DA]/20 hover:bg-[#6953DA]/30 rounded-lg transition-all duration-300 text-[#D2D2D5] hover:text-[#3FD9FF] text-xs sm:text-sm"
                            >
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                                </svg>
                                Twitter/X
                            </a>
                            <a
                                href="#"
                                className="flex items-center gap-2 px-3 py-2 bg-[#6953DA]/20 hover:bg-[#6953DA]/30 rounded-lg transition-all duration-300 text-[#D2D2D5] hover:text-[#3FD9FF] text-xs sm:text-sm"
                                title="Gated Discord (coming soon)"
                            >
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419-.0189 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/>
                                </svg>
                                Discord
                            </a>
                        </div>

                        <p className="text-[#D2D2D5] text-[0.6rem] opacity-70 leading-tight">
                            SPKZ token is a utility token and not a financial instrument.<br className="hidden sm:block" />
                            Nothing on this site constitutes financial advice.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}