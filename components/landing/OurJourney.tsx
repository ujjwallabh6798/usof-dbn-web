// @ts-nocheck
"use client"

import * as React from "react"
import {
    ChevronLeft,
    ChevronRight,
    Users
} from "lucide-react"

// Chronological timeline data matching your specified years seamlessly
// isSpecial is added dynamically in the map loop for true alternating behavior (1st, 3rd, 5th colored)
const journeyData = [
    {
        year: "1999",
        title: "New Telecom Policy Introduced",
        description: "New Telecom Policy (NTP) introduced, laying the absolute foundation for telecom sector reforms.",
        image: "/bg-1.png",
    },
    {
        year: "2002",
        title: "USSP Came Into Effect",
        description: "Universal Service Support Policy (USSP) officially came into effect to systematic bridge the digital divide.",
        image: "/card-4.png",
    },
    {
        year: "2003",
        title: "Indian Telegraph Act Amendment",
        description: "Indian Telegraph (Amendment) Act came into effect, providing statutory status to the fund framework.",
        image: "/card-3.png",
    },
    {
        year: "2004",
        title: "Fund Administration Rules",
        description: "The rules for administration of the fund under the Indian Telegraph Act were systematically established.",
        image: "/card-4.png",
    },
    {
        year: "2005",
        title: "Provision of RDELs",
        description: "Provision of Rural Household Direct Exchange Lines (RDELs) launched across broad regions.",
        image: "/card-4.png",
    },
    {
        year: "2007",
        title: "Mobile Services in Rural Areas",
        description: "Setting up of mobile services and tower infrastructure in specified rural and remote areas.",
        image: "/card-3.png",
    },
    {
        year: "2009",
        title: "Rural Wire Line Broadband (RWLB)",
        description: "Rural Wire Line Broadband framework launched for providing high-speed broadband to rural institutions.",
        image: "/bg-1.png",
    },
    {
        year: "2010",
        title: "Solar Mobile Charging Facilities",
        description: "Innovative deployment of solar mobile charging facilities in 5000 uncovered villages.",
        image: "/card-3.png",
    },
    {
        year: "2011",
        title: "NOFN Project Launched",
        description: "National Optical Fiber Network (NOFN) project launched (presently known as BharatNet).",
        image: "/bg-1.png",
    },
    {
        year: "2012",
        title: "BharatNet Expanded Vision",
        description: "BharatNet scaled up to systematically connect all 2.5 Lakhs Gram Panchayats with high-speed fiber.",
        image: "/card-4.png",
    },
    {
        year: "2014",
        title: "Mobile Services in Uncovered Areas",
        description: "Project for installing of mobile towers and services in uncovered villages initiated.",
        image: "/card-3.png",
    },
    {
        year: "2015",
        title: "Satellite Bandwidth Enhancement",
        description: "Enhancement of satellite bandwidth from 260 Mbps to higher capacities for deep remote tracking.",
        image: "/card-4.png",
    },
    {
        year: "2016",
        title: "Submarine OFC Connectivity",
        description: "Provision of Submarine Optical Fiber Cable (OFC) connectivity for mainland to island link.",
        image: "/card-3.png",
    },
    {
        year: "2017",
        title: "CSC Wi-Fi Choupal",
        description: "CSC Wi-Fi Choupal initiative launched to provide reliable last-mile connectivity in villages.",
        image: "/card-4.png",
    },
    {
        year: "2018",
        title: "LWE Phase II Approval",
        description: "Left Wing Extremism (LWE) Phase II approved to boost core mobile infrastructure in critical sectors.",
        image: "/bg-1.png",
    },
    {
        year: "2020",
        title: "Mainland to Island Connectivity",
        description: "Hon'ble Prime Minister inaugurated Mainland India (Chennai) and Andaman & Nicobar Submarine Cable.",
        image: "/card-3.png",
    },
    {
        year: "2021",
        title: "BharatNet Scope Expansion",
        description: "BharatNet project scope was expanded to connect all inhabited villages beyond Gram Panchayats.",
        image: "/bg-1.png",
    },
    {
        year: "2022",
        title: "LWE Phase I Upgradation",
        description: "Left Wing Extremism (LWE) Phase I upgradation from 2G to 4G mobile services completed.",
        image: "/card-4.png",
    },
    {
        year: "2023",
        title: "Telecommunications Act, 2023",
        description: "The landmark Telecommunications Act, 2023, was passed by the Parliament to reform the ecosystem.",
        image: "/card-3.png",
    },
    {
        year: "2024",
        title: "Digital Bharat Nidhi (DBN)",
        description: "USOF was officially renamed as Digital Bharat Nidhi to accelerate modern strategic digital frameworks.",
        image: "/card-3.png",
    },
    {
        year: "2025",
        title: "Amended BharatNet Program",
        description: "Commencement of the amended and upgraded BharatNet program for full digital equity optimization.",
        image: "/bg-1.png",
    }
];

