"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Phone,
  MessageCircle,
  ExternalLink,
  CheckCircle2,
  Zap,
  Globe,
} from "lucide-react";
import { KAYAN_BRAND } from "@/data/kayan-data";
import { AnimatedCounter } from "@/components/MotionPrimitives";

const HERO_PROJECTS = [
  {
    title: "شركة سنود الفندقية",
    domain: "snoodhotels.sa",
    tag: "ضيافة وفنادق • السعودية",
    image: "https://kayanmedia.com/wp-content/uploads/2026/04/16.png",
    liveUrl: "https://www.snoodhotels.sa/",
    speed: "98",
  },
  {
    title: "جامعة الفنار بالإسكندرية",
    domain: "alfanaruniversity.com",
    tag: "بوابة جامعية وتعليم • مصر",
    image: "https://kayanmedia.com/wp-content/uploads/2021/11/kayan-fanar.png",
    liveUrl: "https://alfanaruniversity.com/",
    speed: "99",
  },
  {
    title: "أكاديمية لندن للتدريب",
    domain: "lcentre.co.uk",
    tag: "أكاديمية دولية • المملكة المتحدة",
    image: "https://kayanmedia.com/wp-content/uploads/2023/06/modified_image-5.png",
    liveUrl: "https://lcentre.co.uk/",
    speed: "98",
  },
  {
    title: "مؤسسة المشكاة للنجف",
    domain: "elmishkah.com",
    tag: "متجر وهوية رقمية • مصر",
    image: "https://kayanmedia.com/wp-content/uploads/2026/04/18.png",
    liveUrl: "https://elmishkah.com/",
    speed: "97",
  },
  {
    title: "شركة عمرتك للحج والعمرة",
    domain: "3omrtk.com",
    tag: "سياحة وحجوزات • مصر",
    image: "https://kayanmedia.com/wp-content/uploads/2024/09/modified_image-11.webp",
    liveUrl: "https://3omrtk.com/",
    speed: "98",
  },
];

