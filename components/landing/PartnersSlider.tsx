// @ts-nocheck
"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react"

/* ─── DBIM v3 Standard Theme Tokens Sync ─── */
const T = {
    primary: "var(--dbim-blue-500, #18478F)",
    key: "var(--dbim-blue-900, #0A2240)",
    saffron: "var(--dbim-saffron, #F06200)",
    focus: "var(--dbim-mustard, #FFC107)",
    white: "#FFFFFF",
    border: "#E4E7EC",
    radiusCard: 6,    // DBIM Standard for Cards
    radiusBtn: 4,     // DBIM Standard for Interactive elements
}

export default function PartnersSlider() {
    const partners = [
        { id: 1, img: "/part_1.png", alt: "Digital India Initiative Portal" },
        { id: 2, img: "/part_2.png", alt: "India Post Ministry Service" },
        { id: 3, img: "/part_3.png", alt: "Bharat Broadband Network Limited" },
        { id: 4, img: "/part_4.png", alt: "National Informatics Centre" },
        { id: 5, img: "/part_5.png", alt: "Bharat Sanchar Nigam Limited" },
        { id: 6, img: "/part_6.png", alt: "Department of Telecommunications India" },
        { id: 7, img: "/part_7.png", alt: "National Government Services Portal" },
        { id: 8, img: "/part_8.png", alt: "G20 Official India Summit" },
    ]

    // Infinite track setup
    const extendedPartners = [...partners, ...partners]
    const [currentIndex, setCurrentIndex] = React.useState(0)
    const [isHovered, setIsHovered] = React.useState(false)

    const totalVisible = 5 

    // Auto-scroll loop conforming to WCAG 2.1 AA (Pauses on hover/focus)
    React.useEffect(() => {
        if (isHovered) return
        const interval = setInterval(() => {
            handleNext()
        }, 3000)
        return () => clearInterval(interval)
    }, [currentIndex, isHovered])

    const handleNext = () => {
        setCurrentIndex((prev) => (prev + 1) % partners.length)
    }

    const handlePrev = () => {
        setCurrentIndex((prev) => (prev - 1 + partners.length) % partners.length)
    }

    return (
        <section 
            className="w-full bg-[#f4f7fc] py-14 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
            aria-label="Our Partners and Institutional Initiatives Carousel"
        >
            {/* Background Geometric Grid Overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(#18478F_0.5px,transparent_0.5px)] [background-size:16px_16px] opacity-5 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-0 lg:px-10 relative z-10">
                
                {/* ── Heading Section Frame (Matched with KeyOfferings Core Sync) ── */}
                <div className="flex items-end justify-between border-b border-gray-200/60 pb-4 mb-8 relative min-h-[90px]">
                    <div className="relative z-10">
                        {/* Identity Badge */}
                        <div className="flex items-center gap-2 select-none" aria-hidden="true">
                            <span className="w-4 h-1 rounded-sm" style={{ backgroundColor: T.saffron }} />
                            <span className="font-bold text-xs tracking-wider " style={{ color: T.saffron }}>
                                Network &amp; Ecosystems
                            </span>
                        </div>

                        {/* Main Heading Group */}
                        <h2
                            className="text-2xl md:text-3xl font-bold tracking-tight leading-tight mt-1.5"
                            style={{ color: T.primary }}
                        >
                            Our Partners &amp; Initiatives
                        </h2>

                        {/* Structural Accent Line */}
                        <div className="w-12 h-1 mt-2" style={{ backgroundColor: T.saffron }} />
                    </div>  

                  
                </div>

              
                {/* Main Interactive Carousel Track Card */}
                <div 
                    className="bg-white/80 backdrop-blur-md border shadow-xs p-6 md:p-10 relative"
                    style={{ borderColor: T.border, borderRadius: T.radiusCard }}
                >
                    {/* Carousel Viewport Container */}
                    <div 
                        className="relative px-4 md:px-10"
                        onMouseEnter={() => setIsHovered(true)}
                        onMouseLeave={() => setIsHovered(false)}
                        onFocus={() => setIsHovered(true)}
                        onBlur={() => setIsHovered(false)}
                    >
                        {/* Overflow hidden frame mask */}
                        <div className="overflow-hidden w-full py-4">
                            <div 
                                className="flex transition-transform duration-500 ease-out gap-4 sm:gap-6"
                                style={{
                                    transform: `translateX(-${currentIndex * (100 / totalVisible)}%)`
                                }}
                            >
                                {extendedPartners.map((partner, idx) => (
                                    <div 
                                        key={`${partner.id}-${idx}`}
                                        className="min-w-[calc(100%/2-12px)] sm:min-w-[calc(100%/3-16px)] md:min-w-[calc(100%/4-18px)] lg:min-w-[calc(100%/5-20px)] bg-white border border-slate-100 p-4 flex items-center justify-center h-24 shadow-3xs hover:shadow-xs hover:border-blue-200 transition-all duration-300 group cursor-pointer"
                                        style={{ borderRadius: T.radiusCard }}
                                    >
                                        <div className="relative w-full h-full max-h-16 flex items-center justify-center transition-transform duration-300 group-hover:scale-[1.02]">
                                            <Image 
                                                src={partner.img}
                                                alt={`Institutional logo of ${partner.alt}`}
                                                width={130}
                                                height={60}
                                                className="object-contain max-h-14 w-auto brightness-95 contrast-105 mix-blend-multiply"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Left Control Trigger — DBIM 4px Keyboard accessibility compliant */}
                        <button 
                            onClick={handlePrev}
                            className="absolute left-0 top-1/2 -translate-y-1/2 w-9 h-9 text-white flex items-center justify-center shadow-md transition-all cursor-pointer z-10 hover:opacity-90 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                            style={{ backgroundColor: T.primary, borderRadius: "50%", outlineColor: T.focus }}
                            aria-label="Previous partners frame view"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>

                        {/* Right Control Trigger — DBIM 4px Keyboard accessibility compliant */}
                        <button 
                            onClick={handleNext}
                            className="absolute right-0 top-1/2 -translate-y-1/2 w-9 h-9 text-white flex items-center justify-center shadow-md transition-all cursor-pointer z-10 hover:opacity-90 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                            style={{ backgroundColor: T.primary, borderRadius: "50%", outlineColor: T.focus }}
                            aria-label="Next partners frame view"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Navigation Tablist Dots Matrix */}
                    <div className="flex justify-center items-center gap-2 mt-6" role="tablist" aria-label="Partners panel list">
                        {partners.map((_, idx) => (
                            <button
                                key={idx}
                                role="tab"
                                aria-selected={currentIndex === idx}
                                onClick={() => setCurrentIndex(idx)}
                                className={`h-2 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 ${
                                    currentIndex === idx 
                                        ? "w-5" 
                                        : "w-2 bg-blue-100 hover:bg-blue-200"
                                }`}
                                style={{ 
                                    borderRadius: T.radiusBtn, 
                                    outlineColor: T.focus,
                                    backgroundColor: currentIndex === idx ? T.saffron : undefined 
                                }}
                                aria-label={`Go to partners view frame ${idx + 1}`}
                            />
                        ))}
                    </div>

                </div>
            </div>
        </section>
    )
}