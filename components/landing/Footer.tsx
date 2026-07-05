// @ts-nocheck
"use client"

import * as React from "react"
import { ChevronRight, ArrowUp, Mail, Phone, MapPin } from "lucide-react"
import Image from "next/image"

// Minimal flat social icons matching the image style
const XIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
)

const YoutubeIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
)

const FacebookIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
)

const InstagramIcon = ({ className, strokeWidth = 2 }: { className?: string, strokeWidth?: number }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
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
            {/* MODERN FOOTER SECTION */}
            <div className="w-full bg-gradient-to-b from-[#18478f] to-[#0f3468] text-white py-12 px-6 md:px-12 lg:px-16 relative">
                <div className="max-w-7xl mx-auto">
                    {/* Top Section - Grid Layout */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">

                        {/* Column 1: About/Contact Info */}
                        <div className="md:col-span-4 space-y-4">
                            <h3 className="text-sm font-bold tracking-wider uppercase text-blue-200">About Us</h3>
                            <p className="text-sm text-blue-100/80 leading-relaxed">
                                Department of Telecommunications, Ministry of Communications, Government of India.
                            </p>
                            <div className="space-y-2 pt-2">
                                <div className="flex items-center gap-2 text-sm text-blue-100/70 hover:text-white transition-colors cursor-pointer">
                                    <MapPin className="w-4 h-4 text-blue-300 flex-shrink-0" />
                                    <span>New Delhi, India</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-blue-100/70 hover:text-white transition-colors cursor-pointer">
                                    <Phone className="w-4 h-4 text-blue-300 flex-shrink-0" />
                                    <span>+91 11 1234 5678</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-blue-100/70 hover:text-white transition-colors cursor-pointer">
                                    <Mail className="w-4 h-4 text-blue-300 flex-shrink-0" />
                                    <span>info@dot.gov.in</span>
                                </div>
                            </div>
                        </div>

                        {/* Column 2: Useful Links */}
                        <div className="md:col-span-4 space-y-4">
                            <h3 className="text-sm font-bold tracking-wider uppercase text-blue-200">Quick Links</h3>
                            <div className="grid grid-cols-2 gap-y-2.5 gap-x-4">
                                {['Archives', 'Website Policies', 'Related Links', 'Sitemap', 'Help', 'Contact Us'].map((link) => (
                                    <div
                                        key={link}
                                        className="flex items-center gap-1.5 text-sm text-blue-100/70 hover:text-white cursor-pointer transition-all duration-200 group"
                                    >
                                        <ChevronRight className="w-3 h-3 text-blue-300 group-hover:translate-x-0.5 transition-transform" />
                                        <span className="group-hover:translate-x-0.5 transition-transform">{link}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Column 3: Social & Updates */}
                        <div className="md:col-span-4 space-y-6">
                            <div className="space-y-3">
                                <h4 className="text-sm font-bold tracking-wider uppercase text-blue-200">Connect With Us</h4>
                                <div className="flex items-center gap-4">
                                    <div className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-110">
                                        <XIcon className="w-4.5 h-4.5 text-white" />
                                    </div>
                                    <div className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-110">
                                        <YoutubeIcon className="w-5 h-5 text-white" />
                                    </div>
                                    <div className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-110">
                                        <FacebookIcon className="w-4.5 h-4.5 text-white" />
                                    </div>
                                    <div className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-110">
                                        <InstagramIcon className="w-4.5 h-4.5 text-white" strokeWidth={1.8} />
                                    </div>
                                </div>
                                <p className="text-xs text-blue-200/70">Subscribe for latest updates</p>
                            </div>

                            {/* Government Badges */}
                            <div className="flex items-center gap-3 flex-wrap">
                                <div className="relative h-8 w-24 bg-white/95 rounded-md px-1 flex items-center justify-center border border-white/20 cursor-pointer transition-all hover:scale-105 hover:shadow-lg">
                                    <Image
                                        src="/my_govt.webp"
                                        alt="MyGov Portal"
                                        fill
                                        sizes="(max-width: 96px) 100vw, 96px"
                                        className="object-contain p-1"
                                        priority
                                    />
                                </div>
                                <div className="relative h-8 w-24 bg-white/95 rounded-md px-1 flex items-center justify-center border border-white/20 cursor-pointer transition-all hover:scale-105 hover:shadow-lg">
                                    <Image
                                        src="/india_gov.svg"
                                        alt="National Portal of India"
                                        fill
                                        sizes="(max-width: 96px) 100vw, 96px"
                                        className="object-contain p-1"
                                        priority
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Bar */}
                    <div className="mt-10 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-xs text-blue-200/60">
                            Copyright© 2014-2026 DBN Department of Telecommunications, India
                        </p>

                    </div>
                </div>

                {/* Scroll to Top Button - Floating */}
                <button
                    onClick={scrollToTop}
                    className="absolute bottom-5 right-6 md:right-12 w-10 h-10 rounded-full bg-white hover:bg-blue-50 text-[#18478f] flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl cursor-pointer hover:scale-110 group"
                    aria-label="Scroll to top"
                >
                    <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" strokeWidth={2.5} />
                </button>
            </div>

            {/* Hide scrollbars for cleaner horizontal sliding tabs */}
            <style jsx global>{`
                .no-scrollbar::-webkit-scrollbar { display: none; }
                .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
            `}</style>
        </footer>
    )
}
