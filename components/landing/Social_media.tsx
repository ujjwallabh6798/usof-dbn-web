// @ts-nocheck
"use client"

/*
 * social_media.tsx
 * ─────────────────────────────────────────────────────────────────────────
 * DBIM v3 + GIGW 3.0 compliant "In Social Media" section.
 *
 * UPDATED: Content is now driven by local static data (SOCIAL_POSTS below)
 * instead of hardcoded dummy markup. No API, no OAuth, no embeds, no
 * scraping — every post and "View All" link opens the real official
 * social media URL in a new tab. Visual design is unchanged.
 *
 * ── HOW TO FILL IN REAL POSTS ─────────────────────────────────────────
 * Open each official account in a logged-in browser (bots are blocked
 * from reading individual posts on X/Instagram/Facebook and from reading
 * YouTube's upload list, so this has to be copied by hand):
 *   YouTube   https://www.youtube.com/@DigitalBharatNidhi
 *   X         https://x.com/USOF_India
 *   Instagram https://www.instagram.com/USOF_India/
 *   Facebook  https://www.facebook.com/share/1CyCX57uCA/?mibextid=wwXIfr
 * For each post: save its image into /public/images/social/<platform>/,
 * copy its share-link into `url`, copy its text into `title`/`description`,
 * and type the relative date you see into `date`. Replace the PLACEHOLDER
 * entries below — the shape stays identical so nothing else needs to change.
 * ─────────────────────────────────────────────────────────────────────────
 */

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import {
  ExternalLink,
  Play,
  ImageIcon,
} from "lucide-react"
import { ArrowRight } from "lucide-react"

const T = {
  primary: "#18478F",
  key: "#0A2240",
  saffron: "#F06200",
  focus: "#FFC107", // DBIM Mustard Yellow Focus
  text: "#150202",
  grey3: "#606060",
  grey1: "#C6C6C6",
  white: "#FFFFFF",
  border: "#E4E7EC",
  bgLight: "#F8FAFC",
  radiusCard: 6,         // DBIM standard card corner radius
  radiusBtn: 4,         // DBIM standard element/button radius
}

/* ═══════════════════════ OFFICIAL ACCOUNTS ═══════════════════════ */
/* Single source of truth for every "View All" link. Confirmed live. */
const PROFILE_URLS = {
  X: "https://x.com/USOF_India",
  YouTube: "https://www.youtube.com/@DigitalBharatNidhi",
  Facebook: "https://www.facebook.com/share/1CyCX57uCA/?mibextid=wwXIfr",
  Instagram: "https://www.instagram.com/USOF_India/",
} as const

/* ═══════════════════════ LOCAL STATIC CONTENT ═══════════════════════ */
/* This is the ONLY place you edit to change what shows on the page.   */
type Platform = "X" | "YouTube" | "Facebook" | "Instagram"

interface SocialPost {
  id: string
  platform: Platform
  title: string
  description: string
  image: string          // path under /public, e.g. "/images/social/youtube/video1.jpg"
  url: string             // direct link to the ORIGINAL post
  date: string             // relative time shown on the post, e.g. "2h", "3d ago"
  meta?: string             // optional: "1.2K views", "98 reactions · 12 comments" etc.
}