export default function OurJourney() {
    const scrollContainerRef = React.useRef<HTMLDivElement>(null)

    // Smooth button scrolling logic to drive the compact track
    const scroll = (direction: "left" | "right") => {
        if (scrollContainerRef.current) {
            const scrollAmount = 320 // Width of roughly one card + gap
            scrollContainerRef.current.scrollBy({
                left: direction === "left" ? -scrollAmount : scrollAmount,
                behavior: "smooth"
            })
        }
    }

    return (
        <section className="w-full bg-gradient-to-b from-[#f4f7fa] to-[#e6edf5] py-10 px-4 md:px-8 lg:px-12 font-sans relative overflow-hidden">

            {/* Background Image */}
            <div 
                className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-70 pointer-events-none"
                style={{ backgroundImage: "url('/journey-bg.png')" }}
            />

            {/* Background Decorative Network Dots Map Effect */}
            <div className="absolute inset-0 opacity-40 pointer-events-none bg-[radial-gradient(#adbfd8_1px,transparent_1px)] [background-size:24px_24px]" />

            <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center">

                {/* Header Section */}
                <div className="text-center max-w-3xl">
                    <div className="flex items-center justify-center gap-2 mb-3">
                        <span className="w-4 h-[3px] bg-[#00a854] rounded-full" />
                        <span className="text-[#00a854] font-bold text-xs tracking-wider uppercase">
                            OUR JOURNEY
                        </span>
                    </div>
                    <h2 className="text-2xl md:text-3xl lg:text-[34px] leading-tight font-extrabold text-[#002266] mb-3">
                        Defining Our Path, Connecting Every Bharat
                    </h2>
                    <p className="text-gray-600 text-sm md:text-base mt-2 leading-relaxed">
                        From policy reforms to digital inclusion, our journey reflects a commitment to bridge the digital divide and empower every citizen.
                    </p>
                </div>

                {/* Carousel Container */}
                <div className="w-full relative flex items-center justify-between group px-2 md:px-4">

                    {/* Navigation Left Arrow */}
                    <button
                        onClick={() => scroll("left")}
                        className="w-10 h-10 rounded-full bg-white shadow-md border border-gray-100 flex items-center justify-center text-slate-700 hover:bg-slate-50 transition-all z-20 flex-shrink-0 cursor-pointer absolute left-0 md:left-2 active:scale-95"
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </button>

                    {/* Horizontal Scrolling Area */}
                    <div
                        ref={scrollContainerRef}
                        className="flex-1 flex gap-6 px-8 md:px-10 overflow-x-auto no-scrollbar py-12 scroll-smooth h-[450px] items-center"
                    >
                        {journeyData.map((item, index) => {
                            // 1st, 3rd, 5th... are Special/Colored (index 0, 2, 4...)
                            const isSpecial = index % 2 === 0;

                            return (
                                <div
                                    key={index}
                                    className={`w-[260px] flex-shrink-0 flex flex-col relative h-full justify-start ${isSpecial ? "pt-0" : "pt-20"
                                        }`}
                                >
                                    {/* Card Body */}
                                    <div
                                        className={`w-full rounded-2xl p-4 flex flex-col justify-between shadow-lg h-[310px] relative transition-transform duration-300 hover:-translate-y-2 ${isSpecial
                                                ? "bg-gradient-to-b from-[#113166] via-[#1c4b91] to-[#f7b05b] border border-blue-900 text-white shadow-blue-900/20"
                                                : "bg-white border border-gray-100 text-slate-800"
                                            }`}
                                    >
                                        <div>
                                            {/* Year Badge */}
                                            <span className={`inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full mb-3 ${isSpecial ? "bg-black/40 text-white" : "bg-green-600/10 text-green-700"
                                                }`}>
                                                {item.year}
                                            </span>

                                            {/* Title & Description */}
                                            <h4 className={`font-bold text-sm leading-tight mb-1.5 ${isSpecial ? "text-white" : "text-[#0a2540]"}`}>
                                                {item.title}
                                            </h4>
                                            <p className={`text-[11px] leading-relaxed line-clamp-3 ${isSpecial ? "text-slate-200" : "text-gray-500"}`}>
                                                {item.description}
                                            </p>
                                        </div>

                                        {/* Thumbnail Image Section */}
                                        <div className="w-full h-32 rounded-lg overflow-hidden mt-3 relative">
                                            <img
                                                src={item.image}
                                                alt={item.title}
                                                className="w-full h-full object-cover grayscale-[15%] hover:grayscale-0 transition-all duration-300"
                                            />
                                            {isSpecial && (
                                                <div className="absolute inset-0 bg-gradient-to-t from-orange-400/40 via-transparent to-transparent pointer-events-none" />
                                            )}
                                        </div>

                                        {/* Small bottom/top triangle indicator for the special variant */}
                                        {isSpecial && (
                                            <div className="absolute bottom-[-6px] left-1/2 transform -translate-x-1/2 w-3 h-3 rotate-45 bg-[#f7b05b]" />
                                        )}
                                    </div>
                                </div>
                            )
                        })}
                    </div>

                    {/* Navigation Right Arrow */}
                    <button
                        onClick={() => scroll("right")}
                        className="w-10 h-10 rounded-full bg-white shadow-md border border-gray-100 flex items-center justify-center text-slate-700 hover:bg-slate-50 transition-all z-20 flex-shrink-0 cursor-pointer absolute right-0 md:right-2 active:scale-95"
                    >
                        <ChevronRight className="w-5 h-5" />
                    </button>
                </div>

                {/* Bottom Progress Metrics Badge */}
                <div className="bg-gradient-to-b from-[#113166] via-[#1c4b91] to-[#113166] backdrop-blur-md rounded-full px-6 py-2.5 flex items-center gap-3 border border-slate-800 shadow-xl mt-8">
                    <div className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center text-white">
                        <Users className="w-4 h-4" />
                    </div>
                    <p className="text-gray-300 text-xs md:text-sm font-medium tracking-wide">
                        <span className="text-green-500 font-bold">25+</span> Years of Inventions, Connecting Millions of Dreams.
                    </p>
                </div>

            </div>

            {/* Global Utility Helper styles for hiding scrollbar */}
            <style jsx global>{`
                .no-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .no-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>
        </section>
    )
}