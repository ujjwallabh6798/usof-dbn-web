"use client";

import * as React from "react";
import NextImage from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { useLanguage } from "@/lib/i18n/i18n.context";

const Image = NextImage as any;

/* ══════════════════════════════════════════════════════════════════════
   DESIGN TOKENS — Whitish Minimal Content & Dark Premium Hero Header
   ══════════════════════════════════════════════════════════════════════ */
const T = {
  primary: "#18478F",      
  navActive: "#0B3A82",     // image_acb9e9.png Compliant navigation active blue
  primaryLt: "#EBF2FF",
  key: "#0A2240",           // Premium Dark Key background for Hero Banner
  saffron: "#F06200",
  focus: "#FFC107",
  white: "#FFFFFF",
  border: "#E4E7EC",
  radiusCard: 6,
  radiusBtn: 4,
};

/* ══════════════════════════════════════════════════════════════════════
   MASTER DATA SYSTEM WITH NESTED SUB-PROJECTS
   ══════════════════════════════════════════════════════════════════════ */
const SCHEMES = [
  {
    id: "bharatnet",
    title: "BharatNet Project",
    titleHi: "भारतनेट परियोजना",
    icon: "https://usof.gov.in/img/schemes/1782995302_1c80ad0c6aa40bd8f887.png",
    isExternal: false,
    description: "The BharatNet project, one of the flagship schemes of the Government of India, was launched to provide broadband connectivity to Gram Panchayats in the country. The project was designed to provide non-discriminatory access to the network to all the telecom service providers to enable the launch of various digital services such as e-health, e-education, e-governance, etc in rural areas.",
    descriptionHi: "भारतनेट परियोजना, भारत सरकार की प्रमुख योजनाओं में से एक है, जिसे देश की ग्राम पंचायतों को ब्रॉडबैंड कनेक्टिविटी प्रदान करने के लिए शुरू किया गया था।",
    subProjects: [
      {
        title: "BharatNet Project",
        url: "https://usof.gov.in/en/bharatnet-project",
        content: "BharatNet, one of the biggest rural telecom projects in the world, implemented in a phased manner to all Gram Panchayats in the country for providing non-discriminatory access to broadband connectivity to all the telecom service providers. Objective is to enable access providers like mobile operators, Internet Service Providers (ISPs), Cable TV operators, content providers to launch various services such as applications like e-health, e-education and e-governance in rural and remote India. The project has been approved by Union Cabinet on 25.10.2011. The project is being executed by a Special Purpose Vehicle (SPV) namely Bharat Broadband Network Limited (BBNL), which has been incorporated on 25.02.2012 under Indian Companies Act 1956. On 30.04.2016, the Telecom Commission approved to implement the project in three phases."
      },
      {
        title: "Amended BharatNet Program",
        url: "https://usof.gov.in/en/amended-bharatnet-program",
        content: "The Amended BharatNet Program (ABP) emphasizes the transformation of the existing BharatNet infrastructure into a resilient IP‑MPLS ring‑based architecture, replacing earlier linear topologies. This architecture enhances network redundancy, availability, and fast fault restoration, while supporting advanced features such as Quality of Service (QoS), secure virtual routing, and seamless integration with state and national networks. Centralized and State Network Operation Centres (NOCs), fault management, performance tracking, and service assurance."
      }
    ]
  },
  {
    id: "ctdp",
    title: "CTDP for NER",
    titleHi: "पूर्वोत्तर क्षेत्र के लिए सीटीडीपी",
    icon: "https://usof.gov.in/img/schemes/1660998643_d5f3527617f50636687f.png",
    isExternal: false,
    description: "The Government approved a proposal to implement a Comprehensive Telecom Development Plan (CTDP) for the North-Eastern Region. The project aims at providing mobile coverage to the States of Arunachal Pradesh, Assam, Manipur, Meghalaya, Mizoram, Nagaland, Sikkim and Tripura.",
    descriptionHi: "सरकार ने उत्तर-पूर्वी क्षेत्र के लिए व्यापक दूरसंचार विकास योजना (CTDP) लागू करने के प्रस्ताव को मंजूरी दी। इसका उद्देश्य पूर्वोत्तर राज्यों में मोबाइल कवरेज प्रदान करना है।",
    subProjects: [
      {
        title: "Uncovered Villages of Arunachal Pradesh and Two Districts of Assam",
        url: "https://usof.gov.in/en/uncovered-villages-of-arunachal-pradesh-and-two-districts-of-assam",
        content: "The proposal for 4G mobile coverage to a total of 2374 identified uncovered villages by installation of 1511 mobile towers in Arunachal Pradesh and two districts of Assam at a cost of Rs 2028.80 crore was approved on 09.12.2020. A Request for Proposal (RFP) was floated on 04.03.2021 for selection of implementing agency through open competitive bidding process. Letters of Interest were issued on 31.08.2021 to M/s Bharti Hexacom Limited (M/s BHL) for Arunachal Pradesh and to M/s Reliance Jio Infocomm Limited for two districts of Assam (Karbi Anglong and Dima Hasao). The agreements were signed on 29.10.2021 with M/s Bharti Hexacom Limited (BHL) for Arunachal Pradesh and on 01.11.2021 with M/s Reliance Jio Infocomm Limited (M/s RJIL) for two districts of Assam."
      },
      {
        title: "Uncovered Villages and National Highways of Meghalaya",
        url: "https://usof.gov.in/en/uncovered-villages-and-national-highways-of-meghalaya",
        content: "The agreement was signed with M/s Bharti Hexacom Limited (M/s BHL) on 04.09.2020. The project envisages 4G-based mobile coverage by installing 878 mobile towers in 1164 uncovered villages and 11 mobile towers along national highways at a cost of Rs 726.65 crore."
      }
    ]
  },
  {
    id: "uncovered",
    title: "Uncovered Villages",
    titleHi: "बिना कवरेज वाले गांव",
    icon: "https://usof.gov.in/img/schemes/1660998424_b41f962391e03e5c4f74.png",
    isExternal: false,
    description: "This scheme aims to provide connectivity to various uncovered villages and aspirational villages.",
    descriptionHi: "इस योजना का उद्देश्य विभिन्न बिना कवरेज वाले गांवों और आकांक्षी जिलों के गांवों को मोबाइल और डेटा कनेक्टिविटी प्रदान करना है।",
    subProjects: [
      {
        title: "502 Uncovered Villages",
        url: "https://usof.gov.in/en/502-uncovered-villages",
        content: "The scheme was planned for provisioning of 4G based mobile services in 502 uncovered villages of aspirational districts of four states, viz., Uttar Pradesh, Bihar, Madhya Pradesh and Rajasthan at a cost of Rs 686.71 crore. The tender for selecting the implementing agencies was floated on 19.05.2020. The agreements were signed with the project implementing agencies i.e. M/s Reliance Jio Infocomm Limited (RJIL) for Madhya Pradesh and Uttar Pradesh bidding unit, M/s Bharati Airtel Limited for the Bihar bidding unit and M/s Bharati Hexacom Limited for Rajasthan bidding unit. The installation work is under progress. An additional order for 27 uncovered villages of Bharwani District, Madhya Pradesh under the scheme was issued on 12.09.2022."
      },
      {
        title: "7287 Aspirational Villages",
        url: "https://usof.gov.in/en/7287-aspirational-villages",
        content: "The scheme for provisioning of 4G based mobile services in 7287 uncovered villages of 44 aspirational districts of five states, viz., Andhra Pradesh, Chhattisgarh, Jharkhand, Maharashtra, and Odisha was approved on 17.11.2021. The RFP was floated on 07.12.2021 and the agreements were signed with M/s Reliance Jio Infocomm Limited (RJIL) for three States and M/s Bharti Airtel Limited (BAL) for two states on 20.05.2022 at a total cost of ₹3685 Crore."
      },
      {
        title: "Saturation of 4G Mobile Services",
        url: "https://usof.gov.in/en/saturation-of-4g-mobile-services",
        content: "The project for saturation of 4G mobile services in uncovered villages across the country was approved on 27.07.2022 at a total cost of Rs. 26,316 crore. The project will provide 4G mobile services in 24,680 uncovered villages in remote and difficult areas. The project has a provision to include 20% additional villages on account of rehabilitation, new-settlements, withdrawal of services by existing operators etc. In addition, 6,279 villages having only 2G or 3G connectivity shall be upgraded to 4G. The project will be executed by M/s Bharat Sanchar Nigam Limited (BSNL) using Atmanirbhar Bharat’s 4G technology stack and will be funded through Universal Service Obligation Fund. Further, the revised scope for saturation of 4G mobile services now includes 23,257 new sites and 947 upgrade sites, where locations currently having only 2G or 3G connectivity shall be upgraded to 4G services."
      },
      {
        title: "Border Out Posts & Border Intelligence Posts Project",
        url: "https://usof.gov.in/en/border-out-posts-border-intelligence-posts-project",
        content: "The Union Cabinet on 24.03.2023 has approved the Project for the Provision of 4G based mobile services at 1,117 locations of Border Out Posts (BOPs) of BGFs and Border Intelligence Posts (BIPs) of IB on nomination basis to BSNL. 279 additional locations were also forwarded by MHA have been added in the schemes."
      }
    ]
  },
  {
    id: "lwe",
    title: "LWE Affected Areas",
    titleHi: "एलडब्ल्यूई प्रभावित क्षेत्र",
    icon: "https://usof.gov.in/img/schemes/1660998505_5e1c55c481cc6c491d1b.png",
    isExternal: false,
    description: "The scheme aims to connect all rural and far-flung villages in the LWE zones ensuring proper delivery of citizen services and empowered security forces.",
    descriptionHi: "इस योजना का उद्देश्य वामपंथी उग्रवाद (LWE) प्रभावित क्षेत्रों में नागरिक सेवाओं और सुरक्षा बलों को मजबूत नेटवर्क देना है।",
    subProjects: [
      {
        title: "Left Wing Extremism (LWE) Phase II",
        url: "https://usof.gov.in/en/left-wing-extremism-lwe-phase-ii",
        content: "The proposal of installing 4072 mobile towers with 2G and 4G technology at locations identified by Ministry of Home Affairs (MHA) in left wing extremism (LWE) affected areas was approved on 23.05.2018 with subsidy support of Rs 7330 crore (excluding taxes) from Universal Service Obligation (USO) Fund. The roll-out period was 18 months from the date of signing of the contract with implementing agencies. A tender was floated for revised 2217 tower locations identified by Ministry of Home Affairs at an estimated cost of Rs 3214.65 crore on 04.11.2019. The tender was re-floated on 11.03.2021 with a revised number of 2542 tower sites for “provisioning of 4G based mobile services at tower locations identified by Ministry of Home Affairs in Left Wing Extremism (LWE-II) affected areas”. The agreement was signed with M/s Reliance Jio Infocomm Limited (RJIL) on 30.09.2021 and with M/s Bharti Airtel Limited (BAL) on 1.10.2021."
      },
      {
        title: "Left Wing Extremism LWE Phase I 4G Upgradation",
        url: "https://usof.gov.in/en/left-wing-extremism-lwe-phase-i-4g-upgradation",
        content: "Union Cabinet has approved the upgradation of existing LWE towers from 2G to 4G and O&M extension of existing Towers with an estimated cost of ₹2,426 Crore (₹541.80 Cr. for O&M of existing 2G sites and ₹1,884.59 Cr for 4G upgradation) by BSNL on nomination basis on 27.04.2022. Agreement has been signed with M/s BSNL on 09.05.2024 for upgradation of existing sites from 2G to 4G. The target of LWE Phase 1 4G upgradation is 2,335 sites to provide 4G mobile connectivity. Implementation work is in progress."
      }
    ]
  },
  {
    id: "others",
    title: "Others Projects",
    titleHi: "अन्य परियोजनाएं",
    icon: "https://usof.gov.in/img/schemes/1660998728_9baf51f0f6d0f89f0357.png",
    isExternal: false,
    description: "Projects were approved to harness new digital technologies and platforms to unlock productivity and reach unserved and underserved markets, leading to economic growth and development and ensuring access to next-generation services for its citizens.",
    descriptionHi: "आर्थिक विकास को गति देने के लिए नई डिजिटल तकनीकों और प्लेटफार्मों का लाभ उठाने के लिए स्वीकृत अन्य बुनियादी ढांचा परियोजनाएं।",
    subProjects: [
      {
        title: "Hiring of International Bandwidth for Internet Connectivity",
        url: "https://usof.gov.in/en/hiring-of-international-bandwidth-for-internet-connectivity",
        content: "Hiring of 10 Gbps International Bandwidth for Internet Connectivity to Agartala from Bangladesh Submarine Cable Company Limited (BSCCL), Bangladesh, via Cox Bazar: To make available high-quality and high-speed internet access to the states of the Northeastern region of the country, Universal Service Obligation (USO) Fund signed an agreement with Bharat Sanchar Nigam Limited (BSNL) on 18.08.2021 for the hiring of international bandwidth for internet connectivity to Agartala from Bangladesh Submarine Cable Company Limited (BSCCL), Bangladesh via Cox Bazar or Kuakata. The first 10 Gbps link was commissioned on 26.11.2021 and the second 10 Gbps link was commissioned on 21.04.2022. As per the Agreement, USO Fund shall provide financial support of Rs 17.15 crore to M/s Bharat Sanchar Nigam Limited (BSNL) for over three years for hiring the aforesaid international bandwidth."
      },
      {
        title: "Digital Satellite Phone Terminals (DSPTs)",
        url: "https://usof.gov.in/en/digital-satellite-phone-terminals-dspts",
        content: "Re-provisioning of Digital Satellite Phone Terminals (DSPTs) provided to Ministry of Home Affairs agencies (Central Armed Police Forces), Ministry of Defence agencies (Army, Border Roads Organisation, etc.) and other agencies using V-SAT (Very Small Aperture Terminal) connectivity under Bharat Net Project. These Digital Satellite Phone Terminals (DSPTs) are provided in remote, rural, far-flung and difficult terrain where no coverage from any other operator is available. As a short-term measure, INMARSAT terminals were provided to Ministry of Home Affairs agencies (Central Armed Police Forces, Border Security Forces, Indo-Tibetan Border Police, Sashastra Seema Bal, etc)) and Ministry of Defence agencies (Indian Army & Border Roads Organisation) to meet their critical communication needs. In its meeting on 20.12.2019, Digital Communications Commission (DCC) approved the proposal to provide Digital Satellite Phone Terminals (DSPT) to these agencies using V-SAT (Very Small Aperture Terminal) connectivity."
      }
    ]
  },
  {
    id: "ttdf",
    title: "Telecom Technology Development Fund (TTDF)",
    titleHi: "दूरसंचार प्रौद्योगिकी विकास कोष (TTDF)",
    icon: "https://usof.gov.in/uploads/document_upload/1782263335_5e5166156f8edbdd671f.png",
    isExternal: true,
    url: "https://ttdf.usof.gov.in/",
    description: "Harnessing indigenous R&D, manufacturing capabilities, and next-generation telecom intellectual property ecosystems.",
    descriptionHi: "स्वदेशी अनुसंधान एवं विकास (R&D) और अगली पीढ़ी के दूरसंचार पारिस्थितिकी तंत्र को बढ़ावा देने के लिए समर्पित कोष।",
    subProjects: []
  }
];