const SOCIAL_POSTS: SocialPost[] = [
  // ──────────────── X (TWITTER) — @USOF_India ────────────────
  {
    id: "x-1",
    platform: "X",
    title: "Digital Bharat Nidhi Expanding Rural Connectivity",
    description:
      "Digital Bharat Nidhi continues to strengthen digital infrastructure by connecting rural and remote regions with reliable broadband and mobile connectivity across India.",
    image: "twitter.png",
    url: "https://x.com/USOF_India",
    date: "2d",
  },

  // ──────────────── YOUTUBE — @DigitalBharatNidhi ────────────────
  {
    id: "yt-1",
    platform: "YouTube",
    title: "Launch of PMIS Mobile App | Real-Time Telecom Project Monitoring",
    description: "",
    image: "/youtube_two.png",
    url: "https://www.youtube.com/watch?v=4FkmECgGcuo",
    date: "1 year ago",
    meta: "303 views",
  },
  {
    id: "yt-2",
    platform: "YouTube",
    title: "USOF | Expanding Mobile Connectivity Nationwide",
    description:
      "Highlighting Digital Bharat Nidhi's efforts to expand mobile connectivity across India.",
    image: "/youtube_one.png",
    url: "https://www.youtube.com/watch?v=XH4qXsNnOQw",
    date: "1 year ago",
    meta: "247 views",
  },
  {
    id: "yt-3",
    platform: "YouTube",
    title: "PM JANMAN | Digital Bharat Nidhi Ensuring Mobile Connectivity",
    description:
      "Digital Bharat Nidhi supporting connectivity initiatives under the PM JANMAN programme.",
    image: "thumbnail.png",
    url: "https://www.youtube.com/watch?v=n8ySbpqjBeQ",
    date: "2 years ago",
    meta: "454 views",
  },

  // ──────────────── FACEBOOK — DBN Page ────────────────
  // ──────────────── FACEBOOK — DBN Page ────────────────

  {
    id: "fb-1",
    platform: "Facebook",
    title: "Hon'ble PM Unveils India's Swadeshi 4G Network",
    description:
      "Hon'ble PM has unveiled India's Swadeshi 4G Network – a milestone in #AtmanirbharBharat that will connect every corner of the nation. The initiative acts as a digital bridge for rural India, ensuring no village is left behind in the telecom revolution.",
    image: "/facebook_one.jpg",
    url: "https://www.facebook.com/UniversalServiceObligationFundIndia?mibextid=wwXIfr&rdid=KHYs5KdXr2UVCi2U&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1CyCX57uCA%2F%3Fmibextid%3DwwXIfr#",
    date: "27 September 2025",
  },
  {
    id: "fb-2",
    platform: "Facebook",
    title: "DBN Powering 4G Connectivity in Northeast India",
    description:
      "From villages to valleys, Northeast is fast tracking towards a better and brighter future. Digital Bharat Nidhi (DBN) is expanding 4G connectivity across the Northeast region, strengthening digital infrastructure and connecting remote communities.",
    image: "/facebook_two.jpg",
    url: "https://www.facebook.com/UniversalServiceObligationFundIndia/posts/pfbid0er9qZ5gvk6QrJd12e6rAVBnRPqox2tuxASo7LaDF5pQdUCJepJs1US9K4Pdt65vUl",
    date: "3 September 2025",
  },
  // ──────────────── INSTAGRAM — @USOF_India ────────────────
  {
    id: "ig-1",
    platform: "Instagram",
    title: "BharatNet Powering India's Digital Future",
    description:
      "BharatNet is empowering communities by expanding digital connectivity and enabling access to education, healthcare, and online services across rural India.",
    image: "/insta_one.png",
    url: "https://www.instagram.com/usof_india/",
    date: "September 2025",
  },
  {
    id: "ig-3",
    platform: "Instagram",
    title: "Digital Bharat Nidhi Driving India's Broadband Revolution",
    description:
      "Digital Bharat Nidhi is accelerating India's broadband revolution by expanding digital connectivity, empowering rural communities, and enabling greater access to digital opportunities across the country.",
    image: "/insta_two.png",
    url: "https://www.instagram.com/usof_india/",
    date: "September 2025",
  }
]

function getPosts(platform: Platform, limit = 4) {
  return SOCIAL_POSTS.filter((p) => p.platform === platform).slice(0, limit)
}

