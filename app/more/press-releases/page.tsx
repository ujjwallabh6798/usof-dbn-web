"use client";

import * as React from "react";
import Link from "next/link";
import NextImage from "next/image";
import { Download, Search, Calendar, FileText, ArrowRight } from "lucide-react";

const Image = NextImage as any;

/* ══════════════════════════════════════════════════════════════════════
   DESIGN TOKENS — Synchronized with Core Schemes Framework Style
   ══════════════════════════════════════════════════════════════════════ */
const T = {
  primary: "#18478F",       // Brand Primary Blue
  navActive: "#0B3A82",     // Deep Active Accent Blue
  primaryLt: "#EBF2FF",     // Subtle Cool Blue Background Tint
  key: "#0A2240",           // Premium Dark Key background for Top Hero
  saffron: "#F06200",       // Vibrant Accent Saffron
  white: "#FFFFFF",
  border: "#E4E7EC",
  radiusCard: 12,
};

/* ══════════════════════════════════════════════════════════════════════
   PRESS RELEASES REPOSITORY DATA STREAM
   ══════════════════════════════════════════════════════════════════════ */
const PRESS_RELEASES = [
  { id: 1, date: "29 November 2023", title: "Amendment of Agreement No.30-164/2018-USOF-LWE-II- Implementation Pt (3) dated 28-09-2021", url: "https://usof.gov.in/assets/pressrelease/1701674075_19f223f3d853bb5ab313.pdf", size: "93.34 KB" },
  { id: 2, date: "29 November 2023", title: "Amendment of Agreement No.30-164/2018-USOF-LWE-II- Implementation Pt (3) dated 01-10-2021", url: "https://usof.gov.in/assets/pressrelease/1701674628_43b8a018efc57405cb15.pdf", size: "92.54 KB" },
  { id: 3, date: "31 August 2023", title: "Amendment in Agreement no. USOF/Aspirational Districts/Raj/2020 dated 22-03-2021", url: "https://usof.gov.in/assets/pressrelease/1701674279_28f4569b9b50e8d61bcb.pdf", size: "135.7 KB" },
  { id: 4, date: "31 August 2023", title: "Amendment in Agreement No. USOF/Aspirational Districts/MP&UP/2020 dated 17-03-2021", url: "https://usof.gov.in/assets/pressrelease/1701674390_a9b5b89f46bc494c3712.pdf", size: "111.52 KB" },
  { id: 5, date: "31 August 2023", title: "Amendment in Agreement no. USOF/Aspirational Districts/Bihar/2020 dated 22-03-2021", url: "https://usof.gov.in/assets/pressrelease/1701674522_61882739c31c42b4fb31.pdf", size: "94.84 KB" },
  { id: 6, date: "25 August 2023", title: "Amendment of Agreement No.30-252-5/2020-USOF Dated 01.11.2021", url: "https://usof.gov.in/assets/pressrelease/1701674697_c5a6811dbb2d4c59b7ab.pdf", size: "88.04 KB" },
  { id: 7, date: "23 September 2022", title: "Scheme for Special Assistance to States for Capital Investment for 2022-23", url: "https://usof.gov.in/assets/pressrelease/1664433511_a53db35fc49e41d870ce.pdf", size: "97.5 KB" },
  { id: 8, date: "15 September 2022", title: "More reforms in Telecom Sector in offing but the industry too will have to do its bit and reciprocate by improving quality of services – Shri Ashwini Vaishnaw", url: "https://usof.gov.in/assets/pressrelease/1664433545_20f5dd271385d88b691.pdf", size: "467.1 KB" },
  { id: 9, date: "15 September 2022", title: "Departmental Officers must ensure connectivity to every household in the country and improve the quality of coverage - Shri Ashwini Vaishnaw", url: "https://usof.gov.in/assets/pressrelease/1664433577_eeab49fdd186115e7dea.pdf", size: "283.5 KB" },
  { id: 10, date: "08 August 2022", title: "Government offers use of Indigenous 5G Test Bed free of cost to Indian Government recognized start-ups and MSMEs for the next six months upto Jan, 2023", url: "https://usof.gov.in/assets/pressrelease/1664433453_9d419ac2d7f96ac2e381.pdf", size: "445.01 KB" },
  { id: 11, date: "05 August 2022", title: "Department of Telecommunications issues Public Advisory on frauds related to installation of Mobile Tower", url: "https://usof.gov.in/assets/pressrelease/1664433267_1186d80cffc0baf06196.pdf", size: "177.13 KB" },
  { id: 12, date: "03 August 2022", title: "4G, 5G and E-Band Spectrum", url: "https://usof.gov.in/assets/pressrelease/1664433199_abb36861053bd5f00a7d.pdf", size: "278.38 KB" },
  { id: 13, date: "03 August 2022", title: "High Speed Internet", url: "https://usof.gov.in/assets/pressrelease/1664433302_1bf1208d1cd10b2b8a55.pdf", size: "224.64 KB" },
  { id: 14, date: "03 August 2022", title: "Rural Fibre Network", url: "https://usof.gov.in/assets/pressrelease/1664433346_1e83293fb5fd625d85b0.pdf", size: "146.56 KB" },
  { id: 15, date: "27 July 2022", title: "Affordable Broadband and Mobile Service", url: "https://usof.gov.in/assets/pressrelease/1664432657_cafed438dd4277eed940.pdf", size: "158.36 KB" },
  { id: 16, date: "27 July 2022", title: "5G Networks", url: "https://usof.gov.in/assets/pressrelease/1664432840_1f053f2e540ff5150414.pdf", size: "129.99 KB" },
  { id: 17, date: "22 July 2022", title: "Progress of National Broadband Mission", url: "https://usof.gov.in/assets/pressrelease/1664432960_5611d5e7edf8833a33b6.pdf", size: "533.31 KB" },
  { id: 18, date: "22 July 2022", title: "Inspection Protocols of Fibre Cables under Bharatnet", url: "https://usof.gov.in/assets/pressrelease/1664433151_ac26ba40ecf283016754.pdf", size: "275.94 KB" },
  { id: 19, date: "20 July 2022", title: "Digital outreach across the Country", url: "https://usof.gov.in/assets/pressrelease/1664432690_50fef9f16d92c2a4b6df.pdf", size: "330.42 KB" },
  { id: 20, date: "20 July 2022", title: "Spending on Bharat Net Project", url: "https://usof.gov.in/assets/pressrelease/1664432734_3cd80fd52b180eef8282.pdf", size: "255.26 KB" },
  { id: 21, date: "20 July 2022", title: "Setting up of Mobile Towers", url: "https://usof.gov.in/assets/pressrelease/1664432791_ee17183f980355484655.pdf", size: "369.58 KB" },
  { id: 22, date: "20 July 2022", title: "Setting up of Mobile Towers", url: "https://usof.gov.in/assets/pressrelease/1664432794_081068d873154081b41d.pdf", size: "369.58 KB" },
  { id: 23, date: "06 April 2022", title: "Cell Phone Towers", url: "https://usof.gov.in/assets/pressrelease/1664432250_c60ef867aab9d22bdce0.pdf", size: "363.16 KB" },
  { id: 24, date: "06 April 2022", title: "Reform in Telecom Sector", url: "https://usof.gov.in/assets/pressrelease/1664432358_644852d1e991fd6165da.pdf", size: "262.81 KB" },
  { id: 25, date: "06 April 2022", title: "Number of Telecom Service Providers", url: "https://usof.gov.in/assets/pressrelease/1664432460_23711dc5f72d3f439708.pdf", size: "197.27 KB" },
  { id: 26, date: "01 April 2022", title: "Villages with Internet Facility", url: "https://usof.gov.in/assets/pressrelease/1664432387_2c6e711fd83f8d224c71.pdf", size: "116.52 KB" },
  { id: 27, date: "01 April 2022", title: "Security of Wi-Fi Connections in Public Places", url: "https://usof.gov.in/assets/pressrelease/1664432423_fce4ff4ccc25c967c905.pdf", size: "183.75 KB" },
  { id: 28, date: "01 April 2022", title: "Revival of BSNL and MTNL", url: "https://usof.gov.in/assets/pressrelease/1664432502_28d174c2817a01a0d9c4.pdf", size: "123.48 KB" },
  { id: 29, date: "30 March 2022", title: "Policy for Mobile Tower Installation", url: "https://usof.gov.in/assets/pressrelease/1664432313_96e02d5641b9bcafc145.pdf", size: "296.48 KB" },
  { id: 30, date: "23 March 2022", title: "Optical Fibre Network Connectivity", url: "https://usof.gov.in/assets/pressrelease/1664432296_ebf9206930d50339db01.pdf", size: "243.92 KB" },
  { id: 31, date: "23 February 2022", title: "will not only provide facilities in the villages but will also create a big pool of skilled youth in the villages, PM Narendra Modi", url: "https://usof.gov.in/assets/pressrelease/1664431840_f042b80d128084588fcb.pdf", size: "507.25 KB" },
];

