"use client";

import * as React from "react";
import Link from "next/link";
import NextImage from "next/image";
import { FileText, Search, Filter, HelpCircle } from "lucide-react";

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
   PARLIAMENT QUESTIONS METADATA STREAM
   ══════════════════════════════════════════════════════════════════════ */
const QUESTIONS_DATA = [
  { house: "Lok Sabha", qno: "4344", date: "02/04/2026", subject: "Annexure referred in Reply to Lok Sabha Unstarred Parliament Question No. 4344 to be answered on 2nd April, 2026.", url: "https://usof.gov.in/upload/parliament_questions/LSPQ_4344/Annexure_to_PQ%204344.pdf" },
  { house: "Rajya Sabha", qno: "4328", date: "02/04/2026", subject: "Annexure referred in reply to Rajya Sabha Unstarred Question No. 4328 for answer on 02.04.2026 reg 'State-wise details of 4G Saturation Project as on 28.02.2026", url: "https://usof.gov.in/upload/parliament_questions/RSPQ_4328/v3_Draft_Reply_RSPQ_S10867_4328_02_04_2026_Final.pdf" },
  { house: "Lok Sabha", qno: "6183", date: "01/04/2026", subject: "Annexures referred in reply to the Lok Sabha Unstarred Question No. 6183 on the subject '4G Saturation Project in Uncovered Villages' to be answered on 01.04.2026", url: "https://usof.gov.in/upload/parliament_questions/LSPQ_6183/annexure_final_version__LSPQ-19260_6183_dated_01_04_2026.pdf" },
  { house: "Lok Sabha", qno: "5480", date: "25/03/2026", subject: "Annexure referred to Lok Sabha Unstarred Question No. 5480 for answer on 25.03.2026", url: "https://usof.gov.in/upload/parliament_questions/LSPQ_5480/v11_Draft_LSPQ_5480_15233_25_03_2026.pdf" },
  { house: "Lok Sabha", qno: "5408", date: "25/03/2026", subject: "Annexure to Lok Sabha Unstarred Parliament Question No. 5408 to be answered on 25th March, 2026.", url: "https://usof.gov.in/upload/parliament_questions/LSPQ_5408/annexure_to_LSPQ_Dy_No_5408_to_upload.pdf" },
  { house: "Lok Sabha", qno: "4159", date: "18/03/2026", subject: "Annexure referred to Para (a) to (d) of the Lok Sabha Unstarred Question No. 4159 for answer on 18.03.2026", url: "https://usof.gov.in/upload/parliament_questions/LSPQ_4159/Annexure_referred_to_Lok_Sabha_Unstarred_Question_No_4159_for_answer_on_18_03_2026.pdf" },
  { house: "Lok Sabha", qno: "4267", date: "18/03/2026", subject: "Mobile Towers in Rural and Remote Areas", url: "https://usof.gov.in/upload/parliament_questions/LSPQ_4267/V10_Reply_LSPQ_4267.pdf" },
  { house: "Rajya Sabha", qno: "2387", date: "12/03/2026", subject: "Access to WI-FI in Rural Areas", url: "https://usof.gov.in/upload/parliament_questions/RSPQ_2387/Annexure_RSQ_No_2387_12_03_2026.pdf?v=1.1" },
  { house: "Rajya Sabha", qno: "1449", date: "12/02/2026", subject: "Annexure to Rajya Sabha Unstarred Parliament Question No. 1449 to be answered on 12th February, 2026", url: "https://usof.gov.in/upload/parliament_questions/RSPQ_1449/Annexure_to_RSPQ_1449.pdf?v=1.1" },
  { house: "Lok Sabha", qno: "1861", date: "11/02/2026", subject: "Mobile Towers in Rural, Remote and Tribal areas of Tamil Nadu", url: "https://usof.gov.in/upload/parliament_questions/LSPQ_No_1861/Final_Draft_LSPQ_1861.pdf" },
  { house: "Lok Sabha", qno: "1887", date: "11/02/2026", subject: "Annexure referred to Part (a) to (c) of the Lok Sabha Unstarred Question No. 1887 for answer on 11.02.2026", url: "https://usof.gov.in/upload/parliament_questions/LSPQ_No_1887/Annexure_to_unstarred_LSPQ_Question_No_1887_Dy_N_5910_1.pdf" },
  { house: "Rajya Sabha", qno: "656", date: "05/02/2026", subject: "Telecommunication Infrastructure and Network Expansion", url: "https://usof.gov.in/upload/parliament_questions/RSQ656/AnnexuretoRSQ656toupload.pdf?v=1.1" },
  { house: "Lok Sabha", qno: "805", date: "04/02/2026", subject: "List of villages lacking mobile connectivity in Koraput and Rayagada districts of Odisha (as on 31.12.2025)", url: "https://usof.gov.in/upload/parliament_questions/LSPQ_No_805/Annexure_for_LSPQ_No_805_Dy_No_2325_for_answer_on_04_02_2026.pdf" },
  { house: "Rajya Sabha", qno: "17", date: "29/01/2026", subject: "The State/UT-wise details of Gram Panchayats (GPs) connected under BharatNet Project (Unstarred Question)", url: "https://usof.gov.in/upload/parliament_questions/RSPQ_17_unstarred/Annexure_for_RSPQ_No_17_(Dy_No_U295)_dated_29_01_2026.pdf" },
  { house: "Rajya Sabha", qno: "2090", date: "18/12/2025", subject: "State/ UT wise data consumption on BharatNet as on 30.11.2025", url: "https://usof.gov.in/upload/parliament_questions/RSPQ_2090/Annexure_to_be_uploaded_for_RS_PQ_2090.pdf" },
  { house: "Lok Sabha", qno: "2981", date: "17/12/2025", subject: "The State-wise details of mobile towers commissioned under DBN funded mobile schemes", url: "https://usof.gov.in/upload/parliament_questions/LS_USQ_no_2981/Annexure_DraftReply_LSPQ_2981_DN_10146_17_12_2025.pdf" },
  { house: "Lok Sabha", qno: "2887", date: "17/12/2025", subject: "BharatNet Implementation in Karnataka", url: "https://usof.gov.in/upload/parliament_questions/LS_USQ_no_2887/Annexure%20to%20be%20uploaded%20for%20LS%20PQ%202887.pdf" },
  { house: "Lok Sabha", qno: "559", date: "03/12/2025", subject: "Wi-Fi connectivity in Gram Panchayats", url: "https://usof.gov.in/upload/parliament_questions/LS_USQ_no_559/Service_Ready_GPs_as_on_17_11_2025.pdf" },
  { house: "Rajya Sabha", qno: "3220", date: "21/08/2025", subject: "District-wise details of the number of mobile towers and BSNL broadband connections provided in Tamil Nadu", url: "https://usof.gov.in/upload/parliament_questions/RSPQ_3220/Annexure_RSPQ_3220_Dy_S7561_21_08_2025.pdf" },
  { house: "Lok Sabha", qno: "4460", date: "20/08/2025", subject: "The details of GPs planned and service ready through optical fiber on BharatNet", url: "https://usof.gov.in/upload/parliament_questions/LS_USQ_no_4460/LSUSQ_No_4460_for_20_08_2025.pdf" },
  { house: "Rajya Sabha", qno: "2096", date: "07/08/2025", subject: "State-wise details of gram panchayats made service ready in the country", url: "https://usof.gov.in/upload/parliament_questions/RSPQ_2096/F_Annexure_2096.pdf" },
  { house: "Lok Sabha", qno: "2905", date: "06/08/2025", subject: "Status of BharatNet Project", url: "https://usof.gov.in/upload/parliament_questions/LS_USQ_no_2905/Annexure_for_PQ_2905.pdf" },
  { house: "Lok Sabha", qno: "2845", date: "06/08/2025", subject: "Status of BharatNet Project", url: "https://usof.gov.in/upload/parliament_questions/LS_USQ_no_2845/annexure_for_PQ_2845.pdf" },
  { house: "Lok Sabha", qno: "2988", date: "06/08/2025", subject: "State-wise details of gram panchayat made service ready in the country", url: "https://usof.gov.in/upload/parliament_questions/LS_USQ_no_2988/LSPQ%20NO.%202988.pdf" },
  { house: "Lok Sabha", qno: "2867", date: "06/08/2025", subject: "District-wise details of gram panchayats planned and service ready in Andhra Pradesh under BharatNet Phase-I & II", url: "https://usof.gov.in/upload/parliament_questions/LS_USQ_no_2867/LSPQ%20No.%202867.pdf" },
  { house: "Rajya Sabha", qno: "1295", date: "30/07/2025", subject: "Rajya Sabha Unstarred Parliament Question No- 1295 due for answer on 31.07.2025", url: "https://usof.gov.in/upload/parliament_questions/RSPQ_1295/Annexure_to_Rajya_Sabha_Unstarred_Parliament_Question_No_1295_to_be_answered_on_31_July_2025.pdf" },
  { house: "Lok Sabha", qno: "1740", date: "30/07/2025", subject: "State-wise details of planned and service-ready GPs & District-wise details of GPs planned and service-ready in Andhra Pradesh under BharatNet Phase-II", url: "https://usof.gov.in/upload/parliament_questions/LS_USQ_no_1740/annexure_1740.pdf" },
  { house: "Lok Sabha", qno: "644", date: "23/07/2025", subject: "Status of Aspirational District scheme funded by DBN as on 30.06.25", url: "https://usof.gov.in/upload/parliament_questions/LS_USQ_no_644/Annexure_to_Lok_Sabha_Unstarred_Parliament_Question_No_644_to_be_answered_on_23rd_July_2025.pdf" },
  { house: "Lok Sabha", qno: "515", date: "23/07/2025", subject: "New telecom towers installed in villages of Tamil Nadu", url: "https://usof.gov.in/upload/parliament_questions/LS_USQ_no_515/Annexure_to_Lok_Sabha_Unstarred_Parliament_Question_No_515_to_be_answered_on_23rd_July_2025_1.pdf" },
  { house: "Lok Sabha", qno: "556", date: "23/07/2025", subject: "Statewise status of GPs targeted and service ready including Maharashtra", url: "https://usof.gov.in/upload/parliament_questions/LS_USQ_no_556/LSPQ_No_556_for_23_07_2025.pdf" },
  { house: "Rajya Sabha", qno: "497", date: "24/07/2025", subject: "State-wise details of Gram Panchayat made service ready", url: "https://usof.gov.in/upload/parliament_questions/RSPQ_No_497/Annexure_497_RS_24_07_2025.pdf" },
  { house: "Lok Sabha", qno: "5085", date: "02/04/2025", subject: "GPs in Udaipur division made service ready under BharatNet", url: "https://usof.gov.in/upload/parliament_questions/LSPQ_No_5085/Annexure_for_LSPQ_No_5085.pdf" },
  { house: "Lok Sabha", qno: "2266 (I)", date: "20/03/2025", subject: "Status of BharatNet project (as of February, 2025)", url: "https://usof.gov.in/upload/parliament_questions/PQ_2266/PQ_No_2266_Annexure_I.pdf" },
  { house: "Lok Sabha", qno: "2266 (II)", date: "20/03/2025", subject: "State and UT-wise details of Funds allocated/ released/ utilized under BharatNet Project", url: "https://usof.gov.in/upload/parliament_questions/PQ_2266/PQ_No_2266_Annexure_II.pdf" },
  { house: "Lok Sabha", qno: "3201 (I)", date: "19/03/2025", subject: "Funds Disbursed under BharatNet Project", url: "https://usof.gov.in/upload/parliament_questions/LS_USQ_3201/State_and_UT.pdf" },
  { house: "Lok Sabha", qno: "3201 (II)", date: "19/03/2025", subject: "LS USQ No. 3201 (Dy. no 8387)", url: "https://usof.gov.in/upload/parliament_questions/LS_USQ_3201/LS_USQ_No_3201_Dy_No_8387.pdf" },
  { house: "Rajya Sabha", qno: "979", date: "13/02/2025", subject: "State/UT-wise mobile towers commissioned", url: "https://usof.gov.in/upload/parliament_questions/RSPQ_No_979/FinalReply_RSPQ-979(Dy-S2747)_13.02.2025%20_Annexure.pdf" },
  { house: "Rajya Sabha", qno: "335", date: "06/02/2025", subject: "GPs provided broadband connectivity under BharatNet", url: "https://usof.gov.in/upload/parliament_questions/RSPQ/Annexure_of_RSPQ_No_335.pdf" },
  { house: "Lok Sabha", qno: "2697", date: "11/12/2024", subject: "Annexure for LSPQ No. 2697", url: "https://usof.gov.in/upload/parliament_questions/LSPQ_2697/Annexure_for_LSPQ_No_2697.pdf" },
  { house: "Lok Sabha", qno: "2572 (I)", date: "11/12/2024", subject: "Annexure to Reply LSPQ-2572 BharatNet and USOF 11.12.2024", url: "https://usof.gov.in/upload/parliament_questions/LSPQ_2572/Annexure_to_Reply_LSPQ_2572_BharatNet_and_USOF_11_12_2024.pdf" },
  { house: "Lok Sabha", qno: "2572 (II)", date: "11/12/2024", subject: "Reply for LSPQ-2572 DN-6841 BharatNet and USOF.", url: "https://usof.gov.in/upload/parliament_questions/LSPQ_2572/Reply_for_LSPQ_2572_DN_6841_BharatNet_and_USOF.pdf" },
  { house: "Lok Sabha", qno: "1500", date: "04/12/2024", subject: "State-wise and Year-wise funds allocated/ utilized under BharatNet Project during last three years and current year (2021-22 to 2024-25)", url: "https://usof.gov.in/uploads/document_upload/1782098421_3eeaa860aa5160749b67.pdf" },
  { house: "Lok Sabha", qno: "1385", date: "04/12/2024", subject: "FTTH Connections", url: "https://usof.gov.in/ftth-connections" },
  { house: "Lok Sabha", qno: "2587", date: "07/08/2024", subject: "The State/UT-wise details of funds spent from USO Fund during last five financial years (2019-20 to 2023-24) to provides mobile network in the Country", url: "https://usof.gov.in/uploads/document_upload/1782192370_8968e13b37520ca5b20e.pdf" },
];

