// @ts-nocheck
"use client"

import * as React from "react"
import { ArrowRight } from "lucide-react"
import Image from "next/image"

// Custom SVG Icons
const FacebookIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
)

const TwitterIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
)

const YoutubeIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
)

const LinkedinIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
)

export default function DbnMedia() {
    return (
        <section className="w-full bg-[#f2f6fc] py-12 px-4 md:px-8 lg:px-12 font-sans relative overflow-hidden flex items-center justify-center min-h-[540px]">
            
            {/* Tailwind Custom Keyframe Styles Inline */}
            <style jsx global>{`
                @keyframes custom-float {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-8px); }
                }
                @keyframes custom-float-delayed {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-6px); }
                }
                @keyframes plane-glide {
                    0%, 100% { transform: translate(0, 0) rotate(12deg); }
                    50% { transform: translate(5px, -5px) rotate(15deg); }
                }
                .animate-custom-float { animation: custom-float 4s ease-in-out infinite; }
                .animate-custom-float-delayed { animation: custom-float-delayed 4.5s ease-in-out infinite; }
                .animate-plane { animation: plane-glide 6s ease-in-out infinite; }
            `}</style>

           

            {/* Decorative Plus & Circles */}
            <div className="absolute left-[28%] top-[20%] text-blue-300 font-light text-xl hidden md:block animate-pulse">+</div >
            <div className="absolute left-[22%] top-[12%] w-3.5 h-3.5 border border-blue-400 rounded-full opacity-50 hidden md:block animate-ping [animation-duration:3s]" />

            <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10 pr-0 lg:pr-12">
                
                {/* LEFT BLOCK: Content & Call to Action */}
                <div className="lg:col-span-4 flex flex-col items-start space-y-4 max-w-sm mx-auto lg:mx-0 relative">
                    <div className="space-y-0.5">
                        {/* Subtle Blue/Green Dash Top */}
                        <div className="w-10 h-[3px] bg-green-600 rounded-full mb-2" />
                        <h2 className="text-4xl md:text-5xl font-black text-[#002266] tracking-tight leading-none">
                            DBN
                        </h2>
                        <h3 className="text-3xl md:text-4xl font-serif italic text-green-600 font-normal tracking-wide pt-0.5">
                            in Media
                        </h3>
                        {/* Subtle Blue/Green Dash Bottom */}
                        <div className="w-10 h-[3px] bg-green-600 rounded-full mt-2" />
                    </div>

                    <p className="text-gray-500 text-xs md:text-sm leading-relaxed font-medium">
                        Explore our presence across social media platforms and stay updated with our latest initiatives, news, and updates.
                    </p>

                    {/* ANIMATED BUTTON & ARROW */}
                    <button className="inline-flex items-center gap-3 bg-[#002266] text-white pl-6 pr-2 py-2 rounded-full text-xs font-bold tracking-wide shadow-md shadow-blue-950/20 hover:bg-blue-900 transition-all hover:scale-[1.03] active:scale-95 group cursor-pointer">
                        Explore Media
                        <div className="w-7 h-7 rounded-full bg-white text-[#002266] flex items-center justify-center shadow-sm group-hover:animate-bounce [animation-iteration-count:infinite] [animation-duration:0.8s]">
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                        </div>
                    </button>

                    {/* Animated Paper Airplane */}
                    <div className="absolute -bottom-12 right-[-10px] w-32 h-16 pointer-events-none hidden lg:block opacity-40 animate-plane">
                        <svg className="w-full h-full text-green-600" viewBox="0 0 100 50" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3">
                            <path d="M0 40 Q 50 10, 100 20" strokeLinecap="round"/>
                        </svg>
                        <div className="absolute right-0 top-[12px] text-green-600">
                            <svg className="w-4 h-4 transform -rotate-45" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M2 21l21-9L2 3v7l15 2-15 2v7z" />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* RIGHT BLOCK: Mockup Social Feed Window */}
                <div className="lg:col-span-8 flex justify-center lg:justify-end w-full relative">
                    
                    {/* Tablet White Device Container Frame */}
                    <div className="bg-white rounded-[1.75rem] p-3 shadow-xl shadow-slate-300/40 w-full max-w-xl border-2 border-slate-100 relative">
                        <div className="bg-slate-50 rounded-xl overflow-hidden border border-slate-200">
                            
                            {/* Facebook Banner Header */}
                            <div className="h-36 bg-[#002266] relative p-4 flex flex-col justify-between overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-r from-[#002266] via-[#003399] to-[#001133] opacity-90" />
                                
                                {/* Right top Corner FB badge */}
                                <div className="absolute top-2.5 right-2.5 bg-[#1877f2] text-white rounded-full w-5 h-5 flex items-center justify-center shadow-sm">
                                    <FacebookIcon className="w-3 h-3" />
                                </div>
                                
                                <div className="relative z-10 mt-auto">
                                    <h4 className="text-lg md:text-2xl font-serif italic text-green-400 font-bold leading-tight">
                                        Connectivity <span className="text-white font-sans font-normal text-sm not-italic block md:inline md:ml-1">for All</span>
                                    </h4>
                                    <div className="text-[8px] text-slate-300 mt-1 flex items-center gap-1.5">
                                        <span>Visit: usof.gov.in</span>
                                        <span className="opacity-40">|</span>
                                        <div className="flex gap-1 items-center opacity-80">
                                            <div className="w-2.5 h-2.5 bg-white/20 rounded-full flex items-center justify-center">
                                                <TwitterIcon className="w-1.5 h-1.5 text-white" />
                                            </div>
                                            <div className="w-2.5 h-2.5 bg-white/20 rounded-full flex items-center justify-center">
                                                <YoutubeIcon className="w-1.5 h-1.5 text-white" />
                                            </div>
                                            <div className="w-2.5 h-2.5 bg-white/20 rounded-full flex items-center justify-center">
                                                <LinkedinIcon className="w-1.5 h-1.5 text-white" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Profile Info Overlay Row */}
                            <div className="px-4 pt-2 pb-3 bg-white border-b border-slate-100 relative">
                                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                                    
                                    {/* Brand Logo Circular Badge */}
                                    <div className="flex items-start gap-2.5">
                                        <div className="w-14 h-14 md:w-16 md:h-16 bg-white rounded-full p-0.5 shadow-sm border border-slate-200 -mt-7 md:-mt-8 relative z-20 overflow-hidden flex items-center justify-center">
                                            <div className="w-full h-full bg-slate-100 rounded-full flex items-center justify-center text-[9px] font-black text-[#002266] text-center leading-tight px-1">
                                                 <Image
                                                src="/db.jpg"
                                                alt="Digital Bharat Nidhi"
                                                width={125}
                                                height={42}
                                            />
                                            </div>
                                        </div>
                                        <div>
                                            <h3 className="font-extrabold text-slate-800 text-sm md:text-base flex items-center gap-1">
                                                Universal Service Obligation Fund
                                                <span className="inline-block bg-blue-500 text-white rounded-full p-0.5" title="Verified organization">
                                                    <svg className="w-2.5 h-2.5 fill-current" viewBox="0 0 20 20"><path d="M6.267 3.455a.75.75 0 00-.708-.523.75.75 0 00-.55.238l-3.25 3.5a.75.75 0 00.045 1.057l3.25 3a.75.75 0 001.014-1.098l-2.072-1.912h9.504a4.25 4.25 0 014.25 4.25v2.5a.75.75 0 001.5 0v-2.5a5.75 5.75 0 00-5.75-5.75H4.214l1.965-2.116a.75.75 0 00.088-.696z"/></svg>
                                                </span>
                                            </h3>
                                            <p className="text-[10px] text-slate-400 font-medium">658 followers</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Short Bio/Info */}
                                <div className="mt-2.5 text-[11px] text-slate-500 font-medium leading-relaxed max-w-lg">
                                    Official Page of Digital Bharat Nidhi (Erstwhile USOF) under Department of Telecommunication, Government of India.
                                </div>
                                <div className="mt-1.5 flex items-center gap-1.5 text-[10px] text-slate-400 font-bold">
                                    <span className="px-1.5 py-0.5 bg-slate-100 rounded text-slate-600 font-semibold">💼 Government organisation</span>
                                    <span>•</span>
                                    <span>Not applicable</span>
                                </div>

                                {/* Action Buttons Row */}
                                <div className="mt-3 flex items-center gap-1.5">
                                    <button className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 active:scale-95 transition-all text-white font-bold text-[11px] rounded-lg shadow-sm">
                                        Follow
                                    </button>
                                    <button className="px-4 py-1.5 bg-slate-100 hover:bg-slate-200 active:scale-95 transition-all text-slate-600 font-bold text-[11px] rounded-lg border border-slate-200">
                                        Message
                                    </button>
                                    <button className="px-2 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg border border-slate-200 text-[11px] font-bold">
                                        •••
                                    </button>
                                </div>
                            </div>

                            {/* Inner Simulated Timeline Post Snippet */}
                            <div className="p-3 bg-slate-50 grid grid-cols-1 md:grid-cols-12 gap-3">
                                <div className="md:col-span-6 bg-white p-2.5 rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between min-h-[110px]">
                                    <div>
                                        <div className="flex items-center gap-1.5 mb-1.5">
                                             <Image
                                                src="/db.jpg"
                                                alt="Digital Bharat Nidhi"
                                                width={125}
                                                height={42}
                                                className="h-5 w-auto object-contain"
                                            />
                                            <div>
                                                <h5 className="text-[9px] font-bold text-slate-800 leading-tight">Universal Service Obligation Fund</h5>
                                                <p className="text-[7px] text-slate-400 leading-none">Oct 1</p>
                                            </div>
                                        </div>
                                        <p className="text-[9px] text-slate-500 font-medium leading-normal line-clamp-3">
                                            On the International Day of Universal Access to Information, ensuring seamless digital access to environmental information...
                                        </p>
                                    </div>
                                    <div className="border-t border-slate-100 pt-1.5 mt-1.5 flex justify-between text-[7px] text-slate-400 font-bold">
                                        <span>👍 24 Likes</span>
                                        <span>💬 3 Comments</span>
                                    </div>
                                </div>

                                {/* Creative Visual Post Attachment Card mockup */}
                                <div className="md:col-span-6 bg-[#002266] text-white rounded-xl p-3 flex flex-col justify-between relative overflow-hidden min-h-[110px] shadow-xs">
                                    <div className="absolute top-1.5 right-1.5 text-[7px] tracking-wider bg-white/10 px-1.5 py-0.5 rounded font-mono text-slate-300">
                                        DoT India
                                    </div>
                                    <div className="space-y-0.5 z-10">
                                        <p className="text-[8px] uppercase font-bold text-green-400 tracking-wider">International Day of</p>
                                        <h4 className="text-[11px] font-black leading-tight text-white uppercase max-w-[130px]">
                                            Universal Access to Information
                                        </h4>
                                    </div>
                                    <div className="bg-yellow-400 text-slate-900 font-extrabold text-[8px] px-1.5 py-0.5 rounded w-max mt-1.5 z-10 shadow-xs">
                                        28 September 2025
                                    </div>
                                    <div className="absolute -bottom-4 -right-4 w-14 h-14 bg-white/5 rounded-full pointer-events-none" />
                                </div>
                            </div>

                        </div>
                    </div>

                    {/* FLOATING MEDIA ICONS WITH SMOOTH ANIMATION */}
                    <div className="absolute right-[-36px] lg:right-[-50px] top-1/2 -translate-y-1/2 flex flex-col items-center gap-4 z-30">
                        {/* Connecting Dotted Line */}
                        <div className="absolute top-3 bottom-3 w-px border-l border-dashed border-slate-300 z-0" />

                        {/* Facebook Bubble */}
                        <a href="#" className="w-8 h-8 rounded-full bg-[#1877f2] hover:scale-125 active:scale-95 transition-all flex items-center justify-center text-white shadow-md z-10 animate-custom-float" target="_blank">
                            <FacebookIcon className="w-4 h-4" />
                        </a>

                        {/* X (Twitter) Bubble */}
                        <a href="#" className="w-8 h-8 rounded-full bg-black hover:scale-125 active:scale-95 transition-all flex items-center justify-center text-white shadow-md z-10 animate-custom-float-delayed" target="_blank">
                            <TwitterIcon className="w-3.5 h-3.5" />
                        </a>

                        {/* YouTube Bubble */}
                        <a href="#" className="w-8 h-8 rounded-full bg-[#ff0000] hover:scale-125 active:scale-95 transition-all flex items-center justify-center text-white shadow-md z-10 animate-custom-float" target="_blank">
                            <YoutubeIcon className="w-4 h-4" />
                        </a>

                        {/* LinkedIn Bubble */}
                        <a href="#" className="w-8 h-8 rounded-full bg-[#0077b5] hover:scale-125 active:scale-95 transition-all flex items-center justify-center text-white shadow-md z-10 animate-custom-float-delayed" target="_blank">
                            <LinkedinIcon className="w-4 h-4" />
                        </a>
                    </div>

                </div>

            </div>
        </section>
    )
}