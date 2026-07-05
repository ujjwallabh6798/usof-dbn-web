"use client";

import * as React from "react";
import Link from "next/link";
import NextImage from "next/image";
import { MessageSquare, RefreshCw, CheckCircle, AlertCircle } from "lucide-react";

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

const EMOJIS = [
  { label: "Unimpressed", emoji: "😢" },
  { label: "Confused", emoji: "😕" },
  { label: "Neutral", emoji: "😐" },
  { label: "OK", emoji: "🙂" },
  { label: "Impressed", emoji: "😍" },
];

export default function FeedbackPage() {
  // Form States
  const [formData, setFormData] = React.useState({
    fname: "",
    mobilenumber: "",
    email: "",
    emoji: "",
    favourite_section: "",
    message: "",
    captcha_code: ""
  });

  const [errors, setErrors] = React.useState<{ [key: string]: string }>({});
  const [submitStatus, setSubmitStatus] = React.useState<{ type: "success" | "error"; msg: string } | null>(null);
  const [captchaRand, setCaptchaRand] = React.useState(1366023915);

  const refreshCaptcha = () => {
    setCaptchaRand(Math.floor(Math.random() * 1000000000));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const selectEmoji = (label: string) => {
    setFormData(prev => ({ ...prev, emoji: label }));
    if (errors.emoji) {
      setErrors(prev => ({ ...prev, emoji: "" }));
    }
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.fname.trim()) newErrors.fname = "Name field is required.";
    if (!formData.email.trim()) {
      newErrors.email = "Email field is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!formData.emoji) newErrors.emoji = "Please rate your website experience.";
    if (!formData.favourite_section) newErrors.favourite_section = "Please select your favorite section.";
    if (!formData.captcha_code.trim()) newErrors.captcha_code = "Verification code is required.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus(null);

    if (validateForm()) {
      // Form submission simulation
      setSubmitStatus({
        type: "success",
        msg: "Thank you! Your valued feedback has been successfully submitted to DBN."
      });
      // Reset form fields except structural properties
      setFormData({
        fname: "",
        mobilenumber: "",
        email: "",
        emoji: "",
        favourite_section: "",
        message: "",
        captcha_code: ""
      });
      refreshCaptcha();
    } else {
      setSubmitStatus({
        type: "error",
        msg: "Please correct the highlighted errors before submitting."
      });
    }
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
              <span className="text-white/75">More</span>
              <span className="text-white/40 select-none">/</span>
              <span className="text-white font-medium">Feedback</span>
            </nav>
          </div>

          <div className="max-w-3xl">
            <h1 className="text-[34px] font-bold text-white tracking-tight leading-[1.15]">Feedback Portal</h1>
            <div className="w-16 h-1 my-5" style={{ background: T.saffron, borderRadius: 1 }} />
            <p className="text-base md:text-lg text-white/80 leading-relaxed max-w-2xl">
              We would like to hear from you. Tell us about your website experience and help us construct better operational lifelines.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: CENTRAL FEEDBACK ENGINE ── */}
      <main className="w-full py-12 px-4 sm:px-6 lg:px-8 bg-gray-50/50 flex-1">
        <div className="max-w-6xl mx-auto lg:px-10">
          
          <div className="bg-white border border-gray-200 shadow-sm overflow-hidden p-6 md:p-8" style={{ borderRadius: T.radiusCard }}>
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight text-center mb-8" style={{ color: T.key }}>
              Thank You for visiting Digital Bharat Nidhi (DBN)
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Context Text Sidebar */}
              <div className="lg:col-span-5 space-y-4 text-gray-600 font-normal leading-relaxed text-sm antialiased border-b lg:border-b-0 lg:border-r border-gray-100 pb-6 lg:pb-0 lg:pr-6">
                <p>We would highly appreciate your value added inputs regarding how we can calibrate your ongoing navigation experience across our portals.</p>
                <p>In case you are experiencing specific network telemetry errors, data block validation delays, or visual framework issues, please populate the attached ledger form. Our engineering matrix stands ready to resolve systemic errors.</p>
              </div>

              {/* Core Reactive Ledger Form */}
              <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-5 text-left">
                
                {/* Status Banners */}
                {submitStatus && (
                  <div className={`p-4 rounded-lg flex items-start gap-3 border text-sm font-medium ${
                    submitStatus.type === "success" 
                      ? "bg-emerald-50 border-emerald-100 text-emerald-800" 
                      : "bg-red-50 border-red-100 text-red-800"
                  }`}>
                    {submitStatus.type === "success" ? <CheckCircle size={18} className="shrink-0 text-emerald-600 mt-0.5" /> : <AlertCircle size={18} className="shrink-0 text-red-600 mt-0.5" />}
                    <span>{submitStatus.msg}</span>
                  </div>
                )}

                {/* Name Input */}
                <div className="space-y-1.5">
                  <label htmlFor="fname" className="text-xs font-bold text-gray-700  tracking-wide">Name <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    id="fname"
                    name="fname"
                    className={`w-full px-3 py-2 text-sm bg-gray-50 border rounded-lg focus:outline-none focus:bg-white transition-all ${errors.fname ? 'border-red-300 focus:ring-1 focus:ring-red-500' : 'border-gray-200 focus:ring-1 focus:ring-blue-600'}`}
                    value={formData.fname}
                    onChange={handleInputChange}
                  />
                  {errors.fname && <p className="text-xs text-red-500 font-bold flex items-center gap-1"><AlertCircle size={12}/>{errors.fname}</p>}
                </div>

                {/* Grid Split: Mobile and Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="mobilenumber" className="text-xs font-bold text-gray-700  tracking-wide">Mobile No. <span className="text-gray-400 font-normal">(Optional)</span></label>
                    <input
                      type="text"
                      id="mobilenumber"
                      name="mobilenumber"
                      className="w-full px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:bg-white focus:ring-1 focus:ring-blue-600 transition-all"
                      value={formData.mobilenumber}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs font-bold text-gray-700  tracking-wide">Email <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      id="email"
                      name="email"
                      className={`w-full px-3 py-2 text-sm bg-gray-50 border rounded-lg focus:outline-none focus:bg-white transition-all ${errors.email ? 'border-red-300 focus:ring-1 focus:ring-red-500' : 'border-gray-200 focus:ring-1 focus:ring-blue-600'}`}
                      value={formData.email}
                      onChange={handleInputChange}
                    />
                    {errors.email && <p className="text-xs text-red-500 font-bold flex items-center gap-1"><AlertCircle size={12}/>{errors.email}</p>}
                  </div>
                </div>

                {/* Reactive Emoji Rating Star Panel */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-700  tracking-wide">Rate your website experience <span className="text-red-500">*</span></label>
                  <div className="flex flex-wrap gap-3 items-center">
                    <div className="flex bg-gray-50 border border-gray-100 p-2 rounded-xl gap-2 shadow-inner">
                      {EMOJIS.map((item) => {
                        const isSelected = formData.emoji === item.label;
                        return (
                          <button
                            type="button"
                            key={item.label}
                            onClick={() => selectEmoji(item.label)}
                            className={`text-2xl p-1.5 rounded-lg transition-all duration-150 transform hover:scale-110 active:scale-95 ${
                              isSelected ? 'bg-white shadow-sm border border-amber-200 grayscale-0 scale-105' : 'grayscale hover:grayscale-0'
                            }`}
                            title={item.label}
                          >
                            {item.emoji}
                          </button>
                        );
                      })}
                    </div>
                    {formData.emoji && (
                      <span className="text-xs font-black px-2.5 py-1 rounded bg-amber-50 text-amber-700 border border-amber-100  tracking-wide animate-fade-in">
                        {formData.emoji}
                      </span>
                    )}
                  </div>
                  {errors.emoji && <p className="text-xs text-red-500 font-bold flex items-center gap-1"><AlertCircle size={12}/>{errors.emoji}</p>}
                </div>

                {/* Favourite Section Select Dropdown */}
                <div className="space-y-1.5">
                  <label htmlFor="favourite_section" className="text-xs font-bold text-gray-700  tracking-wide">Which is your favourite section on website? <span className="text-red-500">*</span></label>
                  <select
                    name="favourite_section"
                    id="favourite_section"
                    className={`w-full px-3 py-2 text-sm bg-gray-50 border rounded-lg focus:outline-none focus:bg-white transition-all ${errors.favourite_section ? 'border-red-300 focus:ring-1 focus:ring-red-500' : 'border-gray-200 focus:ring-1 focus:ring-blue-600'}`}
                    value={formData.favourite_section}
                    onChange={handleInputChange}
                  >
                    <option value="">Select</option>
                    <option value="Homepage">Homepage</option>
                    <option value="Genesis">Genesis</option>
                    <option value="History">History</option>
                    <option value="Functions">Functions</option>
                    <option value="Know Your Minister">Know Your Minister</option>
                    <option value="Chairmans Desk">Chairman's Desk</option>
                    <option value="Constitution &amp; Powers of Administrator">Constitution &amp; Powers of Administrator</option>
                    <option value="Act &amp; Rules">Act &amp; Rules</option>
                    <option value="Who is Who">Who's Who</option>
                    <option value="On-going Schemes">On-going Schemes</option>
                    <option value="Completed Schemes">Completed Schemes</option>
                    <option value="Fund Status">Fund Status</option>
                    <option value="Subsidy Disbursement">Subsidy Disbursement</option>
                    <option value="Other">Other</option>
                  </select>
                  {errors.favourite_section && <p className="text-xs text-red-500 font-bold flex items-center gap-1"><AlertCircle size={12}/>{errors.favourite_section}</p>}
                </div>

                {/* Textarea Message Field */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-bold text-gray-700  tracking-wide">Write Message <span className="text-gray-400 font-normal">(Optional)</span></label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:bg-white focus:ring-1 focus:ring-blue-600 transition-all"
                    value={formData.message}
                    onChange={handleInputChange}
                  />
                </div>

                {/* Cryptographic Captcha Panel Grid */}
                <div className="p-4 bg-gray-50 border border-gray-100 rounded-xl space-y-3">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="space-y-1 w-full sm:w-auto">
                      <label htmlFor="captcha_code" className="text-xs font-bold text-gray-600  tracking-wide block">Enter Validation Code</label>
                      <input
                        type="text"
                        id="captcha_code"
                        name="captcha_code"
                        autoComplete="off"
                        className={`px-3 py-1.5 text-sm bg-white border rounded-lg focus:outline-none transition-all w-full sm:w-44 ${errors.captcha_code ? 'border-red-300 focus:ring-1 focus:ring-red-500' : 'border-gray-200 focus:ring-1 focus:ring-blue-600'}`}
                        value={formData.captcha_code}
                        onChange={handleInputChange}
                      />
                    </div>

                    {/* Server Static Ingestion Placeholder Visual */}
                    <div className="flex items-center gap-3">
                      <div className="bg-white border rounded-lg p-1.5 shadow-3xs flex items-center select-none" style={{ borderColor: T.border }}>
                        <img 
                          alt="Captcha Image Grid" 
                          src={`https://usof.gov.in/en/captcha?rand=${captchaRand}`} 
                          className="h-9 object-contain rounded-sm"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={refreshCaptcha}
                        className="p-2 border border-gray-200 rounded-lg bg-white text-gray-500 hover:text-blue-700 shadow-3xs transition-all hover:bg-gray-50"
                        title="Refresh Image Verification Code"
                      >
                        <RefreshCw size={14} />
                      </button>
                    </div>
                  </div>
                  {errors.captcha_code && <p className="text-xs text-red-500 font-bold flex items-center gap-1"><AlertCircle size={12}/>{errors.captcha_code}</p>}
                </div>

                {/* Submit Action Block */}
                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 text-xs font-bold text-white px-6 py-3 shadow-sm transition-all transform active:scale-98"
                    style={{ backgroundColor: T.primary, borderRadius: 6 }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = T.navActive)}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = T.primary)}
                  >
                    <MessageSquare size={14} />
                    Submit Feedback
                  </button>
                </div>

              </form>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}