export default function ParliamentQuestionsPage() {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedHouse, setSelectedHouse] = React.useState("All");

  // Dynamic Filtering Logic
  const filteredQuestions = QUESTIONS_DATA.filter((q) => {
    const matchesSearch =
      q.qno.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.date.includes(searchQuery);

    const matchesHouse = selectedHouse === "All" || q.house === selectedHouse;

    return matchesSearch && matchesHouse;
  });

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
              <span className="text-white font-medium">Parliament Questions</span>
            </nav>
          </div>

          <div className="max-w-3xl">
            <h1 className="text-[34px] font-bold text-white tracking-tight leading-[1.15]">Parliament Questions</h1>
            <div className="w-16 h-1 my-5" style={{ background: T.saffron, borderRadius: 1 }} />
            <p className="text-base md:text-lg text-white/80 leading-relaxed max-w-2xl">
              Official repository of Lok Sabha and Rajya Sabha unstarred questions, responses, and dataset annexures concerning DBN interventions.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: QUESTIONS CENTRAL REPOSITORY ── */}
      <main className="w-full py-12 px-4 sm:px-6 lg:px-8 bg-gray-50/50 flex-1">
        <div className="max-w-7xl mx-auto lg:px-10 space-y-6">
          
          {/* SEARCH & FILTER BAR ECOSYSTEM */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 border border-gray-200 shadow-sm rounded-xl">
            {/* House Category Tab Switches */}
            <div className="flex items-center gap-1.5 p-1 bg-gray-100/80 rounded-lg w-full md:w-auto">
              {["All", "Lok Sabha", "Rajya Sabha"].map((house) => (
                <button
                  key={house}
                  onClick={() => setSelectedHouse(house)}
                  className="flex-1 md:flex-none px-4 py-2 text-xs font-bold rounded-md transition-all whitespace-nowrap"
                  style={{
                    backgroundColor: selectedHouse === house ? T.white : "transparent",
                    color: selectedHouse === house ? T.navActive : "#718096",
                    boxShadow: selectedHouse === house ? "0 1px 3px rgba(0,0,0,0.05)" : "none",
                  }}
                >
                  {house}
                </button>
              ))}
            </div>

            {/* Live Input Field Search */}
            <div className="relative w-full md:w-80">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by Question No. or Keyword..."
                className="w-full pl-9 pr-4 py-2.5 text-xs font-medium bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:bg-white focus:ring-1 text-gray-800 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* DOCUMENT DIRECTORY GRID LIST */}
          <div className="bg-white border border-gray-200 shadow-sm overflow-hidden rounded-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[850px]">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200 text-xs font-bold text-gray-700 tracking-wide uppercase">
                    <th className="p-4 w-32">House</th>
                    <th className="p-4 w-32 text-center">Question No.</th>
                    <th className="p-4 w-36 text-center">Answer Date</th>
                    <th className="p-4">Subject Matter Details</th>
                    <th className="p-4 w-28 text-center">Annexure</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-sm font-medium text-gray-600 antialiased">
                  {filteredQuestions.length > 0 ? (
                    filteredQuestions.map((row, idx) => (
                      <tr key={idx} className="hover:bg-gray-50/40 transition-colors">
                        {/* House Column */}
                        <td className="p-4">
                          <span 
                            className="inline-block px-2.5 py-1 rounded text-[11px] font-bold border"
                            style={{
                              backgroundColor: row.house === "Lok Sabha" ? T.primaryLt : "#FFF3E0",
                              borderColor: row.house === "Lok Sabha" ? "#BEE3F8" : "#FFE0B2",
                              color: row.house === "Lok Sabha" ? T.primary : T.saffron
                            }}
                          >
                            {row.house}
                          </span>
                        </td>

                        {/* Question No. */}
                        <td className="p-4 text-center font-bold text-gray-900 bg-gray-50/20">
                          #{row.qno}
                        </td>

                        {/* Date */}
                        <td className="p-4 text-center text-xs font-semibold text-gray-500">
                          {row.date}
                        </td>

                        {/* Subject */}
                        <td className="p-4 text-xs font-normal text-gray-600 max-w-xl leading-relaxed">
                          {row.subject}
                        </td>

                        {/* Action Link Button */}
                        <td className="p-4 text-center">
                          <a
                            href={row.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center p-2 rounded-md border border-gray-200 hover:border-red-200 hover:bg-red-50 text-gray-400 hover:text-red-600 transition-all shadow-sm"
                            title="Download Official PDF Annexure"
                          >
                            <FileText size={16} />
                          </a>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="p-12 text-center text-sm font-semibold text-gray-400">
                        No parliament questions match your current search constraints.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}