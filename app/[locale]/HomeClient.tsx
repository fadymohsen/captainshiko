"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLang } from "../lang-context";
import { Navbar } from "../navbar";
import { Footer } from "../footer";
import { socialLinks } from "../social-links";
import {
  FadeUp,
  SlideIn,
  ScaleIn,
  StaggerContainer,
  StaggerItem,
  FloatingElement,
  TextReveal,
  MagneticButton,
} from "../animations";
import { ImageWithSkeleton } from "../image-with-skeleton";
import { CertificateCarousel } from "../certificates-carousel";
import { Star, Phone, Clock, CalendarCheck } from "lucide-react";
import { FollowUpTag } from "../follow-up-tag";

type Duration = "monthly" | "quarterly";

export function HomeClient({ 
  dbPlans, 
  dbTransformations,
  dbReviews = [],
  showReviewsPage = false
}: { 
  dbPlans: any[], 
  dbTransformations: any[],
  dbReviews?: any[],
  showReviewsPage?: boolean
}) {
  const { t, locale, dir, region } = useLang();
  const [duration, setDuration] = useState<Duration>("monthly");
  const [activeReviewIdx, setActiveReviewIdx] = useState(0);
  const p = t.pricing;

  const allActivePlans = dbPlans.filter(p => p.isActive).map(planData => {
    const pricing = region === "egypt"
      ? { monthly: planData.priceMonthlyEgp, quarterly: planData.priceQuarterlyEgp, currency: "EGP" }
      : { monthly: planData.priceMonthlyUsd, quarterly: planData.priceQuarterlyUsd, currency: "USD" };

    return {
      id: planData.id,
      slug: planData.slug,
      name: locale === "en" ? planData.nameEn : planData.nameAr,
      brief: locale === "en" ? planData.briefEn : planData.briefAr,
      monthly: pricing.monthly,
      monthlySale: region === "egypt" ? planData.salePriceMonthlyEgp : planData.salePriceMonthlyUsd,
      quarterly: pricing.quarterly,
      quarterlySale: region === "egypt" ? planData.salePriceQuarterlyEgp : planData.salePriceQuarterlyUsd,
      currency: pricing.currency,
      followUpFrequency: planData.followUpFrequency ?? null,
      isOnHold: planData.isOnHold ?? false,
      isBooking: planData.isBooking ?? false,
    };
  });

  const plans = allActivePlans.filter(p => !p.isBooking);
  const bookingPlans = allActivePlans.filter(p => p.isBooking);

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />

      {/* ===== HERO ===== */}
      <section className="relative min-h-screen flex items-center pt-24 pb-20 noise">
        <div className="absolute top-[20%] right-[5%] w-[400px] h-[400px] rounded-full bg-accent/15 glow-pulse pointer-events-none" />
        <div className="absolute bottom-[10%] left-[10%] w-[300px] h-[300px] rounded-full bg-accent/8 glow-pulse pointer-events-none" style={{ animationDelay: "2s" }} />

        <div className="relative max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-12 items-center">
          <SlideIn direction={dir === "rtl" ? "right" : "left"}>
            <div className="relative flex items-center justify-center">
              <div className={`absolute ${dir === "rtl" ? "right-0 translate-x-2" : "left-0 -translate-x-2"} top-1/2 -translate-y-1/2 vertical-text text-[7rem] font-black text-accent/[0.06] leading-none tracking-tight select-none hidden lg:block`}>
                FITNESS
              </div>
              <div className="relative w-full max-w-md aspect-[3/4] rounded-2xl overflow-hidden group">
                <ImageWithSkeleton
                  src="/hero-coach.jpg"
                  alt="Mohamed Roshdy - Founder"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                  sizes="(max-width: 768px) 100vw, 448px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <FloatingElement yOffset={5} duration={3}>
                    <div className="bg-background/70 backdrop-blur-md rounded-xl px-5 py-3 border border-border inline-block">
                      <div className="text-sm font-bold">Mohamed Roshdy</div>
                      <div className="text-xs text-accent-light">Founder</div>
                    </div>
                  </FloatingElement>
                </div>
              </div>
            </div>
          </SlideIn>

          <div className="flex flex-col gap-7">
            <FadeUp>
              <span className="inline-flex items-center gap-2 text-accent-light text-xs font-bold tracking-[0.2em] uppercase border border-accent/20 px-4 py-1.5 rounded-full w-fit">
                <span className="w-2 h-2 rounded-full bg-accent-light animate-pulse" />
                {t.hero.badge}
              </span>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h1 className={`font-black tracking-tight ${locale === 'ar' ? 'text-5xl sm:text-6xl lg:text-8xl leading-[1.3] mb-4' : 'text-4xl sm:text-5xl lg:text-7xl leading-[1.1]'}`}>
                <TextReveal text={t.hero.title1} />
                <br />
                <span className="gradient-text"><TextReveal text={t.hero.title2} /></span>
                <br />
                <TextReveal text={t.hero.title3} />
              </h1>
            </FadeUp>

            <FadeUp delay={0.2}>
              <p className={`text-muted max-w-md leading-relaxed ${locale === 'ar' ? 'text-lg mt-4' : 'text-[1.05rem]'}`}>{t.hero.desc}</p>
            </FadeUp>

            <FadeUp delay={0.3}>
              <MagneticButton>
                <Link
                  href={`/${locale}/plans`}
                  className="bg-accent text-white font-bold px-8 py-4 rounded-full text-sm tracking-wider hover:bg-accent-light transition-all duration-300 hover:shadow-[0_0_30px_rgba(165,34,34,0.4)] inline-block"
                >
                  {t.hero.programs}
                </Link>
              </MagneticButton>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ===== SCROLLING BANNER ===== */}
      <section className="py-4 bg-accent overflow-hidden relative z-10 flex items-center">
        <div className={`flex ${dir === 'rtl' ? 'animate-scroll-right' : 'animate-scroll-left'} w-max whitespace-nowrap will-change-transform`}>
          {[...Array(2)].map((_, j) => (
            <div key={j} className="flex shrink-0">
              {t.banner.map((text, i) => (
                <span key={i} className="text-white text-sm font-extrabold tracking-[0.2em] uppercase mx-8">
                  {text} <span className="mx-4 opacity-50">&#9679;</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section id="about" className="py-28 relative">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <SlideIn direction={dir === "rtl" ? "right" : "left"}>
            <div className="flex flex-col gap-6">
              <span className="text-sm text-accent-light font-bold tracking-wider uppercase">{t.about.label}</span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
                {t.about.title1}
                <br />
                <span className="text-muted">{t.about.title2}</span>
              </h2>
              <p className="text-muted leading-relaxed max-w-lg text-[1.05rem]">{t.about.desc}</p>
              <div className="mt-4">
                <MagneticButton>
                  <Link
                    href={`/${locale}/about`}
                    className="inline-flex items-center gap-2 text-accent-light font-bold hover:gap-4 transition-all duration-300"
                  >
                    {(t as any).common.knowMore}
                    <svg className={`w-4 h-4 ${dir === 'rtl' ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7-7 7M5 12h16" />
                    </svg>
                  </Link>
                </MagneticButton>
              </div>
            </div>
          </SlideIn>

          <SlideIn direction={dir === "rtl" ? "left" : "right"}>
            <div className="relative aspect-square rounded-[3rem] overflow-hidden group glow-border border border-white/5 shadow-2xl">
              <ImageWithSkeleton
                src="/coach-main.jpeg"
                alt="Coach Mohamed Roshdy"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </SlideIn>
        </div>
      </section>

      {/* ===== CERTIFICATES — TRUST BADGE ===== */}
      <section className="py-28 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/[0.03] via-accent/[0.07] to-accent/[0.03] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6">
          <FadeUp>
            <div className="text-center mb-12">
              <span className="inline-flex items-center gap-2 text-accent-light text-xs font-bold tracking-[0.2em] uppercase border border-accent/20 px-4 py-1.5 rounded-full mb-4">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                {locale === "en" ? "Verified Excellence" : "تميّز معتمد"}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold">
                {locale === "en" ? "Certificates & Accreditations" : "الشهادات والاعتمادات"}
              </h2>
              <p className="text-muted mt-4 max-w-lg mx-auto">
                {locale === "en"
                  ? "Internationally recognized certifications backing every program we design."
                  : "شهادات معتمدة دولياً وراء كل برنامج بنصممه."}
              </p>
            </div>

            <div className="p-4 sm:p-10 rounded-[3rem] bg-surface-light/50 border border-accent/10 shadow-2xl backdrop-blur-sm max-w-5xl mx-auto">
              <CertificateCarousel />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ===== PRECISION NUTRITION L1 — STRENGTH BADGE ===== */}
      <section className="py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-950/20 via-background to-background pointer-events-none" />
        <div className="absolute top-[20%] right-[5%] w-[500px] h-[500px] rounded-full bg-cyan-500/5 glow-pulse pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

            {/* ——— Badge ——— */}
            <FadeUp>
              <div className="shrink-0 flex flex-col items-center gap-6">
                <div className="relative w-72 h-72 drop-shadow-[0_0_60px_rgba(0,210,230,0.18)]">
                  <svg viewBox="0 0 220 220" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <linearGradient id="pnRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#00d4e8" />
                        <stop offset="100%" stopColor="#0097b3" />
                      </linearGradient>
                      <linearGradient id="pnHexGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#0c2040" />
                        <stop offset="100%" stopColor="#061428" />
                      </linearGradient>
                      <radialGradient id="pnGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#00d4e820" />
                        <stop offset="100%" stopColor="transparent" />
                      </radialGradient>
                      <path id="certArc" d="M 26,110 A 84,84 0 0,1 194,110" />
                    </defs>

                    {/* Outer glow ring */}
                    <circle cx="110" cy="110" r="104" fill="url(#pnGlow)" />

                    {/* Outer dashed ring */}
                    <circle cx="110" cy="110" r="103" fill="none" stroke="url(#pnRingGrad)" strokeWidth="2.5" strokeDasharray="5 3.5" opacity="0.85" />

                    {/* Second ring */}
                    <circle cx="110" cy="110" r="95" fill="none" stroke="#00d4e8" strokeWidth="0.8" opacity="0.3" />

                    {/* Outer circle bg */}
                    <circle cx="110" cy="110" r="90" fill="#071120" />

                    {/* Hexagon */}
                    <polygon
                      points="110,24 176,62 176,158 110,196 44,158 44,62"
                      fill="url(#pnHexGrad)"
                      stroke="#00d4e8"
                      strokeWidth="1.8"
                      opacity="0.9"
                    />

                    {/* Inner hexagon accent */}
                    <polygon
                      points="110,36 164,67 164,153 110,184 56,153 56,67"
                      fill="none"
                      stroke="#00d4e8"
                      strokeWidth="0.5"
                      opacity="0.2"
                    />

                    {/* Pn top badge */}
                    <rect x="89" y="30" width="42" height="26" rx="5" fill="#00bcd4" />
                    <text x="110" y="49" textAnchor="middle" fill="#071120" fontSize="14" fontWeight="900" fontFamily="system-ui,sans-serif">Pn</text>

                    {/* L1 */}
                    <text x="110" y="145" textAnchor="middle" fill="white" fontSize="68" fontWeight="900" fontFamily="system-ui,sans-serif" letterSpacing="-3">L1</text>

                    {/* Coach ribbon */}
                    <rect x="54" y="166" width="112" height="24" rx="3" fill="white" />
                    <rect x="44" y="172" width="10" height="12" fill="#e0e0e0" />
                    <rect x="166" y="172" width="10" height="12" fill="#e0e0e0" />
                    <text x="110" y="182" textAnchor="middle" fill="#071120" fontSize="11" fontWeight="900" fontFamily="system-ui,sans-serif" letterSpacing="4">COACH</text>

                    {/* Arc text */}
                    <text fill="#00d4e8" fontSize="9" fontWeight="700" fontFamily="system-ui,sans-serif" letterSpacing="4" opacity="0.9">
                      <textPath href="#certArc" startOffset="10%">CERTIFIED · NUTRITION ·</textPath>
                    </text>
                  </svg>
                </div>

                {/* Issuer */}
                <div className="text-center">
                  <p className="text-xs text-muted uppercase tracking-[0.25em] font-bold">
                    {locale === "en" ? "Issued by" : "صادرة من"}
                  </p>
                  <p className="text-sm font-black text-cyan-400 mt-0.5 tracking-wide">Precision Nutrition</p>
                </div>
              </div>
            </FadeUp>

            {/* ——— Content ——— */}
            <div className="flex-1 flex flex-col gap-8">
              <SlideIn direction={dir === "rtl" ? "left" : "right"}>
                <div className="flex flex-col gap-4">
                  <span className="inline-flex items-center gap-2 text-cyan-400 text-xs font-bold tracking-[0.2em] uppercase border border-cyan-400/25 px-4 py-1.5 rounded-full w-fit">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                    {locale === "en" ? "Internationally Certified Coach" : "مدرب معتمد دولياً"}
                  </span>

                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
                    {locale === "en" ? (
                      <>More Than A<br /><span className="text-cyan-400">Diet Plan</span></>
                    ) : (
                      <>أكتر من<br /><span className="text-cyan-400">مجرد نظام غذائي</span></>
                    )}
                  </h2>

                  <p className="text-muted leading-relaxed text-[1.05rem] max-w-xl">
                    {locale === "en"
                      ? "Because of this certification, you're working with an internationally certified nutrition coach — not someone who just hands you a meal list and sends you off. I work on your mindset, rebuild your habits and behavior, and teach you the skills to reach your goal and actually keep it."
                      : "بفضل الشهادة دي، أنت بتشتغل مع مدرب تغذية معتمد دولياً — مش حد هيديك ليستة أكل ويمشي. أنا بشتغل على طريقة تفكيرك، بعيد بناء عاداتك وسلوكك، وبعلمك المهارات اللي توصلك لهدفك وتحافظ عليه فعلاً."}
                  </p>
                </div>
              </SlideIn>

              {/* Benefit cards */}
              <StaggerContainer className="grid sm:grid-cols-2 gap-4 mt-2">
                {[
                  {
                    icon: (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                    ),
                    en_title: "Mindset First",
                    ar_title: "العقلية أولاً",
                    en_desc: "We shift how you think about food and change — the part every lasting result is actually built on.",
                    ar_desc: "بنغير طريقة تفكيرك عن الأكل والتغيير — الجزء اللي أي نتيجة دائمة بتتبني عليه.",
                  },
                  {
                    icon: (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    ),
                    en_title: "Habits & Behavior",
                    ar_title: "العادات والسلوك",
                    en_desc: "Real behavior change, not a 12-week fix — habits rebuilt to last well beyond the plan.",
                    ar_desc: "تغيير سلوكي حقيقي، مش حل ١٢ أسبوع — عادات بتتبني تدوم أكتر من أي خطة.",
                  },
                  {
                    icon: (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    ),
                    en_title: "Not Just a Diet Plan",
                    ar_title: "مش مجرد نظام غذائي",
                    en_desc: "No generic meal list. Coaching built around how you actually eat, live, and change.",
                    ar_desc: "مفيش ليستة أكل جاهزة. تدريب مبني على طريقة أكلك وحياتك وتغييرك الحقيقي.",
                  },
                  {
                    icon: (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    ),
                    en_title: "Skills That Stick",
                    ar_title: "مهارات بتفضل معاك",
                    en_desc: "You'll learn the skills to achieve your goal — and the tools to maintain it for good.",
                    ar_desc: "هتتعلم المهارات اللي توصلك لهدفك — والأدوات اللي تحافظ عليه للأبد.",
                  },
                ].map((benefit) => (
                  <StaggerItem key={benefit.en_title}>
                    <div className="flex gap-4 p-5 rounded-2xl bg-cyan-950/20 border border-cyan-400/10 hover:border-cyan-400/25 transition-all duration-300 group">
                      <div className="w-10 h-10 rounded-xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400 shrink-0 group-hover:bg-cyan-400/15 transition-colors">
                        {benefit.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-foreground mb-1">
                          {locale === "en" ? benefit.en_title : benefit.ar_title}
                        </h4>
                        <p className="text-xs text-muted leading-relaxed">
                          {locale === "en" ? benefit.en_desc : benefit.ar_desc}
                        </p>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>

              {/* Global trust stat */}
              <FadeUp delay={0.3}>
                <div className="flex flex-wrap gap-8 pt-2">
                  {[
                    { value: "100K+", en_label: "PN Certified Coaches Worldwide", ar_label: "مدرب معتمد عالمياً من Precision Nutrition" },
                    { value: "#1", en_label: "Ranked Nutrition Coaching Program", ar_label: "أول برنامج تدريب تغذية في العالم" },
                  ].map((stat) => (
                    <div key={stat.value} className="flex flex-col">
                      <span className="text-3xl font-black text-cyan-400 leading-none">{stat.value}</span>
                      <span className="text-xs text-muted mt-1 font-medium">
                        {locale === "en" ? stat.en_label : stat.ar_label}
                      </span>
                      <span className="text-[10px] text-cyan-400/50 font-medium mt-0.5">
                        {locale === "en" ? "via Precision Nutrition" : "من Precision Nutrition"}
                      </span>
                    </div>
                  ))}
                </div>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TRANSFORMATIONS ===== */}
      <section className="py-28 bg-surface relative noise">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/15 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-6">
          <FadeUp>
            <div className="text-center mb-16">
              <span className="text-sm text-accent-light font-bold tracking-wider uppercase">{t.transformations.label}</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold mt-2">{t.transformations.title}</h2>
              <p className="text-muted mt-4 max-w-md mx-auto">{t.transformations.desc}</p>
            </div>
          </FadeUp>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(dbTransformations && dbTransformations.length > 0 ? dbTransformations : t.transformationsData.slice(0, 4)).map((client: any, i: number) => (
              <StaggerItem key={client.id || `${client.name}-${i}`}>
                <div className="group rounded-xl overflow-hidden bg-surface-light border border-border glow-border">
                  <div className="relative aspect-square overflow-hidden">
                    <ImageWithSkeleton
                      src={client.imagePath || client.img}
                      alt={`${locale === 'ar' ? (client.nameAr || client.name) : (client.nameEn || client.name)} transformation`}
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface-light via-transparent to-transparent z-20" />
                  </div>
                  <div className="p-5">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-bold text-sm">{locale === 'ar' ? client.nameAr : client.nameEn}</h4>
                      <span className="text-[10px] font-bold text-accent-light px-2 py-0.5 rounded-full bg-accent/10 border border-accent/20">
                        {locale === 'ar' ? client.durationAr : client.durationEn}
                      </span>
                    </div>
                    <p className="text-xs text-muted leading-relaxed">
                        {locale === 'ar' ? client.resultAr : client.resultEn}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <FadeUp delay={0.4}>
            <div className="mt-16 text-center">
              <Link
                href={`/${locale}/transformations`}
                className="inline-flex items-center gap-2 group px-8 py-4 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-all font-bold uppercase tracking-widest text-sm"
              >
                {t.transformationsPage.galleryTitle}
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ===== PLANS ===== */}
      <section id="plans" className="py-28 relative">
        <div className="absolute top-[30%] left-0 w-[350px] h-[350px] rounded-full bg-accent/8 glow-pulse pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6">
          <FadeUp>
            <div className="text-center mb-12">
              <span className="text-sm text-accent-light font-bold tracking-wider uppercase block mb-0.5">{p.label}</span>
              <span className="text-sm text-accent-light font-bold tracking-wider uppercase block mb-4">{p.subtitle}</span>
              <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">{p.title}</h2>
              <p className="text-muted mt-6 max-w-xl mx-auto text-[1.05rem] leading-relaxed font-medium">{p.includes}</p>
            </div>
          </FadeUp>

          {/* Toggles */}
          <div className="flex flex-col items-center gap-4 mb-12">
            <FadeUp delay={0.1}>
              <div className="flex bg-surface-light rounded-full p-1 border border-border">
                <button
                  onClick={() => setDuration("monthly")}
                  className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${duration === "monthly" ? "bg-white text-background" : "text-muted hover:text-foreground"}`}
                >
                  {p.durationToggle.monthly}
                </button>
                <button
                  onClick={() => setDuration("quarterly")}
                  className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 relative ${duration === "quarterly" ? "bg-white text-background" : "text-muted hover:text-foreground"}`}
                >
                  {p.durationToggle.quarterly}
                  <span className="absolute -top-2 -right-2 bg-accent-light text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">{p.save}</span>
                </button>
              </div>
            </FadeUp>
          </div>

          {/* Plan cards */}
          <AnimatePresence mode="wait">
            <motion.div
              key={duration}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex flex-wrap justify-center gap-6 max-w-5xl mx-auto"
            >
              {plans.map((plan, i) => {
                const isHighlighted = plan.slug === "elite-transformation";
                const isVip = plan.slug === "elite-coaching";
                const price = duration === "monthly" ? plan.monthly : plan.quarterly;
                const periodLabel = duration === "monthly" ? p.perMonth : p.perQuarter;

                return (
                  <motion.div
                    key={plan.slug}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="rounded-[2rem] p-8 flex flex-col transition-all duration-300 glow-border relative bg-surface-light w-full md:w-[calc(50%-1.5rem)] lg:w-[calc(33.333%-1.5rem)] min-w-[300px] max-w-[350px] border border-white/10 hover:border-accent/30 shadow-xl"
                  >
                    {(plan.isOnHold || plan.followUpFrequency) && (
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        {plan.isOnHold && (
                          <div className="flex items-center gap-1.5 bg-amber-500/15 border border-amber-500/30 text-amber-400 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                            {locale === "ar" ? "الأماكن ممتلئة" : "Fully Booked"}
                          </div>
                        )}
                        <FollowUpTag frequency={plan.followUpFrequency} locale={locale} />
                      </div>
                    )}
                    <h3 className="text-lg font-black mb-4 tracking-tight text-foreground">{plan.name}</h3>
                    <div className="flex flex-col mb-1 min-h-[60px] justify-center">
                      <div className="flex items-baseline gap-2">
                        {duration === "monthly" ? (
                          plan.monthlySale ? (
                            <>
                              <span className="text-4xl font-black text-accent-light">{plan.monthlySale}</span>
                              <span className="text-lg font-bold text-muted line-through opacity-50">{plan.monthly}</span>
                            </>
                          ) : (
                            <span className="text-4xl font-black text-foreground">{plan.monthly}</span>
                          )
                        ) : (
                          plan.quarterlySale ? (
                            <>
                              <span className="text-4xl font-black text-accent-light">{plan.quarterlySale}</span>
                              <span className="text-lg font-bold text-muted line-through opacity-50">{plan.quarterly}</span>
                            </>
                          ) : (
                            <span className="text-4xl font-black text-foreground">{plan.quarterly}</span>
                          )
                        )}
                      </div>
                      <div className="text-sm text-muted font-bold uppercase tracking-tight">
                        {plan.currency} {periodLabel}
                      </div>
                    </div>
                    <div className="w-full h-px bg-white/5 mb-6" />
                    <p className="text-sm text-muted leading-relaxed mb-8 flex-1 italic">
                      "{plan.brief}"
                    </p>
                    <MagneticButton>
                      <Link
                        href={`/${locale}/plans/${plan.slug}`}
                        className="block text-center py-4 rounded-full text-xs font-black tracking-widest uppercase bg-accent text-white hover:bg-accent-light transition-all duration-300 shadow-lg shadow-accent/20"
                      >
                        {(t as any).common.knowMore}
                      </Link>
                    </MagneticButton>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {/* Book a Call — special section */}
          {bookingPlans.length > 0 && (
            <div className="mt-16">
              <FadeUp>
                <div className="flex items-center gap-4 mb-8">
                  <div className="h-px flex-grow bg-white/5" />
                  <span className="text-[11px] font-black text-accent-light uppercase tracking-[0.3em]">
                    {locale === "en" ? "Private Session" : "جلسة خاصة"}
                  </span>
                  <div className="h-px flex-grow bg-white/5" />
                </div>

                {bookingPlans.map((plan) => (
                  <div key={plan.id} className="relative rounded-3xl overflow-hidden bg-surface-light border border-accent/20 shadow-2xl shadow-accent/10">
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-accent/10 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-accent via-accent-light to-accent/30" />

                    <div className="relative p-8 sm:p-10 grid md:grid-cols-[1fr_auto] gap-8 items-center">
                      <div>
                        <div className="flex flex-wrap items-center gap-3 mb-4">
                          <span className="inline-flex items-center gap-1.5 bg-accent/15 border border-accent/30 text-accent-light text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1.5 rounded-full">
                            <CalendarCheck className="w-3 h-3" />
                            {locale === "en" ? "Book a Call" : "احجز مكالمة"}
                          </span>
                          <span className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 text-muted text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full">
                            <Clock className="w-3 h-3" />
                            {locale === "en" ? "45–60 min" : "٤٥–٦٠ دقيقة"}
                          </span>
                        </div>

                        <h3 className="text-3xl sm:text-4xl font-black mb-3 leading-tight">{plan.name}</h3>
                        <p className="text-muted leading-relaxed max-w-lg text-sm sm:text-base">"{plan.brief}"</p>

                        <div className="flex flex-wrap gap-2 mt-5">
                          {(locale === "en"
                            ? ["Private 1-on-1", "Cairo Time", "Instant Confirmation"]
                            : ["خاص ١ على ١", "توقيت القاهرة", "تأكيد فوري"]
                          ).map((tag) => (
                            <span key={tag} className="text-[10px] text-muted/80 font-bold uppercase tracking-wider bg-white/5 border border-white/[0.06] px-2.5 py-1 rounded-full">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-col items-center md:items-end gap-5 shrink-0">
                        <div className="text-center md:text-right">
                          <p className="text-[10px] text-muted uppercase tracking-[0.18em] font-bold mb-2">
                            {locale === "en" ? "One-time session" : "جلسة واحدة"}
                          </p>
                          <div className="flex items-baseline gap-2 justify-center md:justify-end">
                            <span className="text-4xl sm:text-5xl font-black text-accent-light leading-none">
                              {plan.monthlySale || plan.monthly} {plan.currency}
                            </span>
                            {plan.monthlySale && (
                              <span className="text-base font-bold text-muted line-through">{plan.monthly} {plan.currency}</span>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-col gap-2.5 w-full min-w-[180px]">
                          <MagneticButton>
                            <Link
                              href={`/${locale}/plans/${plan.slug}`}
                              className="block w-full text-center py-4 rounded-xl text-sm font-black bg-accent text-white hover:bg-accent-light active:scale-[0.98] transition-all duration-300 shadow-lg shadow-accent/25 uppercase tracking-wider"
                            >
                              <span className="flex items-center justify-center gap-2">
                                <Phone className="w-4 h-4" />
                                {locale === "en" ? "Book Now" : "احجز الآن"}
                              </span>
                            </Link>
                          </MagneticButton>
                          <Link
                            href={`/${locale}/plans/${plan.slug}`}
                            className="block w-full text-center py-2 text-xs font-bold text-muted hover:text-accent-light transition-colors duration-200"
                          >
                            {locale === "en" ? "See full details →" : "← عرض التفاصيل كاملة"}
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </FadeUp>
            </div>
          )}
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="py-28 relative bg-surface noise">
        <div className="absolute top-0 left-0 w-[350px] h-[350px] bg-accent/8 rounded-full glow-pulse pointer-events-none" />
        <div className="max-w-3xl mx-auto px-6 relative">
          <FadeUp>
            <div className="mb-14">
              <span className="inline-flex items-center gap-2 text-accent-light text-xs font-bold tracking-[0.2em] uppercase border border-accent/20 px-4 py-1.5 rounded-full mb-5">
                {locale === "ar" ? "دليلك الكامل" : "Your Complete Guide"}
              </span>
              <h2 className="text-5xl sm:text-6xl font-black uppercase tracking-tight">
                {locale === "ar" ? "كيف يعمل" : "How It Works"}
              </h2>
            </div>
          </FadeUp>

          <StaggerContainer className="flex flex-col">
            {[
              {
                n: 1,
                en_title: "Subscribe to Your Plan",
                ar_title: "اشترك في خطتك",
                en_desc: "Choose the plan that fits your goals and complete your payment to secure your spot.",
                ar_desc: "اختر الخطة التي تناسب أهدافك وأكمل الدفع لتأمين مكانك.",
                extra: null,
              },
              {
                n: 2,
                en_title: "Download the App",
                ar_title: "حمّل التطبيق",
                en_desc: "Get the app and create your account to access your personalized dashboard.",
                ar_desc: "حمّل التطبيق وأنشئ حسابك للوصول إلى لوحة التحكم الخاصة بك.",
                extra: "download",
              },
              {
                n: 3,
                en_title: "Fill In the Questions",
                ar_title: "أجب على الأسئلة",
                en_desc: "Answer a few quick questions about your goals, lifestyle, and current situation.",
                ar_desc: "أجب على بعض الأسئلة السريعة حول أهدافك ونمط حياتك ووضعك الحالي.",
                extra: null,
              },
              {
                n: 4,
                en_title: "Send Us Your Username",
                ar_title: "أرسل لنا اسم المستخدم",
                en_desc: "After completing the questionnaire, send us your app username on",
                ar_desc: "بعد إكمال الاستبيان، أرسل لنا اسم المستخدم في التطبيق عبر",
                extra: "whatsapp",
              },
              {
                n: 5,
                en_title: "Our Team Will Contact You",
                ar_title: "فريقنا سيتواصل معك",
                en_desc: "A team member will reach out to confirm your details and walk you through the next steps.",
                ar_desc: "سيتواصل معك أحد أعضاء الفريق لتأكيد تفاصيلك وشرح الخطوات التالية.",
                extra: null,
              },
              {
                n: 6,
                en_title: "Start Your Development",
                ar_title: "ابدأ تطورك",
                en_desc: "Your program will be ready on the app — your subscription officially starts once your plan is live. It's time to change your life.",
                ar_desc: "سيكون برنامجك جاهزاً في التطبيق — يبدأ اشتراكك رسمياً بمجرد تفعيل خطتك. حان وقت تغيير حياتك.",
                extra: null,
              },
            ].map((step, i, arr) => (
              <StaggerItem key={step.n} className="flex gap-5 sm:gap-7 relative">
                  {/* Line connector */}
                  <div className="flex flex-col items-center">
                    <div className="w-11 h-11 rounded-full bg-accent flex items-center justify-center shrink-0 shadow-lg shadow-accent/30 z-10">
                      <span className="text-white font-black text-base">{step.n}</span>
                    </div>
                    {i < arr.length - 1 && (
                      <div className="w-px flex-1 bg-gradient-to-b from-accent/50 to-accent/10 mt-2 mb-2" />
                    )}
                  </div>

                  {/* Content */}
                  <div className={`pb-10 ${i === arr.length - 1 ? "pb-0" : ""}`}>
                    <h3 className="text-xl font-black text-foreground mb-2 leading-tight">
                      {locale === "ar" ? step.ar_title : step.en_title}
                    </h3>
                    <p className="text-muted text-[15px] leading-relaxed">
                      {locale === "ar" ? step.ar_desc : step.en_desc}
                      {step.extra === "whatsapp" && (
                        <>
                          {" "}
                          <a
                            href={`https://wa.me/201553038830`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-green-400 underline underline-offset-2 font-bold"
                          >
                            WhatsApp
                          </a>
                          {locale === "ar" ? " لربط حسابك." : " so we can link your account."}
                        </>
                      )}
                      {step.extra === "download" && (
                        <div className="flex flex-wrap gap-2 mt-3">
                          <a
                            href="YOUR_IOS_APP_STORE_URL"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 hover:border-accent/30 hover:bg-accent/10 transition-all px-3 py-1.5 rounded-lg text-xs font-bold text-foreground"
                          >
                            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
                            App Store
                          </a>
                          <a
                            href="YOUR_ANDROID_APP_STORE_URL"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 hover:border-accent/30 hover:bg-accent/10 transition-all px-3 py-1.5 rounded-lg text-xs font-bold text-foreground"
                          >
                            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M3.18 23.76c.3.17.64.24.99.2l13.12-7.57-2.9-2.9L3.18 23.76zm17.09-9.98L17.4 12l2.87-1.78-1.98-1.14-2.87 1.78L3.18.24C2.88.07 2.54 0 2.19.04L14.5 12 2.19 23.96c.35.04.69-.03.99-.2l17.09-9.98zM3.18.24l11.21 11.2 2.87-1.78-13.1-7.56c-.35-.19-.69-.04-.98.14z"/></svg>
                            Google Play
                          </a>
                        </div>
                      )}
                    </p>
                    {step.n === 6 && (
                      <p className="text-accent text-[13px] font-bold mt-3 leading-relaxed">
                        {locale === "ar"
                          ? "* يبدأ اشتراكك بمجرد تفعيل خطتك في التطبيق."
                          : "* Your subscription starts once your plan is live on the app."}
                      </p>
                    )}
                  </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ===== CLIENT REVIEWS ===== */}
      {showReviewsPage && dbReviews.length > 0 && (
        <section className="py-20 relative">
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-accent/5 rounded-full glow-pulse pointer-events-none" />
          <div className="max-w-5xl mx-auto px-6 relative">
            
            <FadeUp>
              <div className="text-center mb-16">
                <span className="text-sm text-accent-light font-bold tracking-widest uppercase">
                  {locale === "en" ? "Success Stories" : "قصص النجاح"}
                </span>
                <h2 className="text-3xl sm:text-5xl font-black mt-2">
                  {locale === "en" ? "What Our Champions Say" : "بيقولوا إيه عننا؟"}
                </h2>
              </div>
            </FadeUp>

            <FadeUp delay={0.2}>
              <div className="bg-surface-light/20 border border-white/5 rounded-[2.5rem] p-8 sm:p-12 min-h-[300px] flex flex-col justify-between shadow-2xl relative">
                <div className="flex-grow">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h4 className="font-bold text-2xl text-accent-light">{dbReviews[activeReviewIdx].clientName}</h4>
                      <div className="flex gap-0.5 mt-2">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-4 h-4 ${i < dbReviews[activeReviewIdx].rating ? 'text-yellow-500 fill-current' : 'text-white/10'}`} />
                        ))}
                      </div>
                    </div>
                    <span className="text-xs text-muted uppercase font-bold tracking-widest">
                      {new Date(dbReviews[activeReviewIdx].createdAt).toLocaleDateString(locale === 'ar' ? 'ar-EG' : 'en-US')}
                    </span>
                  </div>
                  <p className="text-muted text-lg sm:text-xl leading-relaxed font-medium italic mt-6">
                    "{dbReviews[activeReviewIdx].comment}"
                  </p>
                </div>

                {/* Carousel Controls */}
                <div className="flex items-center justify-between mt-10 pt-6 border-t border-white/5">
                  <div className="flex gap-3">
                    <button
                      onClick={() => setActiveReviewIdx((prev) => (prev === 0 ? dbReviews.length - 1 : prev - 1))}
                      className="p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all text-muted hover:text-white"
                    >
                      <svg className={`w-5 h-5 ${dir === 'rtl' ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <button
                      onClick={() => setActiveReviewIdx((prev) => (prev === dbReviews.length - 1 ? 0 : prev + 1))}
                      className="p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all text-muted hover:text-white"
                    >
                      <svg className={`w-5 h-5 ${dir === 'rtl' ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                  
                  <div className="text-xs text-muted font-bold">
                    {activeReviewIdx + 1} / {dbReviews.length}
                  </div>
                </div>
              </div>
            </FadeUp>

            {/* See More Link */}
            {showReviewsPage && (
              <FadeUp delay={0.3}>
                <div className="text-center mt-10">
                  <Link
                    href={`/${locale}/reviews`}
                    className="inline-flex items-center gap-2 text-sm font-bold text-accent hover:text-accent-light transition-colors uppercase tracking-widest"
                  >
                    <span>{locale === "en" ? "See All Reviews" : "عرض كل التقييمات"}</span>
                    <svg className={`w-4 h-4 ${dir === 'rtl' ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </FadeUp>
            )}

          </div>
        </section>
      )}

      {/* ===== SEE ALL PLANS CTA ===== */}
      <section className="pb-28">
        <div className="max-w-7xl mx-auto px-6">
          <FadeUp>
            <div className="bg-surface-light/30 border border-white/5 rounded-[2.5rem] p-8 sm:p-12 text-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <h3 className="text-2xl sm:text-3xl font-black mb-6 relative z-10">
                {locale === "en" ? "Want more options?" : "عايز خيارات أكتر؟"}
              </h3>
              <p className="text-muted mb-10 max-w-lg mx-auto relative z-10 font-medium">
                {locale === "en" 
                  ? "Explore our full range of 5 specialized transformation programs designed for every goal."
                  : "اكتشف الـ ٥ باقات المتخصصة اللي صممناها عشان تناسب كل الأهداف ومستويات اللياقة."}
              </p>
              <div className="relative z-10">
                <MagneticButton>
                  <Link
                    href={`/${locale}/plans`}
                    className="inline-block bg-accent text-white font-black px-10 py-5 rounded-full text-sm uppercase tracking-widest hover:bg-accent-light transition-all shadow-xl"
                  >
                    {(t as any).nav.seeAllPlans}
                  </Link>
                </MagneticButton>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ===== SOCIAL CTA ===== */}
      <section className="py-28">
        <div className="max-w-7xl mx-auto px-6">
          <ScaleIn>
            <div className="rounded-2xl overflow-hidden relative border border-border glow-border">
              <Image
                src="https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=1400&h=600&fit=crop"
                alt="Gym background"
                fill
                className="object-cover"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-background/85" />
              <div className="relative p-10 sm:p-16 flex flex-col lg:flex-row items-center gap-12">
                <div className="flex-1">
                  <FadeUp>
                    <span className="text-sm text-accent-light font-bold tracking-wider uppercase">{t.cta.label}</span>
                    <h2 className="text-3xl sm:text-5xl font-extrabold mt-2 mb-4 leading-tight">
                      {t.cta.title1}
                      <br />
                      <span className="gradient-text">{t.cta.title2}</span>
                    </h2>
                    <p className="text-muted max-w-md leading-relaxed mb-8">{t.cta.desc}</p>
                    <div className="flex justify-center sm:justify-start">
                      <MagneticButton>
                        <Link
                          href={`/${locale}/plans`}
                          className="bg-accent text-white font-black px-10 py-5 rounded-full text-sm uppercase tracking-widest hover:bg-accent-light transition-all shadow-xl inline-block"
                        >
                          {(t as any).nav.seeAllPlans}
                        </Link>
                      </MagneticButton>
                    </div>
                  </FadeUp>
                </div>
                <FadeUp delay={0.2}>
                  <div className="flex flex-col items-center lg:items-end gap-6">
                    <div className="flex items-center gap-5">
                      {socialLinks.map((link) => (
                        <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-accent-light hover:scale-125 transition-all duration-300" aria-label={link.label}>
                          {link.icon}
                        </a>
                      ))}
                    </div>
                  </div>
                </FadeUp>
              </div>
            </div>
          </ScaleIn>
        </div>
      </section>

      <Footer />
    </div>
  );
}
