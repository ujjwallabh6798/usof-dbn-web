// @ts-nocheck
"use client";

import * as React from "react";
import NextImage from "next/image";
import { Quote, ExternalLink } from "lucide-react";

const Image = NextImage as any;

export default function PmQuote() {
  return (
    <section 
      className="w-full section-white py-8 border-b border-gray-100"
      aria-label="Prime Minister's Message"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Card Frame (Strict 6px Border Radius Compliance) */}
        <div 
          className="relative w-full flex flex-col md:flex-row items-center gap-6 md:gap-10 p-6 md:p-8 rounded-md border border-gray-200/60 shadow-xs"
          style={{ backgroundColor: "var(--dbim-blue-50)" }}
        >
          
          {/* Left Side: Perfectly Centered Circular Avatar Profile */}
          <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden bg-white shadow-md border border-gray-100 shrink-0">
            <Image
              src="/modi.jpg" 
              alt="Hon'ble Prime Minister of India, Shri Narendra Modi"
              fill
              className="object-cover object-top scale-105"
              priority
            />
          </div>

          {/* Right Side: Message Content Layout */}
          <div className="flex-1 flex flex-col justify-between min-w-0 w-full space-y-4">
            
            {/* Quote Body Box */}
            <div className="relative space-y-3">
              {/* Subtle Blue Quote Iconography */}
              <Quote 
                className="w-8 h-8 md:w-10 md:h-10 text-[#18478F] opacity-90 select-none rotate-180" 
                aria-hidden="true" 
              />
              
              <blockquote className="text-base md:text-lg font-semibold leading-relaxed tracking-wide text-gray-800">
                "Across the entire ecosystem of mobile, telecommunications, electronics, and technology, wherever there are global challenges, India has the opportunity to provide solutions to the world."
              </blockquote>
            </div>

            {/* Bottom Meta & Action Area */}
            <div className="pt-3 border-t border-gray-300/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              
              {/* Event Source & Standardized Date Stamps */}
              <div className="space-y-0.5">
                <div className="text-xs font-extrabold uppercase tracking-wider text-gray-600">
                  Economic Times
                </div>
                <time 
                  dateTime="2025-10-08" 
                  className="text-xs font-semibold text-gray-500"
                >
                  08 October 2025
                </time>
              </div>

              {/* DBIM Compliant Title Case Action Button (Strict 4px Radius & 44px Height) */}
              <a
                href="https://pmindia.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-[#18478F] border border-[#D0D5DD] font-bold text-xs tracking-wider h-11 px-5 rounded-[4px] shadow-xs transition duration-150 outline-none focus-visible:ring-4 focus-visible:ring-[#FFC107] no-underline shrink-0"
              >
                <ExternalLink size={14} className="text-[#18478F]" />
                <span>View Event</span>
              </a>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}