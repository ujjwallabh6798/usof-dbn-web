// @ts-nocheck
"use client"

import * as React from "react"
import { ArrowRight, TrendingUp, Users, Target, Star } from "lucide-react"

const activitiesData = [
    {
        id: "ttdf",
        title: "TELECOM TECHNOLOGY DEVELOPMENT FUND",
        description: "Supporting innovation and research in telecom technology for a digitally empowered India.",
        icon: () => (
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 100-6 3 3 0 000 6z" />
            </svg>
        ),
        bgStyle: " border border-slate-100 text-[#031d44]",
        accentColor: "bg-[#1a56db]",
        isFeatured: false,
        cardBg: "activities_left.png",
    },
    {
        id: "genesis",
        title: "GENESIS",
        description: "Concept of 'Universal Service Obligation' was introduced by Rowland Hill in 1837 with his postal reforms.",
        icon: () => (
            <svg className="w-6 h-6 text-[#00a854]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
        ),
        bgStyle: "text-white border border-slate-900",
        accentColor: "bg-[#3cd070]",
        isFeatured: true,
        cardBg: "activities_middle.png",
    },
    {
        id: "usfs",
        title: "UNIVERSAL SERVICE FUND STATUS",
        description: "Transparent insights on fund allocation, utilization, and impact across the country.",
        icon: () => (
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
        ),
        bgStyle: " border border-slate-100 text-[#031d44]",
        accentColor: "bg-[#1a56db]",
        isFeatured: false,
        cardBg: "activities_right.png",
    }
];

export default function OurActivities() {
    return (
      <section className="w-full bg-transparent  py-12 px-4 md:px-8 lg:px-12 font-sans relative overflow-hidden flex flex-col justify-between">

            {/* Background Image */}
            <div 
                className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-100 pointer-events-none"
                style={{ backgroundImage: "url('/activities_bg.png')" }}
            />

            {/* Background Decorative Artworks matching image_6ffff8.png */}
            <div className="absolute inset-0 pointer-events-none opacity-20">
                <div className="absolute left-4 top-8 w-44 h-60 border-l border-b border-dashed border-blue-200 rounded-bl-full" />
                <div className="absolute right-6 top-12 w-48 h-48 border-r border-t border-dotted border-blue-200 rounded-tr-full" />
            </div>

            <div className="max-w-6xl mx-auto w-full relative z-10">

                {/* Header Block */}
                <div className="text-center max-w-2xl mx-auto mb-14 flex flex-col items-center">

                    <h2 className="text-2xl md:text-3xl lg:text-[34px] leading-tight font-extrabold text-[#002266] mb-3">
                        OUR ACTIVITIES
                    </h2>

                    <p className="text-gray-500 text-xs md:text-sm leading-relaxed max-w-lg">
                        Explore the key initiatives and funds that power innovation, growth, and connectivity across the nation.
                    </p>
                </div>

                {/* Grid Layout with Middle Raised Card Effect */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center max-w-5xl mx-auto w-full px-2">
                    {activitiesData.map((card) => {
                        return (
                            <div
                                key={card.id}
                                className={`rounded-2xl p-5 lg:p-6 flex flex-col justify-between shadow-xl transition-all duration-300 hover:-translate-y-3 relative overflow-hidden min-h-[340px] md:min-h-[350px] ${card.isFeatured
                                        ? `${card.bgStyle} md:-translate-y-6 md:scale-105 z-20 shadow-blue-950/40 border-0`
                                        : `${card.bgStyle} shadow-slate-200/60`
                                    }`}
                            >
                                {/* Card Background Image for All Cards */}
                                {card.cardBg && (
                                    <div 
                                        className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none"
                                        style={{ 
                                            backgroundImage: `url('/${card.cardBg}')`,
                                            opacity: card.isFeatured ? 1 : 0.5
                                        }}
                                    />
                                )}

                                {/* Vector Inner Curves for Side Cards */}
                                {!card.isFeatured && (
                                    <div className="absolute -right-6 -top-6 w-32 h-32 bg-gradient-to-br from-blue-50 via-blue-100/30 to-transparent rounded-full pointer-events-none z-0" />
                                )}

                               

                                <div className="relative z-10">
                                    {/* Icon Container */}
                                    <div className={`w-11 h-11 rounded-full flex items-center justify-center mb-5 shadow-sm ${card.isFeatured ? "bg-[#3cd070]/20 text-[#3cd070]" : card.accentColor
                                        }`}>
                                        {card.isFeatured ? (
                                            <div className="w-7 h-7 rounded-full bg-[#3cd070] flex items-center justify-center text-white">
                                                <card.icon />
                                            </div>
                                        ) : (
                                            <card.icon />
                                        )}
                                    </div>

                                    {/* Card Header Title */}
                                    <h3 className={`text-sm lg:text-base font-extrabold tracking-wide mb-2 uppercase ${card.isFeatured ? "text-white" : "text-[#031d44]"
                                        }`}>
                                        {card.title}
                                    </h3>

                                    {/* Underline Divider */}
                                    <div className={`w-8 h-[2.5px] mb-3.5 rounded-full ${card.isFeatured ? "bg-[#00a854]" : "bg-blue-600"
                                        }`} />

                                    {/* Description text */}
                                    <p className={`text-[11px] lg:text-xs leading-relaxed ${card.isFeatured ? "text-slate-300 font-normal" : "text-gray-500 font-medium"
                                        }`}>
                                        {card.description}
                                    </p>
                                </div>

                                {/* Bottom Compact Button Actions */}
                                <div className="mt-6 relative z-10">
                                    <button className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[11px] font-bold tracking-wide transition-all active:scale-95 cursor-pointer ${card.isFeatured
                                            ? "bg-[#00a854] text-white hover:bg-[#009148]"
                                            : "bg-white text-blue-600 border border-blue-100 hover:bg-blue-50/50"
                                        }`}>
                                        Explore More
                                        <ArrowRight className="w-3 h-3" />
                                    </button>
                                </div>
                            </div>
                        )
                    })}
                </div>

            </div>
        </section>
    )
}