// @ts-nocheck
"use client"

import * as React from "react"
import { Megaphone, ArrowRight, Pause, Play } from "lucide-react"
import { useLanguage } from "@/lib/i18n/i18n.context"

declare global {
  namespace JSX {
    interface IntrinsicElements {
      [elemName: string]: any
    }
  }
}

export default function AnnouncementTicker() {
  const { t } = useLanguage()
  const [isPaused, setIsPaused] = React.useState(false)

  // Get ticker items from translations - we use index to map
  const TICKER_ITEMS = [
    { id: 1, index: 0 },
    { id: 2, index: 1 },
    { id: 3, index: 2 },
  ]

  const togglePause = () => {
    setIsPaused((prev) => !prev)
  }

  return (
    <>
      <style>{`
        @keyframes customMarquee {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .run-marquee-ticker {
          animation: customMarquee 25s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .run-marquee-ticker {
            animation: none !important;
            overflow-x: auto;
            white-space: normal;
          }
        }
      `}</style>

      <div className="relative w-full h-11 bg-white border-b border-gray-200 flex items-center overflow-hidden select-none shadow-sm">
        
        {/* Left Label: Title Case via DBIM Standard */}
        <div className="relative z-20 h-full bg-[#18478F] text-white px-6 flex items-center gap-3 font-bold text-sm tracking-wide shrink-0">
          <Megaphone className="w-4 h-4" />
          <span>{t("announcementTicker.whatsNew")}</span>
        </div>

        {/* Center Scrolling Track */}
        <div 
          className="relative flex-1 overflow-hidden h-full flex items-center cursor-pointer"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => !isPaused && setIsPaused(false)}
        >
          {/* Infinite Loop Element */}
          <div 
            className="flex items-center space-x-12 whitespace-nowrap will-change-transform run-marquee-ticker"
            style={{
              animationPlayState: isPaused ? 'paused' : 'running'
            }}
          >
            {/* Original Items */}
            {TICKER_ITEMS.map((item) => (
              <div key={`orig-${item.id}`} className="flex items-center gap-3 text-sm text-gray-700 font-medium border-r border-gray-200 pr-12 last:border-0">
                <span>{t(`announcementTicker.announcements.${item.index}`)}</span>
                <span className="bg-[#F06200] text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  {t("announcementTicker.newBadge")}
                </span>
              </div>
            ))}

            {/* Duplicate Items for Seamless Loop */}
            {TICKER_ITEMS.map((item) => (
              <div key={`dup-${item.id}`} className="flex items-center gap-3 text-sm text-gray-700 font-medium border-r border-gray-200 pr-12 last:border-0">
                <span>{t(`announcementTicker.announcements.${item.index}`)}</span>
                <span className="bg-[#F06200] text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  {t("announcementTicker.newBadge")}
                </span>
              </div>
            ))}
          </div>
          
          {/* Right Gradient Fade */}
          <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-r from-transparent to-white pointer-events-none z-10" />
        </div>

        {/* Right Action Controls (Touch Target Compliance min 44px) */}
        <div className="relative z-20 h-full bg-white pl-4 pr-6 flex items-center gap-6 shrink-0 border-l border-gray-100">
          <a 
            href="/announcements" 
            className="inline-flex items-center justify-center min-h-[44px] text-[#18478F] text-sm font-semibold gap-1.5 hover:underline outline-none focus-visible:ring-2 focus-visible:ring-[#FFC107] rounded px-1 transition-all"
          >
            <span>{t("announcementTicker.viewAll")}</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          {/* Pause/Play Button with Focus Indicators */}
          <button
            onClick={togglePause}
            className="flex items-center justify-center min-w-[44px] min-h-[44px] md:min-w-0 md:min-h-0 gap-1.5 bg-[#2a2a2a] hover:bg-black text-white text-xs font-medium py-1.5 px-3.5 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[#FFC107] transition duration-200"
            aria-label={isPaused ? "Play Ticker Rotation" : "Pause Ticker Rotation"}
          >
            {isPaused ? (
              <>
                <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                <span>{t("announcementTicker.play")}</span>
              </>
            ) : (
              <>
                <Pause className="w-3 h-3 fill-current" aria-hidden="true" />
                <span>{t("announcementTicker.pause")}</span>
              </>
            )}
          </button>
        </div>

      </div>
    </>
  )
}