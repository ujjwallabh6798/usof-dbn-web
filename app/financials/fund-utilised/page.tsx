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
  primary: "#18478F",
  navActive: "#0B3A82",
  primaryLt: "#EBF2FF",
  key: "#0A2240",           // Premium Dark Key background for Top Hero
  saffron: "#F06200",
  focus: "#FFC107",
  white: "#FFFFFF",
  border: "#E4E7EC",
  radiusCard: 6,
  radiusBtn: 4,
};

/* ══════════════════════════════════════════════════════════════════════
   FINANCIAL DATA SOURCE
   ══════════════════════════════════════════════════════════════════════ */
const FINANCIAL_DATA = [
  { year: "2002-03", collection: 1653.61, allocated: 300.0, disbursed: 300.0, balance: 1353.61 },
  { year: "2003-04", collection: 2143.22, allocated: 200.0, disbursed: 200.0, balance: 3296.83 },
  { year: "2004-05", collection: 3457.73, allocated: 1314.59, disbursed: 1314.59, balance: 5439.97 },
  { year: "2005-06", collection: 3215.13, allocated: 1766.85, disbursed: 1766.85, balance: 6888.25 },
  { year: "2006-07", collection: 3940.73, allocated: 1500.0, disbursed: 1500.0, balance: 9328.98 },
  { year: "2007-08", collection: 5405.80, allocated: 1290.0, disbursed: 1290.0, balance: 13444.78 },
  { year: "2008-09", collection: 5515.14, allocated: 8548.64, disbursed: 8548.64, balance: 10411.28 },
  { year: "2009-10", collection: 5778.00, allocated: 2400.0, disbursed: 2400.0, balance: 13789.28 },
  { year: "2010-11", collection: 6114.56, allocated: 3100.0, disbursed: 3100.0, balance: 16803.84 },
  { year: "2011-12", collection: 6724.10, allocated: 1687.96, disbursed: 1687.96, balance: 21839.98 },
  { year: "2012-13", collection: 6735.47, allocated: 625.0, disbursed: 625.0, balance: 27950.45 },
  { year: "2013-14", collection: 7896.39, allocated: 2163.45, disbursed: 2163.45, balance: 33683.39 },
  { year: "2014-15", collection: 7537.88, allocated: 2086.98, disbursed: 2086.98, balance: 39134.29 },
  { year: "2015-16", collection: 9835.70, allocated: 3100.0, disbursed: 3100.0, balance: 45869.99 },
  { year: "2016-17", collection: 9763.87, allocated: 7227.03, disbursed: 7227.03, balance: 48406.83 },
  { year: "2017-18", collection: 7019.26, allocated: 6998.76, disbursed: 6998.76, balance: 48427.32 },
  { year: "2018-19", collection: 6911.50, allocated: 4788.22, disbursed: 4788.22, balance: 50550.61 },
  { year: "2019-20", collection: 7961.53, allocated: 2926.0, disbursed: 2926.0, balance: 55586.14 },
  { year: "2020-21", collection: 9471.23, allocated: 7200.0, disbursed: 7200.0, balance: 57857.37 },
  { year: "2021-22", collection: 10376.23, allocated: 8300.0, disbursed: 8300.0, balance: 59933.60 },
  { year: "2022-23", collection: 12692.68, allocated: 3500.0, disbursed: 3500.0, balance: 69126.28 },
  { year: "2023-24", collection: 22722.41, allocated: 8380.5, disbursed: 8380.5, balance: 83468.20 },
  { year: "2024-25", collection: 16237.12, allocated: 8798.16, disbursed: 8798.16, balance: 90907.15 },
  { year: "2025-26*", collection: 22581.23, allocated: 6935.86, disbursed: 6935.86, balance: 106552.50 },
];

