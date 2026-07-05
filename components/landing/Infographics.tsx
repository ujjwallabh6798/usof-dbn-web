// @ts-nocheck
"use client"

/*
 * featured_media_gallery.tsx
 * ─────────────────────────────────────────────────────────────────────────
 * DBIM v3 + GIGW 3.0 compliant Media, Video & Infographics section.
 *
 * Features:
 *   - Balanced 2-Column Grid Layout (Large Featured Banner left, Stacked Cards right)
 *   - High-fidelity UI matching government portals (MeitY, MyGov layout style)
 *   - Fully responsive, compact viewports, interactive hover states
 *   - Auto-sliding carousel with 4 images (info_1.jpeg to info_4.jpeg)
 * ─────────────────────────────────────────────────────────────────────────
 */

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Clock,
  ArrowRight,
} from "lucide-react"

const T = {
  primary: "#18478F",
  key: "#0A2240",
  saffron: "#F06200",
  focus: "#FFC107", // DBIM Mustard Yellow Focus
  text: "#150202",
  grey3: "#606060",
  grey1: "#C6C6C6",
  white: "#FFFFFF",
  border: "#E4E7EC",
  bgLight: "#F8FAFC",
  radiusCard: 6,    // DBIM Standard max 6px for cards
  radiusBtn: 4,     // DBIM Standard exactly 4px for buttons/controls
}

// Carousel data with 4 images
const carouselData = [
  {
    id: 0,
    image: "/info_1.jpeg",
    link: "#",
    badge: "Featured",
    title: "Digital India Outreach Infographic"
  },
  {
    id: 1,
    image: "/info_2.jpeg",
    link: "#",
    badge: "Policy",
    title: "Rural Telecom Guidelines Infographic"
  },
  {
    id: 2,
    image: "/info_3.jpeg",
    link: "#",
    badge: "Framework",
    title: "Infrastructure Development Infographic"
  },
  {
    id: 3,
    image: "/info_4.png",
    link: "#",
    badge: "Awareness",
    title: "BharatNet Digital Network Infographic"
  }
]

