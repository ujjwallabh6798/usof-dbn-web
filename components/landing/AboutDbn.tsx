// @ts-nocheck
"use client";

import * as React from "react";
import NextImage from "next/image";
import { Map, Users, BookOpen, TrendingUp, ArrowRight } from "lucide-react";

const Image = NextImage as any;

/* ══════════════════════════════════════════════════════════════════════
   DESIGN TOKENS — fully compliant with DBIM v3.0 & GIGW 3.0
   ══════════════════════════════════════════════════════════════════════ */
const T = {
  primary:    "#18478F",
  key:        "#0A2240",
  saffron:    "#F06200",
  focus:      "#FFC107", // DBIM Mustard Yellow Focus Ring
  text:       "#150202",
  white:      "#FFFFFF",
  border:     "#E4E7EC",
  radiusCard: 6,         // DBIM Standard max 6px for cards/containers
  radiusBtn:  4,         // DBIM Standard exactly 4px for buttons/controls
};

export default function AboutDBN() {
  return (
    <section 
      className="w-full bg-[#EBF2FF] py-14 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: "var(--dbim-blue-50)" }}
      aria-label="About Digital Bharat Nidhi"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Main Content Card Frame with Strict DBIM 6px Corners & Subtle Borders */}
        <div 
          className="w-full bg-white border border-gray-200/80 shadow-xs overflow-hidden flex flex-col lg:flex-row items-stretch min-h-[460px]"
          style={{ borderRadius: T.radiusCard }}
        >
          
          {/* Left Side: Text Matrix & Dynamic Core Pillars */}
          <div className="flex-1 p-6 sm:p-10 flex flex-col justify-between space-y-8">
            <div className="space-y-5">
              
              {/* Saffron National Accent Identity Badge — Fixed lowercase typography per audit rules */}
              <div className="flex items-center gap-2 select-none" aria-hidden="true">
                <span className="w-4 h-1 bg-[var(--dbim-saffron)] rounded-xs" />
                <span className="text-[var(--dbim-saffron)] font-bold text-xs tracking-wider">
                  About DBN
                </span>
              </div>

              {/* Document Hierarchy Heading 2 */}
              <h2 
                className="text-2xl md:text-3xl font-bold tracking-tight leading-tight"
                style={{ color: "var(--dbim-blue-500)" }}
              >
                Building an Inclusive Digital Bharat for All
              </h2>
              
              {/* Structural Layout Accent Divider */}
              <div className="w-12 h-1 bg-[var(--dbim-saffron)]" />

              {/* Balanced Text Box — Max-width bound between 550px–600px */}
              <p 
                className="text-sm leading-relaxed max-w-[580px]"
                style={{ color: "var(--dbim-text)" }}
              >
                Provision of quality and affordable mobile and digital services across the rural and 
                remote areas of the country; allowing non-discriminatory access to mobile and network 
                services along with equitable access to knowledge and information dissemination, leading 
                to a rapid socio-economic development with improved standard of living.
              </p>

              {/* DBIM Standard Primary Filled Button Layer (Height: 44px, Radius: 4px, Accessible Focus) */}
              <div className="pt-2">
                <a
                  href="/about"
                  className="inline-flex items-center justify-center gap-2 text-white font-bold text-xs tracking-wider h-11 px-6 shadow-sm transition duration-150 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 no-underline"
                  style={{ 
                    backgroundColor: "var(--dbim-blue-500)", 
                    borderRadius: T.radiusBtn,
                    outlineColor: T.focus
                  }}
                >
                  <span>Read More About DBN</span>
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>

            {/* Symmetrical Core Pillars Grid Map — Strict 6px matching radius bounds */}
            <div 
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 border border-gray-200 bg-gray-50/50"
              style={{ borderRadius: T.radiusCard }}
            >
              
              {/* Pillar 1 */}
              <div 
                className="flex flex-col items-center justify-start text-center p-3 space-y-2.5 h-full bg-white border border-gray-100 shadow-2xs"
                style={{ borderRadius: T.radiusCard }}
              >
                <div 
                  className="p-2.5 bg-gray-50/50 border border-gray-100/80 text-[var(--dbim-blue-500)]"
                  style={{ borderRadius: T.radiusBtn }}
                >
                  <Map className="w-5 h-5 stroke-[2]" />
                </div>
                <span className="text-xs font-bold leading-tight" style={{ color: "var(--dbim-text)" }}>
                  Connecting Every Corner
                </span>
              </div>

              {/* Pillar 2 */}
              <div 
                className="flex flex-col items-center justify-start text-center p-3 space-y-2.5 h-full bg-white border border-gray-100 shadow-2xs"
                style={{ borderRadius: T.radiusCard }}
              >
                <div 
                  className="p-2.5 bg-gray-50/50 border border-gray-100/80 text-[var(--dbim-blue-500)]"
                  style={{ borderRadius: T.radiusBtn }}
                >
                  <Users className="w-5 h-5 stroke-[2]" />
                </div>
                <span className="text-xs font-bold leading-tight" style={{ color: "var(--dbim-text)" }}>
                  Empowering Every Citizen
                </span>
              </div>

              {/* Pillar 3 */}
              <div 
                className="flex flex-col items-center justify-start text-center p-3 space-y-2.5 h-full bg-white border border-gray-100 shadow-2xs"
                style={{ borderRadius: T.radiusCard }}
              >
                <div 
                  className="p-2.5 bg-gray-50/50 border border-gray-100/80 text-[var(--dbim-blue-500)]"
                  style={{ borderRadius: T.radiusBtn }}
                >
                  <BookOpen className="w-5 h-5 stroke-[2]" />
                </div>
                <span className="text-xs font-bold leading-tight" style={{ color: "var(--dbim-text)" }}>
                  Enabling Knowledge Access
                </span>
              </div>

              {/* Pillar 4 */}
              <div 
                className="flex flex-col items-center justify-start text-center p-3 space-y-2.5 h-full bg-white border border-gray-100 shadow-2xs"
                style={{ borderRadius: T.radiusCard }}
              >
                <div 
                  className="p-2.5 bg-gray-50/50 border border-gray-100/80 text-[var(--dbim-blue-500)]"
                  style={{ borderRadius: T.radiusBtn }}
                >
                  <TrendingUp className="w-5 h-5 stroke-[2]" />
                </div>
                <span className="text-xs font-bold leading-tight" style={{ color: "var(--dbim-text)" }}>
                  Driving Rural Development
                </span>
              </div>

            </div>
          </div>

          {/* Right Side: Next.js Semantic Image Box with Safe Contrast Overlay */}
          <div className="lg:w-[42%] relative min-h-[280px] lg:min-h-auto overflow-hidden">
            <Image 
              src="/bg-3.png"
              alt="Rural telecom infrastructure highlighting telecommunication towers providing networks to underserved regions"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
            {/* Natural Blue/Dark blend tint wash mapping DBIM layout rules */}
            <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-transparent opacity-20 hidden lg:block" />
            <div className="absolute inset-0 bg-[#0A2240]/15 mix-blend-multiply" />
          </div>

        </div>
      </div>
    </section>
  );
}