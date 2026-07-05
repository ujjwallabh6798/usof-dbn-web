// @ts-nocheck
"use client"

import * as React from "react"
import Image from "next/image"
import Autoplay from "embla-carousel-autoplay"
import { ArrowRight, BarChart3, Pause, Play } from "lucide-react"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel"
import { useLanguage } from "@/lib/i18n/i18n.context"

export default function HeroSlider() {
  const { t } = useLanguage()
  const [api, setApi] = React.useState<CarouselApi>()
  const [current, setCurrent] = React.useState(0)
  const [isPlaying, setIsPlaying] = React.useState(true)

  // Get slides data from translations
  const SLIDES_DATA = [
    {
      id: 1,
      bgImage: "/bg-1.png",
      titleKey: "hero.title1",
      descriptionKey: "hero.description1",
    },
    {
      id: 2,
      bgImage: "/bg-2.png",
      titleKey: "hero.title2",
      descriptionKey: "hero.description2",
    },
    {
      id: 3,
      bgImage: "/bg-3.png",
      titleKey: "hero.title3",
      descriptionKey: "hero.description3",
    }
  ]

  const autoplayPlugin = React.useMemo(
    () => Autoplay({ delay: 6000, stopOnInteraction: false, stopOnMouseEnter: true }),
    []
  )

  React.useEffect(() => {
    if (!api) return
    setCurrent(api.selectedScrollSnap())
    api.on("select", () => setCurrent(api.selectedScrollSnap()))
  }, [api])

  const togglePlayPause = () => {
    if (!api) return
    const plugin = api.plugins().autoplay as any
    if (!plugin) return

    if (isPlaying) {
      plugin.stop()
    } else {
      plugin.play()
    }
    setIsPlaying(!isPlaying)
  }

  return (
    <div className="w-full flex flex-col">
      {/* ── HERO BANNER SECTION ── */}
      <section
        className="relative w-full overflow-hidden bg-[var(--dbim-blue-900)] border-b border-[var(--dbim-grey-1)]"
        aria-label="Featured National Announcements and Initiatives"
        onFocus={() => {
          const plugin = api?.plugins().autoplay as any
          if (plugin && isPlaying) plugin.stop()
        }}
        onBlur={() => {
          const plugin = api?.plugins().autoplay as any
          if (plugin && isPlaying) plugin.play()
        }}
      >
        <Carousel
          setApi={setApi}
          plugins={[autoplayPlugin]}
          opts={{ loop: true }}
        >
          <CarouselContent>
            {SLIDES_DATA.map((slide, index) => (
              <CarouselItem
                key={slide.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`Slide ${index + 1} of ${SLIDES_DATA.length}`}
              >
                <div className="relative h-[460px] md:h-[440px] w-full">
                  {/* Background Image Layer */}
                  <div className="absolute inset-0 z-0">
                    <Image
                      src={slide.bgImage}
                      alt=""
                      fill
                      priority={index === 0}
                      className="object-cover object-center"
                    />
                    {/* Contrast Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[var(--dbim-blue-900)]/95 via-[var(--dbim-blue-900)]/80 to-transparent" />
                  </div>

                  {/* Content Container */}
                  <div className="relative z-10 h-full max-w-7xl mx-auto px-6 sm:px-8 md:px-16 flex flex-col justify-center text-[var(--dbim-white)]">
                    <div className="max-w-2xl space-y-6">

                      <div className="space-y-3">
                        <h1 className="text-3xl md:text-4xl font-bold tracking-wide leading-tight text-white">
                          {t(slide.titleKey)}
                        </h1>
                        <div className="w-24 h-1 bg-[var(--dbim-saffron)]" />
                      </div>

                      <p className="text-sm md:text-base text-gray-200 max-w-xl leading-relaxed">
                        {t(slide.descriptionKey)}
                      </p>

                      {/* GIGW Action Targets (Symmetrical 4px Radius) */}
                      <div className="flex flex-wrap items-center gap-4 pt-2">
                        <a
                          href="/schemes/ongoing"
                          className="inline-flex items-center gap-2 bg-[var(--dbim-blue-500)] hover:bg-[var(--dbim-blue-700)] text-white font-semibold text-sm px-6 py-3 rounded-[4px] transition duration-150 shadow-sm no-underline focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFC107]"
                        >
                          {t("hero.exploreSchemes")}
                          <ArrowRight size={16} />
                        </a>
                        <a
                          href="/dashboard"
                          className="inline-flex items-center gap-2 bg-transparent hover:bg-white/10 text-white border border-white font-semibold text-sm px-6 py-3 rounded-[4px] transition duration-150 no-underline focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFC107]"
                        >
                          <BarChart3 size={16} />
                          {t("hero.viewDashboard")}
                        </a>
                      </div>

                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* ── ACCESSIBLE NAVIGATION CONTROLS (44x44px Minimum Touch Target) ── */}
          <button
            onClick={() => api?.scrollPrev()}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 flex items-center justify-center rounded-full border border-white/30 bg-black/40 text-white hover:bg-black/70 transition cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFC107]"
            aria-label="Previous Slide"
          >
            ‹
          </button>

          <button
            onClick={() => api?.scrollNext()}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 flex items-center justify-center rounded-full border border-white/30 bg-black/40 text-white hover:bg-black/70 transition cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFC107]"
            aria-label="Next Slide"
          >
            ›
          </button>

          {/* Control Strip */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-4 bg-[var(--dbim-blue-900)]/90 border border-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
            <button
              onClick={togglePlayPause}
              className="w-11 h-11 md:w-8 md:h-8 rounded-full bg-white text-[var(--dbim-blue-900)] flex items-center justify-center hover:bg-gray-100 transition cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFC107]"
              aria-label={isPlaying ? "Pause rotation" : "Play rotation"}
            >
              {isPlaying ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
            </button>

            <div className="h-4 w-px bg-white/20" />

            <div className="flex items-center gap-1">
              {SLIDES_DATA.map((_, index) => (
                <button
                  key={index}
                  onClick={() => api?.scrollTo(index)}
                  className="p-3 md:p-2 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC107] rounded-full"
                  aria-label={`Navigate to slide ${index + 1}`}
                  aria-current={current === index ? "true" : "false"}
                >
                  <span
                    className={`w-2.5 h-2.5 md:w-2 md:h-2 rounded-full block transition-all ${current === index
                        ? "bg-[var(--dbim-blue-300)] ring-2 ring-white scale-110"
                        : "bg-white/50 group-hover:bg-white"
                      }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </Carousel>
      </section>
    </div>
  )
}