"use client"

import * as React from "react"
import { Radio, Target, Users2, CheckCircle2 } from "lucide-react"

export default function Role() {
    // WHAT WE DO
    const whatWeDoDefault = "Provide widespread and non-discriminatory access to quality ICT services at affordable prices in rural & remote areas."
    const whatWeDoItems = [
        "Promote universal access to telecommunication services in underserved rural, remote, and urban areas.",
        "Facilitate research and development of telecommunication services, technologies, and products.",
        "Provide support for pilot projects, consultancy services, and advisory assistance for service provision.",
        "Encourage the adoption of new telecommunication services, technologies, and products."
    ]

    // WHY WE DO
    const whyWeDoDefault = "Narrowing the access gaps and removing the barriers to information dissemination and access to knowledge."
    const whyWeDoItems = [
        "Reducing the digital divide within the country and promoting economic growth through augmenting of digital connectivity and digital services in rural and remote India",
        "Mainstreaming the underserved and unserved areas or groups by bridging the 'Access Gaps'",
        "Addressing the 'Lack of a business case' for telecom companies and the market gap or failure for ICT services in rural and remote areas"
    ]

    // FOR WHOM
    const forWhomDefault = "People of rural and remote areas of the country where ICT services are not available due to commercial non-viability."
    const forWhomItems = [
        "Rural, remote and urban areas of the country where ICT services are not available due to commercial non-viability, on account of sparse population, remoteness of areas, absence of supporting infrastructure, low income of inhabitants and insurgency",
        "Universal Service Obligation (USO) Fund steps into provide subsidy support thereby incentivizing telecom service providers to venture forth and provide services to such target beneficiaries"
    ]

    return (
        <section 
            className="w-full py-12 pt-0 px-4 md:px-8 lg:px-12 font-sans relative overflow-hidden"
            style={{
                backgroundImage: `url('/role_bg.png'), linear-gradient(to bottom, #f1f6fe, #f7faff, #ffffff)`,
                backgroundSize: 'cover, 100% 100%',
                backgroundPosition: 'center, center',
                backgroundRepeat: 'no-repeat, no-repeat',
                minHeight: '100vh'
            }}
        >
            
            <div className="absolute top-0 left-0 w-32 h-32 bg-[radial-gradient(#d0e1fd_2px,transparent_2px)] [background-size:16px_16px] opacity-60 pointer-events-none ml-4 mt-4" />
            <div className="absolute top-0 right-0 w-48 h-full opacity-10 pointer-events-none bg-[url('/tower-pattern.png')] bg-right-top bg-no-repeat" />

            <div className="max-w-7xl mx-auto relative z-10">
                
                {/* 3 Pillars Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">

                    {/* Card 1: WHAT WE DO */}
                    <div 
                        className="group relative rounded-3xl border border-slate-100/80 shadow-[0_15px_40px_-15px_rgba(0,43,127,0.08)] transition-all duration-300 ease-out hover:shadow-[0_25px_50px_-12px_rgba(0,43,127,0.18)] hover:scale-[1.03] overflow-hidden"
                        style={{
                            backgroundImage: `url('/role_card_1.png')`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'bottom center',
                            backgroundRepeat: 'no-repeat',
                            backgroundColor: '#ffffff'
                        }}
                    >
                        {/* Overlay to give text perfect readability over image */}
                        <div className="flex flex-col p-8 relative z-10 bg-white/70  min-h-[420px] h-full justify-between transition-colors duration-300 group-hover:bg-white/80">
                            <div>
                                <div className="w-16 h-16 rounded-full bg-[#eef4ff] flex items-center justify-center mb-6 mx-auto shadow-sm group-hover:scale-105 transition-transform duration-300">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#1e75ff] to-[#002b7f] flex items-center justify-center shadow-md">
                                        <Radio className="w-6 h-6 text-white" />
                                    </div>
                                </div>

                                <h3 className="text-[#002b7f] font-extrabold text-lg tracking-wider text-center uppercase mb-2">
                                    WHAT WE DO
                                </h3>
                                <div className="w-8 h-[3px] bg-[#1e75ff] mx-auto mb-6 rounded-full" />

                                <div className="text-slate-700 text-sm leading-relaxed text-center">
                                    <p className="block group-hover:hidden transition-all duration-300 font-medium">
                                        {whatWeDoDefault}
                                    </p>

                                    <div className="hidden group-hover:block animate-fade-in">
                                        <ul className="space-y-3 text-left">
                                            {whatWeDoItems.map((item, index) => (
                                                <li key={index} className="flex items-start gap-2 text-xs lg:text-sm text-slate-800 font-medium">
                                                    <CheckCircle2 className="w-4 h-4 text-[#1e75ff] flex-shrink-0 mt-0.5" />
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Card 2: WHY WE DO */}
                    <div 
                        className="group relative rounded-3xl border border-slate-100/80 shadow-[0_15px_40px_-15px_rgba(0,43,127,0.08)] transition-all duration-300 ease-out hover:shadow-[0_25px_50px_-12px_rgba(0,43,127,0.18)] hover:scale-[1.03] overflow-hidden"
                        style={{
                            backgroundImage: `url('/role_card_2.png')`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'bottom center',
                            backgroundRepeat: 'no-repeat',
                            backgroundColor: '#ffffff'
                        }}
                    >
                        {/* Overlay to give text perfect readability over image */}
                        <div className="flex flex-col p-8 relative z-10 bg-white/70  min-h-[420px] h-full justify-between transition-colors duration-300 group-hover:bg-white/80">
                            <div>
                                <div className="w-16 h-16 rounded-full bg-[#ebfbf0] flex items-center justify-center mb-6 mx-auto shadow-sm group-hover:scale-105 transition-transform duration-300">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#22c55e] to-[#15803d] flex items-center justify-center shadow-md">
                                        <Target className="w-6 h-6 text-white" />
                                    </div>
                                </div>

                                <h3 className="text-[#15803d] font-extrabold text-lg tracking-wider text-center uppercase mb-2">
                                    WHY WE DO
                                </h3>
                                <div className="w-8 h-[3px] bg-[#22c55e] mx-auto mb-6 rounded-full" />

                                <div className="text-slate-700 text-sm leading-relaxed text-center">
                                    <p className="block group-hover:hidden transition-all duration-300 font-medium">
                                        {whyWeDoDefault}
                                    </p>

                                    <div className="hidden group-hover:block animate-fade-in">
                                        <ul className="space-y-3 text-left">
                                            {whyWeDoItems.map((item, index) => (
                                                <li key={index} className="flex items-start gap-2 text-xs lg:text-sm text-slate-800 font-medium">
                                                    <CheckCircle2 className="w-4 h-4 text-[#22c55e] flex-shrink-0 mt-0.5" />
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Card 3: FOR WHOM */}
                    <div 
                        className="group relative rounded-3xl border border-slate-100/80 shadow-[0_15px_40px_-15px_rgba(0,43,127,0.08)] transition-all duration-300 ease-out hover:shadow-[0_25px_50px_-12px_rgba(0,43,127,0.18)] hover:scale-[1.03] overflow-hidden"
                        style={{
                            backgroundImage: `url('/role_card_3.png')`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'bottom center',
                            backgroundRepeat: 'no-repeat',
                            backgroundColor: '#ffffff'
                        }}
                    >
                        {/* Overlay to give text perfect readability over image */}
                        <div className="flex flex-col p-8 relative z-10 bg-white/70  min-h-[420px] h-full justify-between transition-colors duration-300 group-hover:bg-white/80">
                            <div>
                                <div className="w-16 h-16 rounded-full bg-[#f5f0ff] flex items-center justify-center mb-6 mx-auto shadow-sm group-hover:scale-105 transition-transform duration-300">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#a855f7] to-[#701a75] flex items-center justify-center shadow-md">
                                        <Users2 className="w-6 h-6 text-white" />
                                    </div>
                                </div>

                                <h3 className="text-[#701a75] font-extrabold text-lg tracking-wider text-center uppercase mb-2">
                                    FOR WHOM
                                </h3>
                                <div className="w-8 h-[3px] bg-[#a855f7] mx-auto mb-6 rounded-full" />

                                <div className="text-slate-700 text-sm leading-relaxed text-center">
                                    <p className="block group-hover:hidden transition-all duration-300 font-medium">
                                        {forWhomDefault}
                                    </p>

                                    <div className="hidden group-hover:block animate-fade-in">
                                        <ul className="space-y-3 text-left">
                                            {forWhomItems.map((item, index) => (
                                                <li key={index} className="flex items-start gap-2 text-xs lg:text-sm text-slate-800 font-medium">
                                                    <CheckCircle2 className="w-4 h-4 text-[#a855f7] flex-shrink-0 mt-0.5" />
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            <style jsx global>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(4px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in {
                    animation: fadeIn 0.3s ease-out forwards;
                }
            `}</style>
        </section>
    )
}