"use client";

import * as React from "react";
import Link from "next/link";
import NextImage from "next/image";
import { Image as ImageIcon, FileImage, Video, X, Eye, Calendar, ChevronLeft, ChevronRight, Maximize2, Minimize2, Info } from "lucide-react";

const Image = NextImage as any;

/* ══════════════════════════════════════════════════════════════════════
   DESIGN TOKENS — Synchronized with Core Schemes Framework Style
   ══════════════════════════════════════════════════════════════════════ */
const T = {
  primary: "#18478F",
  navActive: "#0B3A82",
  primaryLt: "#EBF2FF",
  key: "#0A2240",
  saffron: "#F06200",
  white: "#FFFFFF",
  border: "#E4E7EC",
  radiusCard: 12,
};

/* ══════════════════════════════════════════════════════════════════════
   UNIFIED MEDIA GALLERY CORE REPOSITORY DATA
   ══════════════════════════════════════════════════════════════════════ */
const HUB_CATEGORIES = [
  { id: "photos", title: "Photo Gallery", icon: ImageIcon, count: 21 },
  { id: "infographics", title: "Infographics", icon: FileImage, count: 16 },
  { id: "videos", title: "Video Archive", icon: Video, count: 4 },
];

const MEDIA_STREAM = [
  // ── PHOTO GALLERY CATEGORY ITEMS ──
  { id: 1, category: "photos", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1664466909_9bc7b4a1f3470e08a6e2.jpg", caption: "Common Service Centre using BharatNet broadband" },
  { id: 2, category: "photos", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1664467038_bd79fad3d3a9a8031046.jpg", caption: "e-Services made accessible at Common Service Centre through BharatNet broadband" },
  { id: 3, category: "photos", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1664467096_b7f0c1e20d1fe79a4c47.jpg", caption: "Biometric services accessible on BharatNet infrastructure" },
  { id: 4, category: "photos", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1664467283_bb65251b15704edf1a04.jpg", caption: "Students studying at home using BharatNet broadband" },
  { id: 5, category: "photos", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1664467347_222b262ed73c6bab3c6a.jpg", caption: "Internet accessible to students at home through BharatNet" },
  { id: 6, category: "photos", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1664467404_af732e45fe1176dbd936.jpg", caption: "Public Distribution Services using BharatNet" },
  { id: 7, category: "photos", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1664467527_57b5e5ae63fa621055bc.jpg", caption: "Connecting Gram Panchayats with high-speed internet" },
  { id: 8, category: "photos", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1664467695_c277593cd5d48da1b431.jpg", caption: "Students can now access internet at a click" },
  { id: 9, category: "photos", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1664467867_a86324c34318b36dc1c3.jpg", caption: "Citizens can connect using internet services provided on infrastructure of BharatNet" },
  { id: 10, category: "photos", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1664468178_842bd310d2a8f7517bb0.jpg", caption: "e-Payments are now easier as internet connectivity is reaching rural areas" },
  { id: 11, category: "photos", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1664468225_16d25501027ab7aba985.jpg", caption: "Internet made accessible in schools under BharatNet" },
  { id: 12, category: "photos", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1664468635_8542585f366524ed9da6.jpg", caption: "Students can study anywhere using internet services provided under BharatNet" },
  { id: 13, category: "photos", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1664468695_b83e5bf088ce43f2dbbb.jpg", caption: "Teacher using BharatNet broadband to teach students in school" },
  { id: 14, category: "photos", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1664469130_0d9cbb8269d33239373e.jpg", caption: "POS Machine can be used at ration shops" },
  { id: 15, category: "photos", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1664469292_c74c64b043324bdd69c3.jpg", caption: "Internet services under BharatNet has helped students with their studies" },
  { id: 16, category: "photos", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1664469388_a2acb4b277d22addd4ec.jpg", caption: "BharatNet is empowering people in Rural and Remote Areas" },
  { id: 17, category: "photos", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1664469633_4ba73613b2337a0cd936.jpg", caption: "Field Officers splicing optical fibre" },
  { id: 18, category: "photos", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1664469703_882cac71dff5a87b3f2b.jpg", caption: "Laying of Submarine Optical Fibre" },
  { id: 19, category: "photos", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1664469734_280eccbbca7ab10b6723.jpg", caption: "Workers laying Optical Fibre for CANI project" },
  { id: 20, category: "photos", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1664469839_76955ba24154c7aec2f1.jpg", caption: "Submarine Optical Fibre - CANI Project" },
  { id: 21, category: "photos", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1664471029_a69d633c2809ed82ed9c.jpg", caption: "Submarine Optical Fibre Deployment" },
  { id: 22, category: "photos", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1778691643_d12af648bd4750822a06.jpg", caption: "Agreement signing for implementation of ABP in the state of Andhra Pradesh" },

  // ── INFOGRAPHICS CATEGORY ITEMS ──
  { id: 23, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1661346481_5d8260ed1af51a898b9b.jpg", caption: "USOF signs MoU to provide BharatNet services" },
  { id: 24, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1661346514_e117cbc5c62242e0b624.jpg", caption: "Bridging the Digital Divide with BharatNet Overview" },
  { id: 25, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1661346520_d02b40cadba893c4fcfa.jpg", caption: "Optical Fiber Network grid spread across Tamil Nadu" },
  { id: 26, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1661346526_4b6a6d2d1993da0d670e.jpg", caption: "4G mobile connectivity booms in Gadhchiroli district" },
  { id: 27, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1661346533_1255af6ea087f2cf3642.jpg", caption: "Nadabet border outpost in Gujarat gets internet access" },
  { id: 28, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1661346541_9867b361308696196b98.jpg", caption: "Far-Flung rural Sikkim segments get internet using VSAT technology" },
  { id: 29, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1661346548_8c8e360814a3816f480b.jpg", caption: "Strengthening strategic telecom setups at national border areas" },
  { id: 30, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1661346553_7612d00e16aacfec39c4.jpg", caption: "Assam rural clusters receive last mile connectivity architecture" },
  { id: 31, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1661346560_fb47b69431df626f2e7c.jpg", caption: "Boosting high-speed last-mile link connectivity in Meghalaya hills" },
  { id: 32, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1661346566_1f6362fb09385d79fc13.jpg", caption: "Tamil Nadu Fiber Net Corporation (TANFINET) implementation blueprint" },
  { id: 33, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1661346570_ae90e5f032584f4014b3.jpg", caption: "Tourist attractions in Lahaul & Spiti valley get dedicated mobile towers" },
  { id: 34, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1664467403_f138aefd4e9be64ae0ef.jpg", caption: "USOF framework ensuring mobile & internet connectivity in LWE areas" },
  { id: 35, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1664467411_9b67e098e6a97656fcbc.jpg", caption: "High-Speed broadband statistics under #DigitalInclusion campaign" },
  { id: 36, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1664467492_c1df3eaf0c6b1aa802f7.jpg", caption: "Ringing bells in North-Eastern Hills, cellular mobile network density enhanced" },
  { id: 37, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1664467505_2feb0c4c37e7c100fa7b.jpg", caption: "Making rural mobile and data broadband tariff services affordable" },
  { id: 38, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1664467531_b55332b0631a1aad4513.jpg", caption: "Capital disbursement released for Submarine OFC layouts in A&N islands" },
  { id: 39, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1664467539_fe2d6994cf117364e1ba.jpg", caption: "Disbursement for BharatNet project in last decade" },
  { id: 40, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1664467683_eaf522621af18067787a.jpg", caption: "Optical fiber connectivity grid layout for 6 lakh gram panchayats" },
  { id: 41, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1664467701_4afe0b36e517227d62b2.jpg", caption: "4G network access footprints for remote areas of Assam & Arunachal" },
  { id: 42, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1664467728_d2cf60af1d95c799b68f.jpg", caption: "Conquering the hills of Meghalaya mobile network density layouts" },
  { id: 43, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1664467746_610990e71c6eb2f03296.jpg", caption: "Faster internet and better mobile cellular connectivity framework mapping" },
  { id: 44, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1672216093_0f81be2292286ea7fb93.jpeg", caption: "Digital Infrastructure Milestone Overview Data" },
  { id: 45, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1672216433_57e9078546a6f098d4d7.jpeg", caption: "Comprehensive Telecom Evolution Statistics Map" },
  { id: 46, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1672216470_ac1f4d5024ed48a663b2.jpeg", caption: "Ecosystem Integration Analytics Metrics Dashboard" },
  { id: 47, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1672216501_75496b0766e32dd899f8.png", caption: "Amended BharatNet Progress Pipeline Infograph" },
  { id: 48, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1672216529_ca8f224caedf2db43743.jpeg", caption: "Rural Penetration Mapping Status" },
  { id: 49, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1672827058_2f681153fcb7da83c83c.jpeg", caption: "Universal Connectivity Milestone Records" },
  { id: 50, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1675144436_3755d6b900cef5ab0561.jpeg", caption: "USOF's Deep-Sea Island Connectivity Strategic Blueprint" },
  { id: 51, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1675144657_f7547b03e1a13a5b4e6b.jpg", caption: "Connecting Lakshadweep Archipelago to Mainland India Grid" },
  { id: 52, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1675144706_69939772236158daaebf.jpg", caption: "4G Saturation Phase Ingestion Pipeline Map" },
  { id: 53, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1675144867_febeb2dd8b6d256429e2.jpg", caption: "Enabling Inclusive Digital Interventions in Rural India" },
  { id: 54, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1675144889_07727aac6f527ed34ec9.jpg", caption: "Left Wing Extremism (LWE) Phase-II Strategic Infrastructure Upgrades" },
  { id: 55, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1682417862_f4f1db24e9d4e9867e7d.jpeg", caption: "Cellular Tower Rollout Performance Parameters" },
  { id: 56, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1682417923_fa24c4d151d596244321.png", caption: "High-Speed Backbone Fiber Ingestion Metrics" },
  { id: 57, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1705574801_8be6cf2322be21dfb73f.jpeg", caption: "Digital Bharat Nidhi ensuring tribal mobile coverage via PM JANMAN" },
  { id: 58, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1705574836_427e82eea00df525ef8b.jpeg", caption: "DBN commitment to deploy mobile towers across 3,800 PVTG villages under PM-JANMAN" },
  { id: 59, category: "infographics", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1742380318_cc6a2a18b333d22272fe.jpeg", caption: "Telecom Technology Innovation Grants Mapping Statistics" },

  // ── VIDEO CATEGORY ITEMS ──
  { id: 60, category: "videos", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1664520281_3fc2c5571b4a099c4365.png", caption: "USOF's untiring commitment makes communications for the people of Meghalaya easier.", isVideo: true, videoUrl: "https://www.youtube.com/embed/xyz123" },
  { id: 61, category: "videos", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1664517137_5bd3f7a59033ed0c2a28.png", caption: "#USOF | Submarine Optical Fiber Cable Helps Local Business Flourish In Andaman & Nicobar Islands", isVideo: true, videoUrl: "https://www.youtube.com/embed/abc456" },
  { id: 62, category: "videos", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1664517289_b4e0cfdae7a45d7e31ad.png", caption: "#BharatNet - Creating New Horizons in the Educational Landscape", isVideo: true, videoUrl: "https://www.youtube.com/embed/def789" },
  { id: 63, category: "videos", src: "https://usof.gov.in/web_assets/img/gallery/image_gallery/1705575344_294403f421afa7389b71.jpeg", caption: "PM JANMAN | Digital Bharat Nidhi ensuring mobile coverage for PVTGs", isVideo: true, videoUrl: "https://www.youtube.com/embed/ghi012" },
];

export default function MediaGalleryPage() {
  const [activeTab, setActiveTab] = React.useState("photos");
  const [lightboxIndex, setLightboxIndex] = React.useState<number | null>(null);
  const [showVideoModal, setShowVideoModal] = React.useState<number | null>(null);
  const [isZoomed, setIsZoomed] = React.useState(false);

  const filteredItems = MEDIA_STREAM.filter((item) => item.category === activeTab);

  const openLightbox = (id: number) => {
    const item = MEDIA_STREAM.find((i) => i.id === id);
    if (item?.isVideo && item.videoUrl) {
      setShowVideoModal(id);
      return;
    }
    const globalIndex = MEDIA_STREAM.findIndex((item) => item.id === id);
    setLightboxIndex(globalIndex);
    setIsZoomed(false);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    setShowVideoModal(null);
    setIsZoomed(false);
  };

  const navigateLightbox = (direction: "prev" | "next", e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;

    let nextIndex = direction === "next" ? lightboxIndex + 1 : lightboxIndex - 1;

    while (nextIndex >= 0 && nextIndex < MEDIA_STREAM.length) {
      if (MEDIA_STREAM[nextIndex].category === activeTab && !MEDIA_STREAM[nextIndex].isVideo) {
        setLightboxIndex(nextIndex);
        setIsZoomed(false);
        return;
      }
      direction === "next" ? nextIndex++ : nextIndex--;
    }
  };

  const getVideoEmbedUrl = (videoUrl?: string) => {
    if (!videoUrl) return null;
    if (videoUrl.includes("watch?v=")) {
      const videoId = videoUrl.split("v=")[1]?.split("&")[0];
      return `https://www.youtube.com/embed/${videoId}`;
    }
    return videoUrl;
  };

  const toggleZoom = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsZoomed(!isZoomed);
  };

  // Keyboard navigation
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex !== null) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") navigateLightbox("prev", e as any);
        if (e.key === "ArrowRight") navigateLightbox("next", e as any);
      }
      if (showVideoModal !== null && e.key === "Escape") closeLightbox();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, showVideoModal]);

  // Prevent body scroll when modal is open
  React.useEffect(() => {
    if (lightboxIndex !== null || showVideoModal !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [lightboxIndex, showVideoModal]);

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
              <span className="text-white font-medium">Media Gallery</span>
            </nav>
          </div>

          <div className="max-w-3xl">
            <h1 className="text-[34px] font-bold text-white tracking-tight leading-[1.15]">Media Gallery</h1>
            <div className="w-16 h-1 my-5" style={{ background: T.saffron, borderRadius: 1 }} />
            <p className="text-base md:text-lg text-white/80 leading-relaxed max-w-2xl">
              Official visual directory capturing digital transformations, infrastructure rollouts, and field deployments under Digital Bharat Nidhi (DBN).
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: WORKSPACE HUB LINK COUPLER ── */}
      <main className="w-full py-12 px-4 sm:px-6 lg:px-8 bg-gray-50/50 flex-1">
        <div className="max-w-7xl mx-auto lg:px-10 space-y-10">
          
          {/* CATEGORY SWITCH RACKS */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {HUB_CATEGORIES.map((cat) => {
              const IconComponent = cat.icon;
              const isSelected = activeTab === cat.id;
              const count = MEDIA_STREAM.filter(m => m.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className="p-5 flex items-center justify-between bg-white border border-gray-200 shadow-xs transition-all hover:-translate-y-0.5 text-left group"
                  style={{ borderRadius: T.radiusCard }}
                >
                  <div className="flex items-center gap-4">
                    <div 
                      className="w-12 h-12 rounded-xl flex items-center justify-center transition-all group-hover:scale-105 duration-200"
                      style={{ 
                        backgroundColor: isSelected ? T.primary : T.primaryLt,
                        color: isSelected ? T.white : T.primary
                      }}
                    >
                      <IconComponent size={22} />
                    </div>
                    <div>
                      <h3 className="text-sm font-black text-gray-800 tracking-tight">{cat.title}</h3>
                      <p className="text-xs text-gray-400 font-medium mt-0.5">DBN Media Stream</p>
                    </div>
                  </div>
                  <span 
                    className="text-xs font-bold px-2.5 py-1 rounded-sm border"
                    style={{
                      backgroundColor: isSelected ? T.primaryLt : "transparent",
                      borderColor: isSelected ? "#BEE3F8" : T.border,
                      color: isSelected ? T.primary : "#718096"
                    }}
                  >
                    {count} Items
                  </span>
                </button>
              );
            })}
          </div>

          {/* DYNAMIC FILTER BLOCK GRID VIEW */}
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-gray-200 pb-3">
              <h2 className="text-sm font-black text-gray-400 tracking-widest uppercase">
                Displaying: {activeTab === "photos" ? "Photo Gallery" : activeTab === "infographics" ? "Infographics" : "Video Archive"}
              </h2>
              <span className="text-[11px] text-gray-400 font-bold flex items-center gap-1.5 bg-white border px-3 py-1 rounded-sm shadow-2xs">
                <Calendar size={12} /> As on 13 May-26
              </span>
            </div>

            {filteredItems.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 pt-2">
                {filteredItems.map((item) => (
                  <div 
                    key={item.id} 
                    className="group bg-white border border-gray-200 p-2.5 shadow-3xs cursor-pointer overflow-hidden transition-all hover:shadow-md flex flex-col justify-between"
                    style={{ borderRadius: 6 }}
                    onClick={() => openLightbox(item.id)}
                  >
                    {/* Visual Asset Shell */}
                    <div className="relative aspect-video w-full overflow-hidden bg-gray-100 rounded-xs">
                      <img 
                        src={item.src} 
                        alt={item.caption} 
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        loading="lazy"
                      />
                      {item.isVideo ? (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
                            <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[20px] border-l-[#18478F] border-b-[12px] border-b-transparent ml-1"></div>
                          </div>
                        </div>
                      ) : (
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      )}
                      {/* Interactive Mask Overlay */}
                      <div className="absolute inset-0 bg-slate-900/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <div className="w-9 h-9 rounded-full bg-white/95 flex items-center justify-center text-slate-800 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 shadow-lg">
                          {item.isVideo ? <Video size={16} /> : <Eye size={16} />}
                        </div>
                      </div>
                    </div>

                    {/* Metadata Content Descriptor */}
                    {item.caption ? (
                      <div className="mt-3 px-1">
                        <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed font-semibold antialiased">
                          {item.caption}
                        </p>
                        {item.isVideo && (
                          <span className="text-[10px] text-blue-600 font-medium mt-1 inline-block">▶ Watch Video</span>
                        )}
                      </div>
                    ) : (
                      <div className="mt-3 px-1 text-center text-[10px] text-gray-300 italic">No Caption Assigned</div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white p-16 text-center border border-gray-200 rounded-xl text-sm font-semibold text-gray-400 shadow-3xs">
                No active media streams found in the server data logs.
              </div>
            )}
          </section>

        </div>
      </main>

      {/* ── SECTION 3: ENHANCED IMMERSIVE LIGHTBOX MODAL ── */}
      {lightboxIndex !== null && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4 transition-all duration-500 animate-in fade-in"
          onClick={closeLightbox}
          style={{
            animation: 'fadeIn 0.3s ease-out'
          }}
        >
          <style jsx>{`
            @keyframes fadeIn {
              from { opacity: 0; }
              to { opacity: 1; }
            }
            @keyframes scaleIn {
              from { transform: scale(0.95); opacity: 0; }
              to { transform: scale(1); opacity: 1; }
            }
            @keyframes slideUp {
              from { transform: translateY(20px); opacity: 0; }
              to { transform: translateY(0); opacity: 1; }
            }
          `}</style>

          {/* Top Controls Bar */}
          <div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black/80 to-transparent z-50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-white/60 text-xs font-medium tracking-wider uppercase">
                {lightboxIndex + 1} / {filteredItems.length}
              </span>
              <span className="w-px h-4 bg-white/20" />
              <span className="text-white/40 text-xs">
                {activeTab === "photos" ? "📷 Photo" : activeTab === "infographics" ? "📊 Infographic" : "🎬 Video"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={toggleZoom}
                className="text-white/60 hover:text-white p-2 rounded-lg hover:bg-white/10 transition-all"
                title={isZoomed ? "Zoom Out" : "Zoom In"}
              >
                {isZoomed ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
              </button>
              <button
                onClick={closeLightbox}
                className="text-white/60 hover:text-white p-2 rounded-lg hover:bg-white/10 transition-all"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="relative w-full max-w-6xl flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
            
            {/* Left Navigation */}
            <button
              onClick={(e) => navigateLightbox("prev", e)}
              className="absolute left-0 z-40 text-white/40 hover:text-white bg-white/5 hover:bg-white/10 p-3 rounded-full transition-all border border-white/10 backdrop-blur-sm -translate-x-4 hover:scale-110"
            >
              <ChevronLeft size={28} />
            </button>

            {/* Image Display */}
            <div className="relative w-full flex justify-center">
              <div 
                className={`transition-all duration-500 ease-out ${
                  isZoomed ? 'scale-150 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
                }`}
                style={{
                  maxHeight: '75vh',
                  animation: 'scaleIn 0.4s ease-out'
                }}
                onClick={toggleZoom}
              >
                <img 
                  src={MEDIA_STREAM[lightboxIndex].src} 
                  alt={MEDIA_STREAM[lightboxIndex].caption} 
                  className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl"
                  style={{
                    boxShadow: '0 25px 50px -12px rgba(0,0,0,0.8)'
                  }}
                />
                
                {/* Image Counter Badge */}
                <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm text-white/80 text-xs px-3 py-1.5 rounded-full border border-white/10">
                  {lightboxIndex + 1} / {filteredItems.length}
                </div>
              </div>
            </div>

            {/* Right Navigation */}
            <button
              onClick={(e) => navigateLightbox("next", e)}
              className="absolute right-0 z-40 text-white/40 hover:text-white bg-white/5 hover:bg-white/10 p-3 rounded-full transition-all border border-white/10 backdrop-blur-sm translate-x-4 hover:scale-110"
            >
              <ChevronRight size={28} />
            </button>
          </div>

          {/* Bottom Info Panel */}
          {MEDIA_STREAM[lightboxIndex].caption && (
            <div 
              className="absolute bottom-12 left-1/2 -translate-x-1/2 max-w-2xl w-full px-6"
              style={{ animation: 'slideUp 0.5s ease-out 0.2s both' }}
            >
              <div className="bg-black/60 backdrop-blur-xl px-6 py-4 rounded-2xl border border-white/10 shadow-2xl text-center">
                <div className="flex items-center justify-center gap-2 mb-1.5">
                  <Info size={14} className="text-white/40" />
                  <span className="text-[10px] text-white/40 uppercase tracking-widest font-medium">Caption</span>
                </div>
                <p className="text-sm font-medium text-white/95 leading-relaxed antialiased">
                  {MEDIA_STREAM[lightboxIndex].caption}
                </p>
              </div>
            </div>
          )}

          {/* Thumbnail Navigation Strip */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 overflow-x-auto max-w-[80%] px-4 py-2 bg-black/40 backdrop-blur-sm rounded-full border border-white/5">
            {filteredItems.slice(0, 12).map((item, idx) => {
              const isActive = MEDIA_STREAM[lightboxIndex]?.id === item.id;
              const globalIdx = MEDIA_STREAM.findIndex(i => i.id === item.id);
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setLightboxIndex(globalIdx);
                    setIsZoomed(false);
                  }}
                  className={`relative flex-shrink-0 w-12 h-12 rounded-lg overflow-hidden transition-all ${
                    isActive ? 'ring-2 ring-white/80 scale-110' : 'ring-1 ring-white/20 hover:ring-white/50'
                  }`}
                >
                  <img 
                    src={item.src} 
                    alt="" 
                    className="w-full h-full object-cover"
                  />
                  {item.isVideo && (
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <div className="w-4 h-4 rounded-full bg-white/80 flex items-center justify-center">
                        <div className="w-0 h-0 border-t-[5px] border-t-transparent border-l-[8px] border-l-black border-b-[5px] border-b-transparent ml-0.5"></div>
                      </div>
                    </div>
                  )}
                </button>
              );
            })}
            {filteredItems.length > 12 && (
              <div className="flex-shrink-0 text-white/40 text-xs font-medium px-2">
                +{filteredItems.length - 12}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── VIDEO MODAL ── */}
      {showVideoModal !== null && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4 transition-all duration-500 animate-in fade-in"
          onClick={closeLightbox}
        >
          <div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black/80 to-transparent z-50 flex items-center justify-end">
            <button
              onClick={closeLightbox}
              className="text-white/60 hover:text-white p-2 rounded-lg hover:bg-white/10 transition-all"
            >
              <X size={20} />
            </button>
          </div>

          <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <div className="relative pt-[56.25%] bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              {(() => {
                const item = MEDIA_STREAM.find(i => i.id === showVideoModal);
                const embedUrl = getVideoEmbedUrl(item?.videoUrl);
                return embedUrl ? (
                  <iframe
                    src={embedUrl}
                    className="absolute inset-0 w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-white/60">
                    <p>Video unavailable</p>
                  </div>
                );
              })()}
            </div>
            {(() => {
              const item = MEDIA_STREAM.find(i => i.id === showVideoModal);
              return item?.caption ? (
                <div className="mt-4 bg-black/60 backdrop-blur-xl px-6 py-4 rounded-2xl border border-white/10 shadow-xl text-center">
                  <p className="text-sm font-medium text-white/95 leading-relaxed antialiased">
                    {item.caption}
                  </p>
                </div>
              ) : null;
            })()}
          </div>
        </div>
      )}

    </div>
  );
}