export default function HeroShowcaseV2() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_PROJECTS.length);
    }, 4800);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_PROJECTS[active];

  return (
    <section className="relative w-full min-h-[calc(100vh-116px)] flex flex-col justify-between bg-editorial-dark bg-fine-noise text-white overflow-hidden">
      {/* Full-width cinematic light beams & ambient crimson aura */}
      <div className="absolute top-[-10%] right-[8%] w-[700px] h-[700px] rounded-full bg-[#e11d35]/18 blur-[170px] pointer-events-none" />
      <div className="absolute bottom-[-15%] left-[5%] w-[600px] h-[600px] rounded-full bg-[#e11d35]/12 blur-[160px] pointer-events-none" />
      <div className="absolute top-0 right-[10%] w-px h-full bg-gradient-to-b from-white/12 via-white/[0.03] to-transparent pointer-events-none hidden lg:block" />
      <div className="absolute top-0 left-[6%] w-px h-full bg-gradient-to-b from-[#e11d35]/35 via-transparent to-transparent pointer-events-none hidden lg:block" />
      <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-white/[0.06] via-transparent to-transparent pointer-events-none hidden xl:block" />

      <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20 pt-10 pb-10 lg:pt-16 lg:pb-12 relative z-10 flex-1 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
          {/* Editorial Copy */}
          <div className="lg:col-span-6 xl:col-span-5 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-xs font-semibold text-zinc-200"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#e11d35] opacity-80" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#e11d35]" />
              </span>
              <span>وكالة حلول رقمية وهندسة ويب • منذ 2008</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl sm:text-5xl xl:text-[62px] font-black leading-[1.14] tracking-tight"
            >
              نصمّم منصّات رقمية{" "}
              <span className="relative inline-block">
                <span className="text-[#e11d35]">تتجاوز</span>
                <span className="absolute -bottom-1 inset-x-0 h-[3px] bg-gradient-to-l from-[#e11d35] to-transparent rounded-full" />
              </span>
              <br />
              المنافسين وتحوّل الزوار إلى{" "}
              <span className="text-stroke-white">مبيعات</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16 }}
              className="text-zinc-300 text-base sm:text-lg leading-relaxed max-w-xl"
            >
              <strong className="text-white">كيان ميديا</strong> تبني مواقع ومتاجر إلكترونية
              وتطبيقات وحملات سيو مصممة خصيصاً للشركات الطموحة في مصر والسعودية — بدون قوالب
              مكررة، وبحفاظ كامل على أرشفتك وروابطك الحالية.
            </motion.p>

            {/* Primary Dual CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24 }}
              className="flex flex-col sm:flex-row gap-3.5 pt-1"
            >
              <a
                href="#quote-builder"
                className="group relative inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-[#e11d35] hover:bg-[#be1227] text-white font-extrabold text-sm sm:text-base shadow-[0_14px_40px_-10px_rgba(225,29,53,0.65)] transition-all hover:-translate-y-0.5 overflow-hidden"
              >
                <span className="relative z-10">اطلب عرض سعر لمشروعك</span>
                <ArrowLeft className="w-5 h-5 relative z-10 group-hover:-translate-x-1 transition-transform" />
              </a>
              <a
                href={`tel:${KAYAN_BRAND.phone}`}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-white hover:bg-zinc-200 text-[#070708] font-extrabold text-sm sm:text-base transition-all"
              >
                <Phone className="w-5 h-5 text-[#e11d35]" />
                <span>اتصل الآن للاستشارة</span>
              </a>
            </motion.div>

            {/* Micro reassurance bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.34 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-2 text-xs sm:text-sm text-zinc-400"
            >
              <a
                href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
                  "مرحباً كيان ميديا، أرغب في استشارة مجانية لمشروعي الرقمي."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                واتساب مباشر — رد سريع
              </a>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#e11d35]" />
                استشارة مجانية بدون التزام
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Globe className="w-4 h-4 text-[#e11d35]" />
                مصر • السعودية • الخليج
              </span>
            </motion.div>
          </div>

          {/* Interactive Real-Screenshot Flagship Multi-Device Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 xl:col-span-7 relative"
          >
            {/* Outer subtle glowing frame */}
            <div className="relative rounded-2xl p-2 bg-gradient-to-br from-white/15 via-white/5 to-[#e11d35]/20 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.9)]">
              {/* Realistic Browser Frame */}
              <div className="rounded-xl overflow-hidden bg-[#121216] border border-white/10">
                {/* Browser Chrome Header */}
                <div className="h-10 px-4 bg-[#18181e] border-b border-white/10 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#e11d35]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                  </div>
                  <div
                    dir="ltr"
                    className="flex-1 max-w-[260px] bg-black/50 border border-white/10 rounded-md px-3 py-1 text-[11px] text-zinc-300 font-mono truncate text-center"
                  >
                    https://{current.domain}
                  </div>
                  <a
                    href={current.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="فتح الموقع الحي"
                    className="text-zinc-400 hover:text-white transition-colors shrink-0"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Live Project Screenshot */}
                <div className="relative aspect-[16/10] bg-[#0e0e12] overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={current.image}
                      src={current.image}
                      alt={current.title}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      className="w-full h-full object-cover object-top"
                    />
                  </AnimatePresence>

                  {/* Bottom sleek caption overlay */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent p-4 pt-10 flex items-end justify-between gap-3">
                    <div>
                      <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#ff6b7d] mb-0.5">
                        {current.tag}
                      </span>
                      <p className="text-white font-extrabold text-base leading-tight">
                        {current.title}
                      </p>
                    </div>
                    <div className="px-2.5 py-1.5 rounded-lg bg-black/70 backdrop-blur border border-white/15 flex items-center gap-1.5 shrink-0">
                      <Zap className="w-3.5 h-3.5 text-[#e11d35]" />
                      <span className="text-xs font-black text-white font-mono">
                        {current.speed}/100
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Project Switcher Pills */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 flex-wrap">
                {HERO_PROJECTS.map((proj, idx) => (
                  <button
                    key={proj.domain}
                    type="button"
                    onClick={() => setActive(idx)}
                    className={`relative px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                      active === idx
                        ? "text-white bg-[#e11d35]"
                        : "text-zinc-400 bg-white/[0.04] hover:text-white border border-white/10"
                    }`}
                  >
                    {proj.title.split(" ").slice(0, 2).join(" ")}
                  </button>
                ))}
              </div>
              <Link
                href="/سابقة-الاعمال/"
                className="text-xs font-bold text-zinc-300 hover:text-[#e11d35] inline-flex items-center gap-1 transition-colors"
              >
                58 مشروعاً
                <ArrowLeft className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-Width Edge-to-Edge Glass KPI Strip */}
      <div className="w-full bg-white/[0.025] backdrop-blur-md border-t border-white/10 relative z-10">
        <div className="max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20 py-7 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10">
          <div className="border-r-2 border-[#e11d35] pr-4">
            <div className="text-3xl sm:text-4xl lg:text-[46px] font-black text-white leading-none">
              <AnimatedCounter target={4500} />
            </div>
            <p className="text-xs sm:text-sm text-zinc-400 mt-2">تصميم احترافي وهوية رقمية</p>
          </div>
          <div className="border-r border-white/15 pr-4">
            <div className="text-3xl sm:text-4xl lg:text-[46px] font-black text-white leading-none">
              <AnimatedCounter target={500} />
            </div>
            <p className="text-xs sm:text-sm text-zinc-400 mt-2">عميل وشريك نجاح</p>
          </div>
          <div className="border-r border-white/15 pr-4">
            <div className="text-3xl sm:text-4xl lg:text-[46px] font-black text-white leading-none">
              <AnimatedCounter target={220} />
            </div>
            <p className="text-xs sm:text-sm text-zinc-400 mt-2">موقع متصدر لمحركات البحث</p>
          </div>
          <div className="border-r border-white/15 pr-4">
            <div className="text-3xl sm:text-4xl lg:text-[46px] font-black text-[#e11d35] leading-none">
              <AnimatedCounter target={18} />
            </div>
            <p className="text-xs sm:text-sm text-zinc-400 mt-2">عاماً من الخبرة منذ 2008</p>
          </div>
        </div>
      </div>
    </section>
  );
}
