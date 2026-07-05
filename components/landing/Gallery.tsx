// @ts-nocheck
"use client"

import * as React from "react"
import { ArrowRight, Image as ImageIcon, Video, PieChart, Users, Radio, HardHat, ChevronRight, BarChart3, LineChart, TrendingUp, Globe } from "lucide-react"
import Image from "next/image"

type TabType = "photos" | "videos" | "infographics"

export default function MediaGallery() {
    const [activeTab, setActiveTab] = React.useState<TabType>("photos")

    const categories = [
        {
            title: "Events & Meetings",
            count: "120+ Photos",
            image: "/gallery_1.jpg",
            icon: <ImageIcon className="w-4 h-4 text-[#002266]" />,
            bgColor: "bg-blue-50"
        },
        {
            title: "Team & People",
            count: "80+ Photos",
            image: "/gallery_2.jpg",
            icon: <Users className="w-4 h-4 text-green-600" />,
            bgColor: "bg-green-50"
        },
        {
            title: "Infrastructure",
            count: "95+ Photos",
            image: "/gallery_3.jpg",
            icon: <Radio className="w-4 h-4 text-purple-600" />,
            bgColor: "bg-purple-50"
        },
        {
            title: "Field Operations",
            count: "60+ Photos",
            image: "/gallery_4.jpg",
            icon: <HardHat className="w-4 h-4 text-orange-600" />,
            bgColor: "bg-orange-50"
        }
    ]

    // Video Gallery Data
    const videoCategories = [
        {
            title: "PM JANMAN",
            count: "15+ Videos",
            image: "/gallery_video_1.jpeg",
            icon: <Video className="w-4 h-4 text-red-600" />,
            bgColor: "bg-red-50",
            url: "https://youtube.com/watch?v=n8ySbpqjBeQ"
        },
        {
            title: "Connectivity for All",
            count: "12+ Videos",
            image: "/gallery_video_2.jpeg",
            icon: <Video className="w-4 h-4 text-red-600" />,
            bgColor: "bg-red-50",
            url: "https://youtube.com/watch?v=n8ySbpqjBeQ"
        },
        {
            title: "Digital Infrastructure",
            count: "18+ Videos",
            image: "/gallery_video_3.jpeg",
            icon: <Video className="w-4 h-4 text-red-600" />,
            bgColor: "bg-red-50",
            url: "https://youtube.com/watch?v=n8ySbpqjBeQ"
        },
        {
            title: "Future of Telecom",
            count: "10+ Videos",
            image: "/gallery_video_4.jpeg",
            icon: <Video className="w-4 h-4 text-red-600" />,
            bgColor: "bg-red-50",
            url: "https://youtube.com/watch?v=n8ySbpqjBeQ"
        }
    ]

    // Infographics Gallery Data
    const infographicsCategories = [
        {
            title: "Digital Bharat Nidhi",
            count: "25+ Infographics",
            image: "/gallery_info_1.jpeg",
            icon: <BarChart3 className="w-4 h-4 text-indigo-600" />,
            bgColor: "bg-indigo-50",
            description: "Scheme Overview & Benefits"
        },
        {
            title: "Connectivity Metrics",
            count: "18+ Infographics",
            image: "/gallery_info_2.jpeg",
            icon: <TrendingUp className="w-4 h-4 text-emerald-600" />,
            bgColor: "bg-emerald-50",
            description: "Network Growth & Reach"
        },
        {
            title: "Rural Telecom",
            count: "20+ Infographics",
            image: "/gallery_info_3.jpeg",
            icon: <Globe className="w-4 h-4 text-cyan-600" />,
            bgColor: "bg-cyan-50",
            description: "Infrastructure Development"
        },
        {
            title: "Impact Assessment",
            count: "15+ Infographics",
            image: "/gallery_info_4.jpeg",
            icon: <LineChart className="w-4 h-4 text-rose-600" />,
            bgColor: "bg-rose-50",
            description: "Performance & Outcomes"
        }
    ]

    const handleVideoClick = (url: string) => {
        window.open(url, '_blank')
    }

    return (
        <section className="w-full bg-[#f2f6fc] py-14 px-4 md:px-8 lg:px-16 font-sans relative overflow-hidden min-h-[580px] flex flex-col justify-center">
            
            {/* Background Image */}
            <div className="absolute inset-0 z-0 opacity-100 pointer-events-none">
                <Image
                    src="/gallery_bg.png"
                    alt="Gallery Background"
                    fill
                    className="object-cover"
                    sizes="100vw"
                    priority
                />
            </div>

            {/* Background Decorative Element - Left Dot Matrix */}
            <div className="absolute left-0 top-0 bottom-0 w-20 opacity-25 pointer-events-none hidden md:block z-0"
                 style={{ backgroundImage: 'radial-gradient(#002266 1.2px, transparent 1.2px)', backgroundSize: '10px 10px' }} />
            
            {/* Background Decorative Element - Bottom Left Dot Matrix */}
            <div className="absolute left-4 bottom-4 w-24 h-24 opacity-25 pointer-events-none hidden lg:block z-0"
                 style={{ backgroundImage: 'radial-gradient(#002266 1.2px, transparent 1.2px)', backgroundSize: '10px 10px' }} />

            <div className="max-w-7xl mx-auto w-full relative z-10 lg:pr-10">
                
                {/* TOP HEADER SECTION */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
                    
                    {/* Left side: Titles */}
                    <div className="max-w-md space-y-2">
                        <div className="flex flex-col space-y-1">
                            <span className="text-[10px] font-bold tracking-wider text-[#002266] uppercase bg-white/30 backdrop-blur-sm px-3 py-1 rounded-full w-fit">
                                Media Gallery
                            </span>
                            <div className="w-8 h-[2.5px] bg-[#002266] rounded-full mt-0.5" />
                        </div>
                        <h2 className="text-3xl md:text-4xl font-black text-[#002266] tracking-tight leading-none">
                            Explore Our <br />
                            <span className="text-[#002266] opacity-90 font-extrabold text-2xl md:text-3xl block mt-1">Media Gallery</span>
                        </h2>
                        <p className="text-gray-500 text-xs leading-relaxed font-medium pt-1 bg-white/30 backdrop-blur-sm px-3 py-1.5 rounded-lg inline-block">
                            Browse through our photo gallery, watch videos, and explore infographics showcasing our journey and impact.
                        </p>
                    </div>

                    {/* Right side: Modern Dynamic Navigation Tabs */}
                    <div className="flex flex-wrap items-center gap-2 bg-white/80 backdrop-blur-sm p-1 rounded-2xl border border-slate-200/60 shadow-xs w-max">
                        <button 
                            onClick={() => setActiveTab("photos")}
                            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-extrabold tracking-wider transition-all duration-300 ${
                                activeTab === "photos" 
                                ? "bg-[#002266] text-white shadow-sm shadow-blue-950/20" 
                                : "text-slate-600 hover:bg-white/80"
                            }`}
                        >
                            <ImageIcon className="w-3.5 h-3.5" />
                            PHOTO GALLERY
                        </button>
                        
                        <button 
                            onClick={() => setActiveTab("videos")}
                            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-extrabold tracking-wider transition-all duration-300 ${
                                activeTab === "videos" 
                                ? "bg-[#002266] text-white shadow-sm shadow-blue-950/20" 
                                : "text-slate-600 hover:bg-white/80"
                            }`}
                        >
                            <Video className="w-3.5 h-3.5" />
                            VIDEOS GALLERY
                        </button>

                        <button 
                            onClick={() => setActiveTab("infographics")}
                            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-extrabold tracking-wider transition-all duration-300 ${
                                activeTab === "infographics" 
                                ? "bg-[#002266] text-white shadow-sm shadow-blue-950/20" 
                                : "text-slate-600 hover:bg-white/80"
                            }`}
                        >
                            <PieChart className="w-3.5 h-3.5" />
                            INFOGRAPHICS
                        </button>
                    </div>
                </div>

                {/* MIDDLE SECTION: GRID CARDS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
                    {(activeTab === "photos" ? categories : activeTab === "videos" ? videoCategories : infographicsCategories).map((cat, idx) => (
                        <div 
                            key={idx} 
                            className="bg-white/95 backdrop-blur-sm rounded-2xl p-2.5 shadow-md shadow-slate-200/60 border border-slate-100/80 flex flex-col group hover:shadow-xl hover:shadow-blue-950/5 transition-all duration-300 cursor-pointer"
                            onClick={() => activeTab === "videos" && 'url' in cat && handleVideoClick(cat.url)}
                        >
                            {/* Card Image Container */}
                            <div className="relative h-44 w-full rounded-xl overflow-hidden bg-slate-100">
                                <div className="absolute inset-0 bg-gradient-to-br from-slate-200 to-slate-300 group-hover:scale-105 transition-transform duration-500 z-0" />
                                <Image
                                    src={cat.image}
                                    alt={cat.title}
                                    fill
                                    className="object-cover z-10 group-hover:scale-105 transition-transform duration-500 opacity-95"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                                    priority={idx === 0}
                                />
                                {/* Video Play Overlay for Video Tab */}
                                {activeTab === "videos" && (
                                    <div className="absolute inset-0 z-20 bg-black/20 group-hover:bg-black/30 transition-all flex items-center justify-center">
                                        <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                                            <Video className="w-6 h-6 text-white fill-white" />
                                        </div>
                                    </div>
                                )}
                                {/* Infographics Badge */}
                                {activeTab === "infographics" && (
                                    <div className="absolute top-2 right-2 z-20 bg-indigo-600 text-white text-[7px] font-bold px-1.5 py-0.5 rounded shadow-sm">
                                        INFOGRAPHIC
                                    </div>
                                )}
                            </div>

                            {/* Card Details Footer */}
                            <div className="pt-3 pb-1 px-1 flex items-center justify-between gap-1.5 mt-auto">
                                <div className="flex items-center gap-2.5">
                                    <div className={`w-8 h-8 ${cat.bgColor} rounded-lg flex items-center justify-center shrink-0`}>
                                        {cat.icon}
                                    </div>
                                    <div className="space-y-0.5">
                                        <h4 className="font-extrabold text-slate-800 text-[11px] md:text-xs tracking-tight group-hover:text-[#002266] transition-colors">
                                            {cat.title}
                                        </h4>
                                        <p className="text-[9px] text-slate-400 font-bold">
                                            {activeTab === "infographics" && 'description' in cat ? cat.description : cat.count}
                                        </p>
                                    </div>
                                </div>

                                {/* Arrow Action Button */}
                                <button className="w-7 h-7 rounded-full bg-slate-50 border border-slate-100 text-slate-500 flex items-center justify-center transition-all group-hover:bg-[#002266] group-hover:text-white group-hover:border-[#002266] shadow-xs">
                                    <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* BOTTOM ACTION BUTTON */}
                <div className="flex justify-center w-full">
                    <button 
                        className="inline-flex items-center gap-2 bg-[#002266] text-white px-6 py-2.5 rounded-full text-[11px] font-bold tracking-wide shadow-md shadow-blue-950/20 hover:bg-blue-900 transition-all hover:scale-[1.02] active:scale-95 group cursor-pointer"
                        onClick={() => {
                            if (activeTab === "videos") {
                                window.open('https://youtube.com/watch?v=n8ySbpqjBeQ', '_blank')
                            }
                        }}
                    >
                        {activeTab === "videos" ? (
                            <>
                                <Video className="w-3.5 h-3.5" />
                                View All Videos
                            </>
                        ) : activeTab === "infographics" ? (
                            <>
                                <PieChart className="w-3.5 h-3.5" />
                                View All Infographics
                            </>
                        ) : (
                            <>
                                View All Media
                            </>
                        )}
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                </div>

            </div>

            {/* RIGHT FLOATING SCROLL DOTS */}
            <div className="absolute right-3 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-2.5 z-20 pointer-events-none opacity-80">
                <span className="text-[8px] font-bold text-slate-400 uppercase rotate-90 mb-3 tracking-widest origin-left translate-x-1">Scroll</span>
                <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                <div className="w-5 h-5 rounded-full border border-[#002266] flex items-center justify-center relative bg-white/30 backdrop-blur-sm">
                    <div className="w-2 h-2 rounded-full bg-[#002266]" />
                    <div className="absolute left-[-52px] bg-[#002266] text-white font-bold text-[8px] px-1.5 py-0.5 rounded shadow-xs">Gallery</div>
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
            </div>

        </section>
    )
}