/* ═══════════════════════ BRAND ICONS (unchanged) ═══════════════════════ */
const BrandIcons = {
  X: () => (
    <svg className="w-4 h-4 text-black" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  YouTube: () => (
    <svg className="w-4 h-4 text-[#FF0000]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.508 9.388.508 9.388.508s7.517 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  ),
  Facebook: () => (
    <svg className="w-4 h-4 text-[#1877F2]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  ),
  Instagram: () => (
    <svg className="w-4 h-4 text-[#E1306C]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}

/* ═══════════════════════ SHARED SHELL (unchanged) ═══════════════════════ */
function FeedColumnWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="flex flex-col p-3 border bg-white shadow-sm h-[340px] overflow-hidden"
      style={{ borderColor: T.border, borderRadius: T.radiusCard }}
    >
      {children}
    </div>
  )
}

function FeedHeader({ brand, title, viewAllUrl }: { brand: "X" | "YouTube" | "Facebook" | "Instagram", title: string, viewAllUrl: string }) {
  const Icon = BrandIcons[brand]
  return (
    <div className="flex items-center justify-between pb-2 mb-2 border-b shrink-0" style={{ borderColor: T.border }}>
      <div className="flex items-center gap-1.5">
        <Icon />
        <span className="text-[12px] font-bold tracking-tight" style={{ color: T.key }}>{title}</span>
      </div>
      <Link
        href={viewAllUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[10px] font-semibold flex items-center gap-1 hover:underline rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1"
        style={{ color: T.primary, outlineColor: T.focus }}
      >
        View All <ExternalLink size={10} />
      </Link>
    </div>
  )
}

/** <img> with graceful fallback if a local image hasn't been added to /public yet. */
function SafeImg({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = React.useState(false)
  if (!src || failed) {
    return (
      <div className={`flex items-center justify-center bg-slate-100 ${className ?? ""}`}>
        <ImageIcon size={16} className="text-slate-300" />
      </div>
    )
  }
  return (
    <img src={src} alt={alt} className={className} loading="lazy" onError={() => setFailed(true)} />
  )
}

function EmptyState({ platform }: { platform: string }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center gap-2 py-6">
      <ImageIcon size={20} className="text-slate-300" />
      <p className="text-[11px] text-slate-400 leading-snug">
        No {platform} posts added yet.
        <br />
        Add entries to SOCIAL_POSTS above.
      </p>
    </div>
  )
}

/* ═══════════════════════ MAIN COMPONENT ═══════════════════════ */
export default function SocialMediaFeeds() {
  const xPosts = getPosts("X")
  const ytPosts = getPosts("YouTube")
  const fbPosts = getPosts("Facebook")
  const igPosts = getPosts("Instagram")

  return (
    <section
      className="w-full py-6 px-4 md:px-8 relative overflow-hidden"
      style={{ backgroundColor: T.bgLight }}
    >
      <div className="max-w-7xl mx-auto px-0 lg:px-10 relative z-10">

        {/* ── Heading Section with Vector Artwork ──────── */}
        <div className="flex items-end justify-between border-b border-gray-100 pb-4 mb-6 relative min-h-[90px]">
          <div className="relative z-10">
            <div className="flex items-center gap-2 select-none" aria-hidden="true">
              <span className="w-4 h-1 bg-[var(--dbim-saffron,#F06200)] rounded-xs" />
              <span className="text-[var(--dbim-saffron,#F06200)] font-bold text-xs tracking-wider">
                Stay Connected
              </span>
            </div>

            <h2
              className="text-2xl md:text-3xl font-bold tracking-tight leading-tight mt-1.5"
              style={{ color: "var(--dbim-blue-500)" }}
            >
              In Social Media
            </h2>

            <div className="w-12 h-1 bg-[var(--dbim-saffron,#F06200)] mt-2" />
          </div>

          <div className="hidden md:block absolute right-0 bottom-0 w-[300px] h-[150px] pointer-events-none select-none z-0 opacity-85">
            <Image
              src="/key_offerings_bg.png"
              alt="Social Media Technical Grid Backdrop Illustration"
              fill
              priority
              className="object-contain object-bottom opacity-70"
            />
          </div>

          <div className="relative z-10 pb-1">
            <Link
              href="https://usof.gov.in/en/social-media"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-bold flex items-center gap-1 transition-colors duration-150 hover:opacity-80 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
              style={{ color: "var(--dbim-blue-500)", outlineColor: T.focus }}
            >
              View All <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        {/* 4-Column Grid - Compact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 items-stretch">

          {/* ════ COLUMN 1: X (TWITTER) ════ */}
          <FeedColumnWrapper>
            <FeedHeader brand="X" title="X (Twitter)" viewAllUrl={PROFILE_URLS.X} />
            <div className="flex-1 overflow-y-auto pr-1 space-y-3 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-gray-300 hover:scrollbar-thumb-gray-400">
              {xPosts.length === 0 ? (
                <EmptyState platform="X (Twitter)" />
              ) : (
                xPosts.map((post, i) => (
                  <Link
                    key={post.id}
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block space-y-1.5 -mx-1 px-1 py-1 rounded-md hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 ${i !== xPosts.length - 1 ? "border-b pb-2" : ""}`}
                    style={{ borderColor: T.border, outlineColor: T.focus }}
                  >
                    <div className="flex items-center gap-1.5">
                      <div className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-[8px]">DBN</div>
                      <div className="flex flex-col text-[10px]">
                        <span className="font-bold">Digital Bharat Nidhi ✓</span>
                        <span style={{ color: T.grey3 }}>@USOF_India · {post.date}</span>
                      </div>
                    </div>
                    <p className="text-[11px] leading-relaxed">{post.description || post.title}</p>
                    {post.image && (
                      <div className="h-42 rounded-md bg-slate-100 overflow-hidden" style={{ borderRadius: T.radiusBtn }}>
                        <SafeImg src={post.image} alt={post.title} className="w-full h-full object-cover" />
                      </div>
                    )}
                  </Link>
                ))
              )}
            </div>
          </FeedColumnWrapper>

          {/* ════ COLUMN 2: YOUTUBE GALLERY ════ */}
          <FeedColumnWrapper>
            <FeedHeader brand="YouTube" title="YouTube Feed" viewAllUrl={PROFILE_URLS.YouTube} />
            <div className="flex-1 overflow-y-auto pr-1 space-y-3 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-gray-300 hover:scrollbar-thumb-gray-400">
              {ytPosts.length === 0 ? (
                <EmptyState platform="YouTube" />
              ) : (
                ytPosts.map((post) => (
                  <Link
                    key={post.id}
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-left group cursor-pointer space-y-0.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1"
                    style={{ outlineColor: T.focus }}
                  >
                    <div className="w-full h-[70px] bg-slate-100 overflow-hidden relative" style={{ borderRadius: T.radiusBtn }}>
                      <SafeImg src={post.image} alt={post.title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                        <Play size={16} className="text-white fill-white" />
                      </div>
                    </div>
                    <h4 className="text-[11px] font-bold line-clamp-1 group-hover:text-[#18478F]">{post.title}</h4>
                    <p className="text-[9px]" style={{ color: T.grey3 }}>
                      {post.meta ? `${post.meta} · ` : ""}{post.date}
                    </p>
                  </Link>
                ))
              )}
            </div>
          </FeedColumnWrapper>

          {/* ════ COLUMN 3: FACEBOOK ════ */}
          <FeedColumnWrapper>
            <FeedHeader brand="Facebook" title="Facebook Page" viewAllUrl={PROFILE_URLS.Facebook} />
            <div className="flex-1 overflow-y-auto pr-1 space-y-3 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-gray-300 hover:scrollbar-thumb-gray-400">
              {fbPosts.length === 0 ? (
                <EmptyState platform="Facebook" />
              ) : (
                fbPosts.map((post, i) => (
                  <Link
                    key={post.id}
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block space-y-1.5 -mx-1 px-1 py-1 rounded-md hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 ${i !== fbPosts.length - 1 ? "border-b pb-2" : "pt-2 border-t"}`}
                    style={{ borderColor: T.border, outlineColor: T.focus }}
                  >
                    <div className="flex items-center gap-1.5">
                      <div className="w-6 h-6 rounded-full bg-blue-900 text-white flex items-center justify-center font-bold text-[8px]">DBN</div>
                      <div className="flex flex-col text-[10px]">
                        <span className="font-bold">Digital Bharat Nidhi ✓</span>
                        <span style={{ color: T.grey3 }}>{post.date} · 🌐</span>
                      </div>
                    </div>
                    <p className="text-[11px] leading-relaxed">{post.description || post.title}</p>
                    {post.image && (
                      <div className="h-20 bg-slate-100 overflow-hidden" style={{ borderRadius: T.radiusBtn }}>
                        <SafeImg src={post.image} alt={post.title} className="w-full h-full object-cover" />
                      </div>
                    )}
                    {post.meta && (
                      <div className="flex items-center justify-between text-[10px]" style={{ color: T.grey3 }}>
                        <span>{post.meta}</span>
                      </div>
                    )}
                  </Link>
                ))
              )}
            </div>
          </FeedColumnWrapper>

          {/* ════ COLUMN 4: INSTAGRAM ════ */}
          <FeedColumnWrapper>
            <FeedHeader brand="Instagram" title="Instagram Posts" viewAllUrl={PROFILE_URLS.Instagram} />
            <div className="flex-1 overflow-y-auto pr-1 space-y-3 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-gray-300 hover:scrollbar-thumb-gray-400">
              {igPosts.length === 0 ? (
                <EmptyState platform="Instagram" />
              ) : (
                igPosts.map((post, i) => (
                  <Link
                    key={post.id}
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block space-y-1.5 -mx-1 px-1 py-1 rounded-md hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 ${i !== igPosts.length - 1 ? "border-b pb-2" : ""}`}
                    style={{ borderColor: T.border, outlineColor: T.focus }}
                  >
                    <div className="flex items-center gap-1.5">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-amber-500 to-purple-600 p-[1px]">
                        <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-[8px] font-bold">dbn</div>
                      </div>
                      <span className="text-[10px] font-bold">usof_india</span>
                      <span className="text-[9px] ml-auto" style={{ color: T.grey3 }}>{post.date}</span>
                    </div>
                    <div className="h-24 bg-slate-100" style={{ borderRadius: T.radiusBtn }}>
                      <SafeImg src={post.image} alt={post.title} className="w-full h-full object-cover rounded-md" />
                    </div>
                    <p className="text-[10px] leading-tight line-clamp-2">
                      <span className="font-bold mr-1">usof_india</span>{post.description || post.title}
                    </p>
                  </Link>
                ))
              )}
            </div>
          </FeedColumnWrapper>

        </div>

      </div>
    </section>
  )
}