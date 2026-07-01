"use client"

import * as React from "react"
import { ChevronRight, ArrowUp } from "lucide-react"
import Image from "next/image"

// Minimal flat social icons matching the image style
const XIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
)

const YoutubeIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
)

const FacebookIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
)

const InstagramIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
)

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" })
    }

   

    return (
        <footer className="w-full font-sans bg-white select-none">
            
          

            {/* 2. MAIN NAVY BLUE FOOTER SECTION */}
            <div className="w-full bg-[#18478f] text-white py-10 px-6 md:px-12 lg:px-16 relative">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-8">
                    
                    {/* LEFT CONTAINER: Useful Links & Ownership Notice */}
                    <div className="flex-1 space-y-8">
                        <div>
                            <h3 className="text-xs font-bold tracking-wider uppercase mb-5 text-slate-100">Useful Links</h3>
                            
                            {/* Exact link alignment from image_3fa2fa.png */}
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-3 gap-x-4 text-[12px] text-slate-300">
                                <div className="flex items-center gap-1.5 hover:text-white cursor-pointer transition-colors">
                                    <span className="text-[10px] font-bold text-slate-400/80">&gt;</span> <span>Archives</span>
                                </div>
                                <div className="flex items-center gap-1.5 hover:text-white cursor-pointer transition-colors">
                                    <span className="text-[10px] font-bold text-slate-400/80">&gt;</span> <span>Website Policies</span>
                                </div>
                                <div className="flex items-center gap-1.5 hover:text-white cursor-pointer transition-colors">
                                    <span className="text-[10px] font-bold text-slate-400/80">&gt;</span> <span>Related Links</span>
                                </div>
                                <div className="flex items-center gap-1.5 hover:text-white cursor-pointer transition-colors">
                                    <span className="text-[10px] font-bold text-slate-400/80">&gt;</span> <span>Sitemap</span>
                                </div>
                                <div className="flex items-center gap-1.5 hover:text-white cursor-pointer transition-colors">
                                    <span className="text-[10px] font-bold text-slate-400/80">&gt;</span> <span>Help</span>
                                </div>
                                <div className="flex items-center gap-1.5 hover:text-white cursor-pointer transition-colors">
                                    <span className="text-[10px] font-bold text-slate-400/80">&gt;</span> <span>Contact Us</span>
                                </div>
                            </div>
                        </div>

                        {/* Government Ownership Text */}
                        <p className="text-[11px] text-slate-300 leading-relaxed max-w-2xl font-light">
                            This Website belongs to Department of Telecommunications, Ministry of Communications, GoI.
                        </p>
                    </div>

                    {/* RIGHT CONTAINER: Socials, Gov Badges, Update Status */}
                    <div className="flex flex-col items-end shrink-0 self-stretch justify-between text-right gap-6">
                        
                        {/* Subscribe & Socials */}
                        <div className="space-y-3 w-full md:w-auto">
                            <h4 className="text-[11px] font-bold tracking-wider uppercase text-slate-100">Subscribe For Updates</h4>
                            <div className="flex items-center justify-end gap-3.5 text-slate-300">
                                <XIcon className="w-4 h-4 hover:text-white cursor-pointer transition-colors" />
                                <YoutubeIcon className="w-4.5 h-4.5 hover:text-white cursor-pointer transition-colors" />
                                <FacebookIcon className="w-4 h-4 hover:text-white cursor-pointer transition-colors" />
                                <InstagramIcon className="w-4 h-4 hover:text-white cursor-pointer transition-colors" />
                            </div>
                        </div>

                        {/* Government Portal Badges using local assets */}
                        <div className="flex items-center gap-3 mt-2">
                            <div className="relative h-7 w-24 bg-white rounded px-1 flex items-center justify-center border border-slate-700/30 cursor-pointer transition-opacity hover:opacity-90">
                                <Image 
                                    src="/my_govt.webp" 
                                    alt="MyGov Portal" 
                                    fill
                                    sizes="(max-width: 96px) 100vw, 96px"
                                    className="object-contain p-0.5"
                                    priority
                                />
                            </div>
                            <div className="relative h-7 w-24 bg-white rounded px-1 flex items-center justify-center border border-slate-700/30 cursor-pointer transition-opacity hover:opacity-90">
                                <Image 
                                    src="/india_gov.svg" 
                                    alt="National Portal of India" 
                                    fill
                                    sizes="(max-width: 96px) 100vw, 96px"
                                    className="object-contain p-0.5"
                                    priority
                                />
                            </div>
                        </div>

                        {/* Last Updated Timestamp */}
                        <div className="text-[10px] text-slate-400 font-light">
                            Last Updated On: <span className="font-normal text-slate-300">05.05.2025</span>
                        </div>
                    </div>

                </div>

                {/* 3. SCROLL TO TOP & WIDGET FLOATING BUTTONS */}
                <div className="absolute right-4 bottom-20 flex flex-col gap-2 items-center">
                    {/* Back to top arrow */}
                    <button 
                        onClick={scrollToTop}
                        className="w-8 h-8 rounded-full bg-[#163673] hover:bg-[#1f4b9e] text-white flex items-center justify-center transition-colors cursor-pointer shadow-md"
                        aria-label="Scroll to top"
                    >
                        <ArrowUp className="w-3.5 h-3.5 stroke-[2.5]" />
                    </button>
                    
                    {/* Bottom AI/Chat Circle representation at the extreme edge */}
                </div>
            </div>
            
            {/* Optional helper CSS to hide scrollbars for cleaner horizontal sliding tabs */}
            <style jsx global>{`
                .no-scrollbar::-webkit-scrollbar { display: none; }
                .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
            `}</style>
        </footer>
    )
}