// YouTube SVG Icon Component
const YoutubeIcon = ({ className = "w-6 h-6" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
)

export default function FeaturedMediaGallery() {
  const [activeSlide, setActiveSlide] = React.useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = React.useState(true)
  const timerRef = React.useRef<NodeJS.Timeout | null>(null)

  // Auto-slide functionality
  React.useEffect(() => {
    if (isAutoPlaying) {
      timerRef.current = setInterval(() => {
        setActiveSlide((prev) => (prev + 1) % carouselData.length)
      }, 4000)
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [isAutoPlaying])

  const goToSlide = (index: number) => {
    setActiveSlide(index)
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = setInterval(() => {
        setActiveSlide((prev) => (prev + 1) % carouselData.length)
      }, 4000)
    }
  }

  const goToPrevious = () => {
    goToSlide((activeSlide - 1 + carouselData.length) % carouselData.length)
  }

  const goToNext = () => {
    goToSlide((activeSlide + 1) % carouselData.length)
  }

  const handleMouseEnter = () => setIsAutoPlaying(false)
  const handleMouseLeave = () => setIsAutoPlaying(true)

  const currentSlide = carouselData[activeSlide]

  return (
    <section
      className="w-full py-6 px-4 md:px-8 relative overflow-hidden"
      style={{ backgroundColor: T.bgLight }}
      aria-label="Featured Media Desk Gallery"
    >
      <div className="max-w-5xl mx-auto px-0 lg:px-10 relative z-10">

        {/* ── Main Media Grid Layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch mt-6">

          {/* ════ LEFT COLUMN: LARGE FEATURED CAROUSEL (6/12 Columns) ════ */}
          <div
            className="lg:col-span-6 flex flex-col relative overflow-hidden text-white shadow-md group min-h-[360px]"
            style={{ borderRadius: T.radiusCard }}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 bg-slate-900">
              <Image
                src={currentSlide.image}
                alt={`${currentSlide.badge} infomodule update panel`}
                fill
                className="object-contain transition-transform duration-700 ease-in-out group-hover:scale-102"
                priority
                quality={90}
              />
            </div>

            {/* Abstract Tech Backdrop Graphic */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(24,71,143,0.3)_0%,transparent_90%)] pointer-events-none" />

            {/* Main Content Area Placeholder */}
            <div className="flex-1 px-6 md:px-10 py-2 flex flex-col justify-center max-w-xl relative z-10 pointer-events-none">
              <p className="text-blue-300 font-semibold text-xs md:text-sm tracking-wide uppercase mb-1">
              </p>
              <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-amber-300 leading-tight">
              </h3>
            </div>

            {/* Bottom Controls: Navigation & Pagination */}
            <div className="p-5 flex items-center justify-between relative z-10 border-t border-white/5 bg-black/40 backdrop-blur-xs">
              {/* Carousel Arrows */}
              <div className="flex items-center gap-2">
                <button
                  onClick={goToPrevious}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors border border-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC107]"
                  aria-label="Previous media slide"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={goToNext}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors border border-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC107]"
                  aria-label="Next media slide"
                >
                  <ChevronRight size={16} />
                </button>
              </div>

              {/* Pagination Dots */}
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Media layout pages">
                {carouselData.map((_, idx) => (
                  <button
                    key={idx}
                    role="tab"
                    aria-selected={activeSlide === idx}
                    onClick={() => goToSlide(idx)}
                    className={`h-2 transition-all duration-300 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC107] ${
                      activeSlide === idx ? "w-6 bg-white" : "w-2 bg-white/30 hover:bg-white/50"
                    }`}
                    aria-label={`Go to image panel ${idx + 1}`}
                  />
                ))}
              </div>

              {/* Slide Counter */}
              <div className="text-[10px] text-white/70 font-mono select-none">
                {activeSlide + 1} / {carouselData.length}
              </div>
            </div>
          </div>

          {/* ════ RIGHT COLUMN: STACKED VIDEOS (6/12 Columns) ════ */}
          <div className="lg:col-span-6 flex flex-col gap-4">

            {/* ── VIDEO 1 ── */}
            <div 
              className="flex-1 relative overflow-hidden bg-slate-900 shadow-sm group min-h-[160px] flex flex-col justify-end border border-gray-200/40"
              style={{ borderRadius: T.radiusCard }}
            >
              <Image
                src="/thumbnail.png"
                alt="PM JANMAN - Digital Bharat Nidhi ensuring mobile coverage for PVTGs"
                fill
                className="object-cover group-hover:scale-103 transition-transform duration-500"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "https://img.youtube.com/vi/n8ySbpqjBeQ/mqdefault.jpg";
                }}
              />
              <div className="absolute inset-0 bg-black/20 z-0 pointer-events-none" />

              <a
                href="https://www.youtube.com/watch?v=n8ySbpqjBeQ"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 flex items-center justify-center z-10 rounded-sm focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFC107]"
                aria-label="Play PM JANMAN Mobile Coverage documentation stream"
              >
                <div 
                  className="w-14 h-14 bg-red-600/90 backdrop-blur-md flex items-center justify-center border-2 border-white/60 group-hover:bg-red-600 group-hover:scale-105 transition-all duration-300 group-hover:shadow-lg shadow-black/50"
                  style={{ borderRadius: "50%" }}
                >
                  <YoutubeIcon className="w-8 h-8 text-white" />
                </div>
              </a>
            </div>

            {/* ── VIDEO 2 ── */}
            <div 
              className="flex-1 relative overflow-hidden bg-slate-900 shadow-sm group min-h-[160px] flex flex-col justify-end border border-gray-200/40"
              style={{ borderRadius: T.radiusCard }}
            >
              <Image
                src="/thumbnail_two.png"
                alt="Digital India - Empowering Citizens through Technology"
                fill
                className="object-cover group-hover:scale-103 transition-transform duration-500"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "https://img.youtube.com/vi/JE1W9XNk8_w/mqdefault.jpg";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-0 pointer-events-none" />

              <a
                href="https://www.youtube.com/watch?v=JE1W9XNk8_w"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 flex items-center justify-center z-10 rounded-sm focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFC107]"
                aria-label="Play Digital India technological matrix overview"
              >
                <div 
                  className="w-14 h-14 bg-red-600/90 backdrop-blur-md flex items-center justify-center border-2 border-white/60 group-hover:bg-red-600 group-hover:scale-105 transition-all duration-300 group-hover:shadow-lg shadow-black/50"
                  style={{ borderRadius: "50%" }}
                >
                  <YoutubeIcon className="w-8 h-8 text-white" />
                </div>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}