"use client";

import * as React from "react";
import Link from "next/link";
import NextImage from "next/image";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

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
  focus: "#FFC107",
  white: "#FFFFFF",
  border: "#E4E7EC",
  radiusCard: 12,
};

export default function FundDashboardPage() {
  
  /* ══════════════════════════════════════════════════════════════════════
     HIGHCHARTS CONFIGURATIONS (Amended BharatNet & Mobile Tower Ecosystems)
     ══════════════════════════════════════════════════════════════════════ */
  
  // 1. Gram Panchayats Upgraded Area Chart
  const gpOptions: Highcharts.Options = {
    chart: { type: "area", height: 240, backgroundColor: "transparent" },
    title: { text: "" },
    credits: { enabled: false },
    xAxis: { categories: ["Apr-26", "May-26", "Jun-26"], lineWidth: 0, tickLength: 0 },
    yAxis: { title: { text: "" }, labels: { enabled: false }, gridLineWidth: 0 },
    legend: { enabled: false },
    tooltip: { shared: true, valueDecimals: 0 },
    plotOptions: {
      area: {
        dataLabels: { enabled: true, format: "{point.y:,.0f}" },
        marker: { enabled: true, fillColor: T.primary, radius: 4 },
        color: {
          linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
          stops: [
            [0, "rgba(24, 71, 143, 0.25)"], // Primary Blue Alpha
            [0.9, "rgba(255, 255, 255, 0.05)"]
          ]
        }
      }
    },
    series: [{ name: "GPs Upgraded", data: [10302, 12023, 13494], color: T.primary }] as any
  };

  // 2. OFC Laid Column Chart
  const ofcOptions: Highcharts.Options = {
    chart: { type: "column", height: 240, backgroundColor: "transparent" },
    title: { text: "" },
    credits: { enabled: false },
    xAxis: { categories: ["Apr-26", "May-26", "Jun-26"], lineWidth: 0, tickLength: 0 },
    yAxis: { title: { text: "" }, labels: { enabled: false }, gridLineWidth: 0 },
    legend: { enabled: false },
    tooltip: { shared: true },
    plotOptions: {
      column: {
        borderWidth: 0,
        borderRadius: 6,
        dataLabels: { enabled: true, format: "{point.y:,.0f}" },
        color: {
          linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
          stops: [
            [0, T.navActive],
            [1, "rgba(11, 58, 130, 0.7)"]
          ]
        }
      }
    },
    series: [{ name: "OFC Laid (KM)", data: [33620, 38939, 43907] }] as any
  };

  // 3. Net FTTH Connections Area Chart
  const ftthOptions: Highcharts.Options = {
    chart: { type: "area", height: 240, backgroundColor: "transparent" },
    title: { text: "" },
    credits: { enabled: false },
    xAxis: { categories: ["Apr-26", "May-26", "Jun-26"], lineWidth: 0, tickLength: 0 },
    yAxis: { title: { text: "" }, labels: { enabled: false }, gridLineWidth: 0 },
    legend: { enabled: false },
    tooltip: { shared: true },
    plotOptions: {
      area: {
        dataLabels: { enabled: true, format: "{point.y:,.0f}" },
        marker: { enabled: true, fillColor: T.navActive, radius: 4 },
        color: {
          linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
          stops: [
            [0, "rgba(11, 58, 130, 0.2)"],
            [0.9, "rgba(255, 255, 255, 0.02)"]
          ]
        }
      }
    },
    series: [{ name: "FTTH Connections", data: [209234, 222877, 241906], color: T.navActive }] as any
  };

  // 4. Data Consumption Column Chart
  const consumptionOptions: Highcharts.Options = {
    chart: { type: "column", height: 240, backgroundColor: "transparent" },
    title: { text: "" },
    credits: { enabled: false },
    xAxis: { categories: ["Mar-26", "Apr-26", "May-26"], lineWidth: 0, tickLength: 0 },
    yAxis: { title: { text: "" }, labels: { enabled: false }, gridLineWidth: 0 },
    legend: { enabled: false },
    tooltip: { shared: true },
    plotOptions: {
      column: {
        borderWidth: 0,
        borderRadius: 6,
        dataLabels: { enabled: true, format: "{point.y:,.0f}" },
        color: {
          linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
          stops: [
            [0, T.saffron],
            [1, "rgba(240, 98, 0, 0.6)"]
          ]
        }
      }
    },
    series: [{ name: "Data Consumed (TB)", data: [185950, 202076, 209310] }] as any
  };

  // 5. Towers Commissioned Area Chart
  const towerOptions: Highcharts.Options = {
    chart: { type: "area", height: 240, backgroundColor: "transparent" },
    title: { text: "" },
    credits: { enabled: false },
    xAxis: { categories: ["Mar-24", "Mar-25", "Mar-26"], lineWidth: 0, tickLength: 0 },
    yAxis: { title: { text: "" }, labels: { enabled: false }, gridLineWidth: 0 },
    legend: { enabled: false },
    tooltip: { shared: true },
    plotOptions: {
      area: {
        dataLabels: { enabled: true, format: "{point.y:,.0f}" },
        marker: { enabled: true, fillColor: T.primary, radius: 4 },
        color: {
          linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
          stops: [
            [0, "rgba(24, 71, 143, 0.25)"],
            [0.9, "rgba(255, 255, 255, 0.02)"]
          ]
        }
      }
    },
    series: [{ name: "Towers Standing", data: [5318, 18309, 24251], color: T.primary }] as any
  };

  // 6. Villages Covered Column Chart
  const villageOptions: Highcharts.Options = {
    chart: { type: "column", height: 240, backgroundColor: "transparent" },
    title: { text: "" },
    credits: { enabled: false },
    xAxis: { categories: ["Mar-24", "Mar-25", "Mar-26"], lineWidth: 0, tickLength: 0 },
    yAxis: { title: { text: "" }, labels: { enabled: false }, gridLineWidth: 0 },
    legend: { enabled: false },
    tooltip: { shared: true },
    plotOptions: {
      column: {
        borderWidth: 0,
        borderRadius: 6,
        dataLabels: { enabled: true, format: "{point.y:,.0f}" },
        color: {
          linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
          stops: [
            [0, T.navActive],
            [1, "rgba(11, 58, 130, 0.6)"]
          ]
        }
      }
    },
    series: [{ name: "Villages Active", data: [6986, 24682, 34061] }] as any
  };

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
              <span className="text-white font-medium">Dashboard</span>
            </nav>
          </div>

          <div className="max-w-3xl">
            <h1 className="text-[34px] font-bold text-white tracking-tight leading-[1.15]">Ecosystem Dashboard</h1>
            <div className="w-16 h-1 my-5" style={{ background: T.saffron, borderRadius: 1 }} />
            <p className="text-base md:text-lg text-white/80 leading-relaxed max-w-2xl">
              Real-time operational metrics, infrastructure deployments, bandwidth leasing stats, and data analytics streams across all active portfolios.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: LIVE METRICS WORKSPACE ── */}
      <main className="w-full py-12 px-4 sm:px-6 lg:px-8 bg-gray-50/50 flex-1">
        <div className="max-w-7xl mx-auto lg:px-10 space-y-12">

          {/* 🌐 AMENDED BHARATNET PROGRAM SECTION */}
          <section className="space-y-6">
            <div className="flex items-center gap-3 border-b border-gray-200 pb-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg shadow-sm" style={{ background: T.primaryLt, color: T.primary }}>🌐</div>
              <div>
                <h2 className="text-lg font-bold tracking-tight text-gray-900 uppercase">Amended BharatNet Program (ABP)</h2>
                <p className="text-xs text-gray-500 font-medium">Core Broadband Ingestion Pipeline</p>
              </div>
            </div>

            {/* Metric Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-white p-5 border border-gray-200 shadow-sm relative overflow-hidden transition-all hover:-translate-y-1" style={{ borderRadius: T.radiusCard }}>
                <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: T.primary }} />
                <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Gram Panchayats Upgraded</div>
                <div className="text-2xl font-bold" style={{ color: T.primary }}>13,494 <span className="text-[10px] text-gray-400 font-normal">as on 30 Jun-26</span></div>
                <div className="text-xs font-semibold mt-2 flex items-center gap-1" style={{ color: T.saffron }}>↑ 1,471 in Jun-26</div>
              </div>

              <div className="bg-white p-5 border border-gray-200 shadow-sm relative overflow-hidden transition-all hover:-translate-y-1" style={{ borderRadius: T.radiusCard }}>
                <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: T.navActive }} />
                <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">OFC Laid (KM)</div>
                <div className="text-2xl font-bold" style={{ color: T.navActive }}>43,907 <span className="text-[10px] text-gray-400 font-normal">as on 30 Jun-26</span></div>
                <div className="text-xs font-semibold mt-2 flex items-center gap-1" style={{ color: T.saffron }}>↑ 4,968 in Jun-26</div>
              </div>

              <div className="bg-white p-5 border border-gray-200 shadow-sm relative overflow-hidden transition-all hover:-translate-y-1" style={{ borderRadius: T.radiusCard }}>
                <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: T.primary }} />
                <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Net FTTH Connections</div>
                <div className="text-2xl font-bold" style={{ color: T.primary }}>2,41,906 <span className="text-[10px] text-gray-400 font-normal">as on 30 Jun-26</span></div>
                <div className="text-xs font-semibold mt-2 flex items-center gap-1" style={{ color: T.saffron }}>↑ 19,029 in Jun-26</div>
              </div>

              <div className="bg-white p-5 border border-gray-200 shadow-sm relative overflow-hidden transition-all hover:-translate-y-1" style={{ borderRadius: T.radiusCard }}>
                <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: T.saffron }} />
                <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Monthly Data Consumption</div>
                <div className="text-2xl font-bold" style={{ color: T.saffron }}>2,09,310 <span className="text-[10px] text-gray-400 font-normal">TB (May-26)</span></div>
                <div className="text-xs font-semibold mt-2 flex items-center gap-1" style={{ color: T.primary }}>↑ 7,234 in May-26</div>
              </div>
            </div>

            {/* Charts Workspace Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white p-5 border border-gray-200 shadow-sm" style={{ borderRadius: T.radiusCard }}>
                <h4 className="text-sm font-bold text-gray-500 mb-4" style={{ color: T.key }}>Gram Panchayats Upgraded Trends</h4>
                <HighchartsReact highcharts={Highcharts} options={gpOptions} />
              </div>
              <div className="bg-white p-5 border border-gray-200 shadow-sm" style={{ borderRadius: T.radiusCard }}>
                <h4 className="text-sm font-bold text-gray-500 mb-4" style={{ color: T.key }}>OFC Laid Metrics (Km)</h4>
                <HighchartsReact highcharts={Highcharts} options={ofcOptions} />
              </div>
              <div className="bg-white p-5 border border-gray-200 shadow-sm" style={{ borderRadius: T.radiusCard }}>
                <h4 className="text-sm font-bold text-gray-500 mb-4" style={{ color: T.key }}>Net Active FTTH Provisions</h4>
                <HighchartsReact highcharts={Highcharts} options={ftthOptions} />
              </div>
              <div className="bg-white p-5 border border-gray-200 shadow-sm" style={{ borderRadius: T.radiusCard }}>
                <h4 className="text-sm font-bold text-gray-500 mb-4" style={{ color: T.key }}>Data Volume Statistics (TB)</h4>
                <HighchartsReact highcharts={Highcharts} options={consumptionOptions} />
              </div>
            </div>
          </section>

          {/* 📶 MOBILE TOWER INFRASTRUCTURE SECTION */}
          <section className="space-y-6">
            <div className="flex items-center gap-3 border-b border-gray-200 pb-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg shadow-sm" style={{ background: T.primaryLt, color: T.primary }}>📶</div>
              <div>
                <h2 className="text-lg font-bold tracking-tight text-gray-900 uppercase">Mobile Tower Portfolio</h2>
                <p className="text-xs text-gray-500 font-medium">Critical Border &amp; Extreme Terrain Cellular Coverage</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="bg-white p-5 border border-gray-200 shadow-sm relative overflow-hidden transition-all hover:-translate-y-1" style={{ borderRadius: T.radiusCard }}>
                <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: T.primary }} />
                <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Total Towers Commissioned</div>
                <div className="text-2xl font-bold" style={{ color: T.primary }}>24,486 <span className="text-[10px] text-gray-400 font-normal">as on 31 May-26</span></div>
                <div className="text-xs font-semibold mt-2" style={{ color: T.saffron }}>↑ 148 in May-26</div>
              </div>

              <div className="bg-white p-5 border border-gray-200 shadow-sm relative overflow-hidden transition-all hover:-translate-y-1" style={{ borderRadius: T.radiusCard }}>
                <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: T.navActive }} />
                <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Total Villages Covered</div>
                <div className="text-2xl font-bold" style={{ color: T.navActive }}>34,406 <span className="text-[10px] text-gray-400 font-normal">as on 31 May-26</span></div>
                <div className="text-xs font-semibold mt-2" style={{ color: T.saffron }}>↑ 218 in May-26</div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white p-5 border border-gray-200 shadow-sm" style={{ borderRadius: T.radiusCard }}>
                <h4 className="text-sm font-bold text-gray-500 mb-4" style={{ color: T.key }}>Towers Standing Stream Overview</h4>
                <HighchartsReact highcharts={Highcharts} options={towerOptions} />
              </div>
              <div className="bg-white p-5 border border-gray-200 shadow-sm" style={{ borderRadius: T.radiusCard }}>
                <h4 className="text-sm font-bold text-gray-500 mb-4" style={{ color: T.key }}>Aggregated Village Cellular Footprint</h4>
                <HighchartsReact highcharts={Highcharts} options={villageOptions} />
              </div>
            </div>
          </section>

          {/* 🌊 SUBMARINE OPTICAL FIBER NETWORK SECTION */}
          <section className="space-y-6">
            <div className="flex items-center gap-3 border-b border-gray-200 pb-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg shadow-sm" style={{ background: T.primaryLt, color: T.primary }}>🌊</div>
              <div>
                <h2 className="text-lg font-bold tracking-tight text-gray-900 uppercase">Submarine OFC Framework</h2>
                <p className="text-xs text-gray-500 font-medium">Deep-Sea Strategic Lifeline Connections</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Card 1: Andaman & Nicobar */}
              <div className="bg-white p-6 border border-gray-200 shadow-sm relative overflow-hidden flex flex-col justify-between" style={{ borderRadius: T.radiusCard }}>
                <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: T.saffron }} />
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-bold text-gray-900 text-base">Chennai – A&amp;N Island Project</h3>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-sm border" style={{ backgroundColor: T.primaryLt, borderColor: T.primary, color: T.primary }}>Cost: INR 1,224 Cr</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 my-6">
                    <div className="bg-gray-50 border p-4 text-center rounded-lg">
                      <span className="text-2xl font-black block" style={{ color: T.saffron }}>8</span>
                      <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Islands Hooked</span>
                    </div>
                    <div className="bg-gray-50 border p-4 text-center rounded-lg">
                      <span className="text-2xl font-black block" style={{ color: T.saffron }}>2,312</span>
                      <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Cable Laid (KM)</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-bold text-gray-500 mb-1">
                    <span>Project Operational Status</span>
                    <span style={{ color: T.primary }}>100% Complete</span>
                  </div>
                  <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: "100%", background: `linear-gradient(90deg, ${T.saffron}, #FF8C42)` }} />
                  </div>
                </div>
              </div>

              {/* Card 2: Lakshadweep */}
              <div className="bg-white p-6 border border-gray-200 shadow-sm relative overflow-hidden flex flex-col justify-between" style={{ borderRadius: T.radiusCard }}>
                <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: T.primary }} />
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-bold text-gray-900 text-base">Kochi – Lakshadweep (KLI) Project</h3>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-sm border" style={{ backgroundColor: T.primaryLt, borderColor: T.primary, color: T.primary }}>Cost: INR 1,072 Cr</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 my-6">
                    <div className="bg-gray-50 border p-4 text-center rounded-lg">
                      <span className="text-2xl font-black block" style={{ color: T.primary }}>11</span>
                      <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Islands Hooked</span>
                    </div>
                    <div className="bg-gray-50 border p-4 text-center rounded-lg">
                      <span className="text-2xl font-black block" style={{ color: T.primary }}>1,869</span>
                      <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Cable Laid (KM)</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-bold text-gray-500 mb-1">
                    <span>Project Operational Status</span>
                    <span style={{ color: T.primary }}>100% Complete</span>
                  </div>
                  <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: "100%", background: `linear-gradient(90deg, ${T.primary}, ${T.navActive})` }} />
                  </div>
                </div>
              </div>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}