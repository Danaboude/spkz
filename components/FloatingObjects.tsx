export function FloatingObjects() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Microphone Icons */}
      <div className="absolute top-[10%] left-[5%] w-24 h-24 sm:w-32 sm:h-32 animate-float-music-note">
        <svg className="w-full h-full backdrop-blur-sm" viewBox="0 0 24 24" fill="url(#micGradient)" stroke="none" strokeWidth="2">
          <rect x="9" y="1" width="6" height="12" rx="3" ry="3" />
          <path d="M19 10v1a7 7 0 0 1-14 0v-1" />
          <line x1="12" y1="19" x2="12" y2="23" stroke="rgba(255,255,255,0.8)" strokeWidth="1" />
          <line x1="8" y1="23" x2="16" y2="23" stroke="rgba(255,255,255,0.8)" strokeWidth="1" />
          <defs>
            <linearGradient id="micGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(211, 254, 61, 0.4)" />
              <stop offset="100%" stopColor="rgba(211, 254, 61, 0.1)" />
            </linearGradient>
          </defs>
        </svg>
      </div>




      {/* Music Notes Icons */}
      <div className="absolute top-[50%] left-[15%] w-32 h-32 sm:w-40 sm:h-40 animate-float-wave">
        <svg className="w-full h-full backdrop-blur-sm" viewBox="0 0 24 24" fill="none" stroke="url(#noteIconGradient)" strokeWidth="2">
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
          <defs>
            <linearGradient id="noteIconGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(211, 254, 61, 0.4)" />
              <stop offset="100%" stopColor="rgba(63, 217, 255, 0.1)" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="absolute top-[80%] right-[30%] w-28 h-28 sm:w-36 sm:h-36 animate-float-wave-2">
        <svg className="w-full h-full backdrop-blur-sm" viewBox="0 0 24 24" fill="none" stroke="url(#noteIconGradient2)" strokeWidth="2">
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
          <defs>
            <linearGradient id="noteIconGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(156, 139, 231, 0.4)" />
              <stop offset="100%" stopColor="rgba(105, 83, 218, 0.1)" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Music Instrument Icons (Guitar) */}
      <div className="absolute bottom-[25%] right-[8%] w-32 h-32 sm:w-40 sm:h-40 animate-float-headphones">
        <svg className="w-full h-full backdrop-blur-sm" viewBox="0 0 24 24" fill="url(#guitarGradient)" stroke="none" strokeWidth="2">
          <path d="M12 14l-7 7 7-7" />
          <path d="M12 14l7 7-7-7" />
          <circle cx="12" cy="6.5" r="2.5" fill="rgba(255,255,255,0.2)" />
          <rect x="6" y="18" width="12" height="2" fill="rgba(255,255,255,0.3)" />
          <line x1="8" y1="18" x2="8" y2="20" stroke="rgba(255,255,255,0.8)" strokeWidth="1" />
          <line x1="10" y1="18" x2="10" y2="20" stroke="rgba(255,255,255,0.8)" strokeWidth="1" />
          <line x1="12" y1="18" x2="12" y2="20" stroke="rgba(255,255,255,0.8)" strokeWidth="1" />
          <line x1="14" y1="18" x2="14" y2="20" stroke="rgba(255,255,255,0.8)" strokeWidth="1" />
          <line x1="16" y1="18" x2="16" y2="20" stroke="rgba(255,255,255,0.8)" strokeWidth="1" />
          <defs>
            <linearGradient id="guitarGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(156, 139, 231, 0.4)" />
              <stop offset="100%" stopColor="rgba(105, 83, 218, 0.1)" />
            </linearGradient>
          </defs>
        </svg>
      </div>





      {/* Additional Microphone Icons */}
      <div className="absolute bottom-[15%] left-[20%] w-16 h-16 sm:w-20 sm:h-20 animate-float-quarter-note">
        <svg className="w-full h-full backdrop-blur-sm" viewBox="0 0 24 24" fill="none" stroke="url(#micGradient3)" strokeWidth="2">
          <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
          <path d="M19 10v1a7 7 0 0 1-14 0v-1" />
          <line x1="12" y1="19" x2="12" y2="23" />
          <line x1="8" y1="23" x2="16" y2="23" />
          <defs>
            <linearGradient id="micGradient3" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(211, 254, 61, 0.4)" />
              <stop offset="100%" stopColor="rgba(211, 254, 61, 0.1)" />
            </linearGradient>
          </defs>
        </svg>
      </div>




    </div>
  );
}