export default function OngoingSchemesPage() {
  const { lang } = useLanguage() as { lang?: string };
  const [activeScheme, setActiveScheme] = React.useState(SCHEMES[0]);
  const [activeSubTab, setActiveSubTab] = React.useState(0);
  const isHindi = lang === "hi";

  React.useEffect(() => {
    setActiveSubTab(0);
  }, [activeScheme]);

  const handleSidebarClick = (scheme: typeof SCHEMES[0]) => {
    if (scheme.isExternal && scheme.url) {
      window.open(scheme.url, "_blank", "noopener,noreferrer");
    } else {
      setActiveScheme(scheme);
    }
  };

  const activeSubProject = activeScheme.subProjects[activeSubTab];

  return (
    <div className="flex flex-col min-h-screen" style={{ background: T.white }}>
      
      {/* ── SECTION 1: PREMIUM HERO BANNER (Upr Ka Header Vesa Hi Rkha Hai) ── */}
      <section className="relative w-full overflow-hidden border-b px-4 sm:px-6 lg:px-8" style={{ background: T.key, borderColor: T.border }}>
        <div className="absolute inset-0 z-0">
          <Image src="/bg-1.png" alt="" fill priority className="object-cover opacity-40" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(10,34,64,0.97) 0%, rgba(10,34,64,0.90) 45%, rgba(10,34,64,0.75) 100%)" }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto lg:px-10 pt-8 pb-14 md:pt-10 md:pb-16">
          <div className="mb-8">
            <nav aria-label="breadcrumb" className="flex items-center gap-2 text-[13px]">
              <Link href="/" className="text-white/75 hover:text-white transition-colors underline-offset-2 hover:underline">{isHindi ? "मुख्य पृष्ठ" : "Home"}</Link>
              <span className="text-white/40 select-none">/</span>
              <span className="text-white font-medium">{isHindi ? "चल रही योजनाएं" : "Ongoing Schemes"}</span>
            </nav>
          </div>

          <div className="max-w-3xl">
            <h1 className="text-[34px] md:text-[34px] font-bold text-white tracking-tight leading-[1.15] ">{isHindi ? "चल रही योजनाएं" : "Ongoing Schemes"}</h1>
            <div className="w-16 h-1 my-5" style={{ background: T.saffron, borderRadius: 1 }} />
            <p className="text-base md:text-lg text-white/80 leading-relaxed max-w-2xl">
              {isHindi ? "डिजिटल भारत निधि (DBN) के तहत ग्रामीण और दूरदराज के क्षेत्रों में लागू की जा रही सक्रिय परियोजनाओं की विस्तृत रूपरेखा।" : "Official pipeline tracker and dynamic structural matrix of strategic digital lifelines under Digital Bharat Nidhi (DBN)."}
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: WORKSPACE LAYOUT (Sticky Sidebar + Scrollable Whitish Right Content) ── */}
      <main className="w-full py-12 px-4 sm:px-6 lg:px-8 bg-white flex-1">
        <div className="max-w-7xl mx-auto lg:px-10 flex flex-col lg:flex-row gap-8 items-start">
          
          {/* LEFT SIDEBAR NAVIGATION: STICKY LOCK PATTERN */}
          <nav className="w-full lg:w-[280px] shrink-0 lg:sticky lg:top-6 space-y-0 border-y lg:border border-gray-200 divide-y divide-gray-200 rounded-sm" aria-label="Schemes Directory">
            {SCHEMES.map((scheme) => {
              const isSelected = activeScheme.id === scheme.id;
              return (
                <button
                  key={scheme.id}
                  onClick={() => handleSidebarClick(scheme)}
                  className="w-full flex items-center justify-between p-4 transition-all text-left group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-offset-1 focus-visible:ring-[#18478F]"
                  style={{ 
                    background: isSelected ? T.navActive : T.white,
                  }}
                >
                  <div className="flex items-center gap-3.5">
                    <div className="relative w-8 h-8 rounded-full overflow-hidden border p-0.5 shrink-0 bg-white" style={{ borderColor: T.border }}>
                      <img src={scheme.icon} alt="" className="w-full h-full object-contain rounded-full" />
                    </div>
                    <span className="font-bold text-[15px] tracking-tight antialiased animate-none" style={{ color: isSelected ? T.white : "#1A202C" }}>
                      {isHindi ? scheme.titleHi : scheme.title}
                    </span>
                  </div>
                  {scheme.isExternal && (
                    <ExternalLink size={13} className={isSelected ? "text-white/80" : "text-gray-400 group-hover:text-blue-600 shrink-0 ml-2"} />
                  )}
                </button>
              );
            })}
          </nav>

          {/* RIGHT VIEW PANEL: SCROLLABLE WITH EXCLUSIVE TABS */}
          <section className="flex-1 w-full min-w-0">
            <div className="space-y-6">
              
              {/* Dynamic Content Headline */}
              <div>
                <h2 className="text-[22px] font-bold text-gray-900 uppercase tracking-tight" style={{ color: T.key }}>
                  {isHindi ? activeScheme.titleHi : activeScheme.title}
                </h2>
                <div className="w-12 h-0.5 mt-2 bg-gray-200" />
              </div>

              {/* Scope Framework Text Block */}
              <p className="text-[15px] text-gray-600 leading-relaxed font-normal">
                {isHindi ? activeScheme.descriptionHi : activeScheme.description}
              </p>

              {/* HORIZONTAL TABS SYSTEM (image_acb9e9.png Compliant) */}
              {activeScheme.subProjects.length > 0 && (
                <div className="space-y-6 pt-2">
                  <div>
                    <h3 className="text-xs font-bold tracking-wider text-gray-400 uppercase mb-4">
                      {isHindi ? "परियोजनाएं" : "PROJECTS"}
                    </h3>
                    
                    {/* Horizontal Ribbon Row Buttons */}
                    <div className="flex border border-[#0B3A82] overflow-hidden" style={{ borderRadius: T.radiusCard }}>
                      {activeScheme.subProjects.map((sub, idx) => {
                        const isSubSelected = activeSubTab === idx;
                        return (
                          <button
                            key={idx}
                            onClick={() => setActiveSubTab(idx)}
                            className="px-5 py-3 text-xs md:text-[13px] font-bold transition-all duration-150 flex-1 text-center border-r last:border-r-0"
                            style={{
                              background: isSubSelected ? T.navActive : T.white,
                              color: isSubSelected ? T.white : T.navActive,
                              borderColor: "#0B3A82"
                            }}
                          >
                            {sub.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* SUBPROJECT DISPLAY CAMP SYSTEM */}
                  {activeSubProject && (
                    <div className="bg-white border border-gray-200 p-6 space-y-4" style={{ borderRadius: T.radiusCard }}>
                      <h4 className="text-base font-bold text-gray-900 tracking-tight uppercase">
                        {activeSubProject.title}
                      </h4>
                      <p className="text-[14px] md:text-[15px] text-gray-600 leading-relaxed font-normal antialiased">
                        {activeSubProject.content}
                      </p>
                      
                      <div className="pt-4 border-t border-dashed border-gray-100 flex justify-start">
                        <a
                          href={activeSubProject.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[13px] font-bold text-[#18478F] hover:underline"
                        >
                          {isHindi ? "विस्तृत विवरण" : "Read More"}
                          <ArrowUpRight size={14} className="mt-0.5" />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              )}

            </div>
          </section>

        </div>
      </main>
    </div>
  );
}