export default function PressReleasesPage() {
  const [searchQuery, setSearchQuery] = React.useState("");

  const filteredReleases = PRESS_RELEASES.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.date.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col min-h-screen" style={{ background: T.white }}>
      
      {/* ── SECTION 1: PREMIUM DARK HERO BANNER ── */}
      <section className="relative w-full overflow-hidden border-b px-4 sm:px-6 lg:px-8" style={{ background: T.key, borderColor: T.border }}>
        <div className="absolute inset-0 z-0">
          <Image src="/bg-1.png" alt="" fill priority className="object-cover opacity-40" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(10,34,64,0.97) 0%, rgba(10,34,64,0.90) 45%, rgba(10,34,64,0.75) 100%)" }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto lg:px-10 pt-8 pb-14 md:pt-10 md:pb-16">
          <div className="mb-8">
            <nav aria-label="breadcrumb" className="flex items-center gap-2 text-[13px]">
              <Link href="/" className="text-white/75 hover:text-white transition-colors underline-offset-2 hover:underline">Home</Link>
              <span className="text-white/40 select-none">/</span>
              <span className="text-white/75">More</span>
              <span className="text-white/40 select-none">/</span>
              <span className="text-white font-medium">Press Releases</span>
            </nav>
          </div>

          <div className="max-w-3xl">
            <h1 className="text-[34px] font-bold text-white tracking-tight leading-[1.15]">Press Releases</h1>
            <div className="w-16 h-1 my-5" style={{ background: T.saffron, borderRadius: 1 }} />
            <p className="text-base md:text-lg text-white/80 leading-relaxed max-w-2xl">
              Official media announcements, policy reforms, and milestone notifications issued by the Department of Telecommunications regarding DBN.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: CENTRAL NEWS ENGINE ── */}
      <main className="w-full py-12 px-4 sm:px-6 lg:px-8 bg-gray-50/50 flex-1">
        <div className="max-w-7xl mx-auto lg:px-10 space-y-6">
          
          {/* INTERACTIVE FILTERS CONTROLLER */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 border border-gray-200 shadow-sm rounded-xl">
            <div>
              <h2 className="text-xs font-black text-gray-400 tracking-widest uppercase">Media Communications Logs</h2>
              <p className="text-xs text-gray-500 font-medium mt-0.5">Total Records Available: {filteredReleases.length}</p>
            </div>
            
            {/* Live Search Field Input */}
            <div className="relative w-full sm:w-80">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search releases by title or date..."
                className="w-full pl-9 pr-4 py-2 text-xs font-medium bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:bg-white focus:ring-1 text-gray-800 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* CHRONOLOGICAL LIST CONTAINER */}
          <div className="bg-white border border-gray-200 shadow-xs overflow-hidden rounded-xl divide-y divide-gray-100">
            {filteredReleases.length > 0 ? (
              filteredReleases.map((release, idx) => (
                <div 
                  key={release.id} 
                  className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-gray-50/40 transition-colors group"
                >
                  <div className="flex items-start gap-4">
                    {/* Index Counter Shell */}
                    <span className="text-xs font-black text-gray-300 w-6 pt-1 text-center group-hover:text-blue-600 transition-colors">
                      {String(idx + 1).padStart(2, "0")}
                    </span>

                    {/* Meta Payload Core */}
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-amber-600">
                        <Calendar size={13} className="text-amber-500 shrink-0" />
                        <span>{release.date}</span>
                      </div>
                      <h3 className="text-sm font-bold text-gray-800 leading-snug group-hover:text-blue-900 transition-colors antialiased">
                        {release.title}
                      </h3>
                    </div>
                  </div>

                  {/* Actions Coupon Trigger */}
                  <div className="flex items-center gap-3 shrink-0 self-end sm:self-center w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 border-gray-100 pt-3 sm:pt-0">
                    <span className="text-[10px] font-black text-gray-400 bg-gray-100 border border-gray-200 px-2 py-0.5 rounded-sm">
                      {release.size}
                    </span>
                    <a
                      href={release.url}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:text-white border border-blue-200 hover:border-blue-700 hover:bg-blue-700 px-3.5 py-1.5 rounded transition-all shadow-3xs"
                    >
                      <Download size={13} />
                      Download
                    </a>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-16 text-center text-sm font-semibold text-gray-400 bg-white">
                No official press releases match your search constraints.
              </div>
            )}
          </div>

        </div>
      </main>
    </div>
  );
}