export default function FundUtilisedPage() {
  // Highcharts Options Configurations
  const chartOptions: Highcharts.Options = {
    chart: {
      type: "xy",
      backgroundColor: "transparent",
      style: {
        fontFamily: "inherit",
      },
    },
    title: {
      text: "",
    },
    exporting: {
      enabled: false,
    },
    credits: {
      enabled: false,
    },
    xAxis: [
      {
        categories: FINANCIAL_DATA.map((d) => d.year),
        crosshair: true,
        labels: {
          style: {
            fontSize: "11px",
            color: "#4A5568",
            fontWeight: "500",
          },
        },
      },
    ],
    yAxis: [
      {
        // Primary yAxis (Balance Spline)
        labels: {
          format: "{value}",
          style: {
            color: "#4A5568",
          },
        },
        title: {
          text: "Balance amount of UAL in Consolidated Fund (CB)",
          style: {
            color: T.primary,
            fontWeight: "600",
          },
        },
        opposite: true,
      },
      {
        // Secondary yAxis (Collection & Disbursement Bars)
        title: {
          text: "UAL Collection & Fund Disbursement",
          style: {
            color: "#1A202C",
            fontWeight: "600",
          },
        },
        labels: {
          format: "{value}",
          style: {
            color: "#000",
          },
        },
      },
    ],
    tooltip: {
      shared: true,
      backgroundColor: "#FFFFFF",
      borderColor: T.border,
      borderRadius: T.radiusCard,
    },
    legend: {
      align: "center",
      verticalAlign: "bottom",
      backgroundColor: "rgba(255,255,255,0.25)",
    },
    series: [
      {
        name: "UAL Collection",
        type: "column",
        yAxis: 1,
        data: FINANCIAL_DATA.map((d) => d.collection),
        color: "#60bb5e",
      },
      {
        name: "Fund Disbursement",
        type: "column",
        yAxis: 1,
        data: FINANCIAL_DATA.map((d) => d.disbursed),
        color: "#467ec9",
      },
      {
        name: "Balance amount of UAL in Consolidated Fund (CB)",
        type: "spline",
        data: FINANCIAL_DATA.map((d) => d.balance),
        color: "#FFC107",
        marker: {
          lineWidth: 2,
          lineColor: "#ffbd00",
          fillColor: "#ffbd00",
        },
      },
    ] as any,
  };

  return (
    <div className="flex flex-col min-h-screen" style={{ background: T.white }}>
      
      {/* ── SECTION 1: PREMIUM DARK HERO BANNER (Same as Completed Schemes Page) ── */}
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
              <span className="text-white/75 hover:text-white transition-colors underline-offset-2 hover:underline">Financials</span>
              <span className="text-white/40 select-none">/</span>
              <span className="text-white font-medium">Fund Utilised</span>
            </nav>
          </div>

          <div className="max-w-3xl">
            <h1 className="text-[34px] font-bold text-white tracking-tight leading-[1.15]">Fund Utilised</h1>
            <div className="w-16 h-1 my-5" style={{ background: T.saffron, borderRadius: 1 }} />
            <p className="text-base md:text-lg text-white/80 leading-relaxed max-w-2xl">
              Comprehensive operational overview of Universal Access Levy (UAL) collections, strict allocations, and dynamic strategic executed under the framework.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: WORKSPACE CONTENT (Dynamic Graphs + Tabular Metadata Framework) ── */}
      <main className="w-full py-12 px-4 sm:px-6 lg:px-8 bg-white flex-1">
        <div className="max-w-7xl mx-auto lg:px-10 space-y-10">
          
          {/* CHART INTERACTIVE BOX */}
          <section className="bg-white border border-gray-200 p-6 shadow-sm" style={{ borderRadius: T.radiusCard }}>
            <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-gray-100 pb-4 mb-6">
              <h3 className="text-lg font-bold tracking-tight text-gray-900" style={{ color: T.key }}>
                Fund Utilised &amp; Balance Yearly (in Crore)
              </h3>
              <span className="text-xs text-gray-400 font-medium mt-1 md:mt-0 bg-gray-50 px-2.5 py-1 rounded-sm border border-gray-100">
                Data Stream: Live Repository (All Years)
              </span>
            </div>
            
            <div className="w-full overflow-hidden">
              <HighchartsReact highcharts={Highcharts} options={chartOptions} />
            </div>
          </section>

          {/* ACCORDION/METADATA FRAMEWORK DATA TABLE */}
          <section className="bg-white border border-gray-200 shadow-sm overflow-hidden" style={{ borderRadius: T.radiusCard }}>
            
            {/* Header Lock Section */}
            <div className="p-5 border-b border-gray-200" style={{ background: T.primaryLt }}>
              <h3 className="text-md md:text-lg font-bold tracking-tight text-gray-900" style={{ color: T.navActive }}>
                The details of Funds disbursed (As on 31.03.2026)
              </h3>
            </div>

            {/* Content Table Body */}
            <div className="p-6 space-y-4">
              <div className="text-right text-xs font-bold text-gray-400 tracking-wide uppercase">
                * Rupees in Crore.
              </div>

              <div className="overflow-x-auto border border-gray-200 rounded-sm">
                <table className="w-full text-left border-collapse min-w-[700px]">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="p-3.5 text-xs font-bold text-gray-700 tracking-tight text-center border-r border-gray-200">Financial Year</th>
                      <th className="p-3.5 text-xs font-bold text-gray-700 tracking-tight text-center border-r border-gray-200 max-w-[200px]">UAL collections <br/><span className="text-[10px] text-gray-400 font-normal">(Booked figures as per DOT A/cs)</span></th>
                      <th className="p-3.5 text-xs font-bold text-gray-700 tracking-tight text-center border-r border-gray-200">Fund Allocated</th>
                      <th className="p-3.5 text-xs font-bold text-gray-700 tracking-tight text-center border-r border-gray-200">Funds disbursed</th>
                      <th className="p-3.5 text-xs font-bold text-gray-700 tracking-tight text-center">Balance amount of UAL in Consolidated Fund (CB)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 text-sm font-medium text-gray-600 antialiased">
                    {FINANCIAL_DATA.map((row, index) => (
                      <tr key={index} className="hover:bg-gray-50/70 transition-colors">
                        <td className="p-3 text-center font-bold border-r border-gray-200 bg-gray-50/30">{row.year}</td>
                        <td className="p-3 text-center border-r border-gray-200">{row.collection.toFixed(2)}</td>
                        <td className="p-3 text-center border-r border-gray-200">{row.allocated.toFixed(2)}</td>
                        <td className="p-3 text-center border-r border-gray-200">{row.disbursed.toFixed(2)}</td>
                        <td className="p-3 text-center bg-blue-50/20 text-gray-900 font-semibold">{row.balance.toFixed(2)}</td>
                      </tr>
                    ))}
                    {/* Total Summary Row */}
                    <tr className="bg-gray-100 font-bold border-t-2 border-gray-300 text-gray-900">
                      <td className="p-3.5 text-center border-r border-gray-200">Total</td>
                      <td className="p-3.5 text-center border-r border-gray-200">201690.52</td>
                      <td className="p-3.5 text-center border-r border-gray-200">95138.00</td>
                      <td className="p-3.5 text-center border-r border-gray-200">95138.00</td>
                      <td className="p-3.5 text-center bg-blue-50 text-[#18478F]">106552.50</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Bottom Quick Snippet Cards */}
              <div className="mt-4 p-4 rounded-sm border bg-gray-50/50 flex flex-col md:flex-row justify-around items-center gap-4 text-center border-gray-200 text-sm">
                <div>Total Accretion: <span className="font-bold text-emerald-600">₹201,690.52 Cr</span></div>
                <div className="hidden md:block h-4 w-px bg-gray-300" />
                <div>Total Disbursement: <span className="font-bold text-blue-600">₹95,138.00 Cr</span></div>
                <div className="hidden md:block h-4 w-px bg-gray-300" />
                <div>Potentially Available Fund: <span className="font-bold text-amber-600">₹106,552.50 Cr</span></div>
              </div>
            </div>

          </section>

        </div>
      </main>
    </div>
  );
}