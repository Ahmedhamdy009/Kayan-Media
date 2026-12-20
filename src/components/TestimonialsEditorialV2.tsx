"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  Quote,
  Play,
  ArrowRight,
  ArrowLeft,
  Pause,
  ExternalLink,
  X,
  Target,
  Eye,
  Compass,
} from "lucide-react";
import { TESTIMONIALS, CORE_VALUES } from "@/data/kayan-data";
import { getImgDims } from "@/data/image-dims";

const AUTO_INTERVAL_MS = 4000;

const VIDEO_TESTIMONIALS = [
  {
    id: "7PxXWEQQ5RQ",
    name: "أبو فهد القحطاني",
    role: "المملكة العربية السعودية",
    project: "تجربة تطوير متجر إلكتروني متكامل",
    thumb: "https://i.ytimg.com/vi/7PxXWEQQ5RQ/hqdefault.jpg",
  },
  {
    id: "02Q6YkQ2U7E",
    name: "المهندس صالح الرشيد",
    role: "المملكة العربية السعودية",
    project: "تجربة تحسين محركات البحث والبرمجة",
    thumb: "https://i.ytimg.com/vi/02Q6YkQ2U7E/hqdefault.jpg",
  },
];

export default function TestimonialsEditorialV2() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const videoDialogRef = useRef<HTMLDivElement | null>(null);
  const videoCloseRef = useRef<HTMLButtonElement | null>(null);
  const videoTriggerRef = useRef<HTMLElement | null>(null);

  const current = TESTIMONIALS[idx];

  useEffect(() => {
    if (!activeVideoId) {
      if (videoTriggerRef.current) {
        videoTriggerRef.current.focus();
        videoTriggerRef.current = null;
      }
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => videoCloseRef.current?.focus());
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveVideoId(null);
        return;
      }
      if (e.key === "Tab" && videoDialogRef.current) {
        const focusables = videoDialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeVideoId]);

  useEffect(() => {
    if (paused || activeVideoId) return;
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, AUTO_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [paused, activeVideoId]);

  return (
    <section
      id="testimonials"
      className="py-14 sm:py-16 bg-[#f6f6f8] border-t-2 border-black/10 relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Full-width subtle crimson accent line directly across section seam */}
      <span
        aria-hidden="true"
        className="w-24 h-[3px] rounded-full bg-[#e11d35] absolute top-[-2px] right-6 sm:right-12"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        {/* 1. Auto-Advancing Editorial Testimonial Slider */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
                <span className="w-8 h-[2px] bg-[#b51226]" />
                شهادات عملائنا الحقيقية
              </p>
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "تشغيل التبديل التلقائي" : "إيقاف مؤقت"}
                className="p-1.5 rounded-lg border border-black/10 text-zinc-500 hover:text-[#e11d35] hover:border-[#e11d35] transition-colors cursor-pointer"
              >
                {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              </button>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#070708] leading-tight">
              ثقة ممتدة في مصر والسعودية منذ 2008
            </h2>
            <div className="space-y-2.5 pt-2">
              {TESTIMONIALS.map((t, i) => {
                const isActive = i === idx;
                return (
                  <button
                    key={t.name}
                    type="button"
                    onClick={() => setIdx(i)}
                    className={`w-full p-3.5 rounded-xl flex items-center gap-3 text-right transition-all cursor-pointer border relative overflow-hidden ${
                      isActive
                        ? "bg-[#070708] text-white border-[#070708] shadow-lg"
                        : "bg-[#f6f6f8] text-[#070708] border-transparent hover:border-black/15"
                    }`}
                  >
                    <img
                      src={t.image}
                      width={getImgDims(t.image).width}
                      height={getImgDims(t.image).height}
                      loading="lazy"
                      alt={t.name}
                      className="w-11 h-11 rounded-full object-cover shrink-0 border-2 border-white/25"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-sm truncate">{t.name}</p>
                      <p
                        className={`text-[11px] truncate ${
                          isActive ? "text-zinc-300" : "text-zinc-600"
                        }`}
                      >
                        {t.role}
                      </p>
                    </div>
                    {isActive && !paused && !activeVideoId && (
                      <motion.span
                        key={`prog-${idx}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: AUTO_INTERVAL_MS / 1000, ease: "linear" }}
                        style={{ transformOrigin: "100% 50%" }}
                        className="absolute bottom-0 inset-x-0 h-[3px] bg-[#e11d35]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                className="w-9 h-9 rounded-lg border border-black/15 hover:bg-[#070708] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="الشهادة السابقة"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIdx((i) => (i + 1) % TESTIMONIALS.length)}
                className="w-9 h-9 rounded-lg border border-black/15 hover:bg-[#e11d35] hover:border-[#e11d35] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="الشهادة التالية"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono text-zinc-600 font-bold mr-2">
                {String(idx + 1).padStart(2, "0")} / {String(TESTIMONIALS.length).padStart(2, "0")}
              </span>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="relative border-r-4 border-[#e11d35] bg-white rounded-l-3xl p-8 sm:p-12 lg:p-14 min-h-[320px] flex flex-col justify-between overflow-hidden shadow-sm border border-black/8">
              <Quote className="w-16 h-16 text-[#e11d35]/12 absolute top-6 left-6" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.name}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                  className="space-y-6 relative z-10"
                >
                  <div className="flex items-center gap-1 text-[#e11d35]">
                    {[...Array(5)].map((_, s) => (
                      <Star key={s} className="w-5 h-5 fill-[#e11d35]" />
                    ))}
                  </div>
                  <blockquote className="text-xl sm:text-3xl font-extrabold text-[#070708] leading-snug">
                    &ldquo;{current.quote}&rdquo;
                  </blockquote>
                  <div className="pt-5 border-t border-black/10 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <img
                        src={current.image}
                        width={getImgDims(current.image).width}
                        height={getImgDims(current.image).height}
                        loading="lazy"
                        alt={current.name}
                        className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                      />
                      <div>
                        <p className="font-black text-[#070708] text-base">{current.name}</p>
                        <p className="text-xs text-zinc-500 mt-0.5">{current.role}</p>
                      </div>
                    </div>
                    <span className="px-3.5 py-1.5 rounded-full bg-white border border-black/10 text-xs font-bold text-[#e11d35]">
                      {current.project}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* 2. Real Client Video Testimonials (Pulled directly from kayanmedia.com!) */}
        <div className="pt-14 border-t border-black/10 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold text-[#b51226] mb-2">
                آراء حقيقية بالصوت والصورة
              </p>
              <h3 className="text-2xl sm:text-3xl font-black text-[#070708]">
                شاهد تجارب عملائنا بالفيديو مباشرةً
              </h3>
            </div>
            <a
              href="https://www.youtube.com/@Kayanmediaa"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#070708] hover:text-[#e11d35] transition-colors"
            >
              زيارة قناة يوتيوب الرسمية
              <ExternalLink className="w-4 h-4 text-[#e11d35]" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {VIDEO_TESTIMONIALS.map((vid) => (
              <button
                key={vid.id}
                type="button"
                onClick={(e) => {
                  videoTriggerRef.current = e.currentTarget;
                  setActiveVideoId(vid.id);
                }}
                aria-label={`تشغيل فيديو شهادة ${vid.name}`}
                className="group relative rounded-2xl overflow-hidden bg-[#070708] border border-black/15 shadow-xl cursor-pointer text-right w-full"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src={vid.thumb}
                    width={480}
                    height={360}
                    alt={vid.name}
                    loading="lazy"
                    className="w-full h-full object-cover opacity-85 group-hover:scale-105 group-hover:opacity-100 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
                  <span className="w-16 h-16 rounded-full bg-[#e11d35] group-hover:scale-110 text-white flex items-center justify-center shadow-[0_12px_35px_rgba(225,29,53,0.6)] transition-transform absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <Play className="w-7 h-7 fill-white mr-0.5" />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-bold text-[#ff8a98]">{vid.role}</p>
                      <p className="text-white font-black text-lg leading-tight mt-0.5">
                        {vid.name}
                      </p>
                      <p className="text-zinc-300 text-xs mt-1">{vid.project}</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-white/15 backdrop-blur text-white text-[10px] font-bold shrink-0">
                      فيديو رسمي
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* 3. Architectural Values Manifesto with Crisp Icons & Hover Depth */}
        <div className="pt-14 border-t border-black/10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CORE_VALUES.map((v, i) => {
              const Icon = i === 0 ? Target : i === 1 ? Eye : Compass;
              return (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  className="group rounded-2xl bg-white hover:bg-[#070708] border border-black/10 hover:border-[#e11d35]/60 p-7 transition-all duration-300 flex flex-col justify-between gap-5 shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="w-12 h-12 rounded-xl bg-white group-hover:bg-[#e11d35] text-[#e11d35] group-hover:text-white border border-black/10 group-hover:border-[#e11d35] flex items-center justify-center transition-colors shadow-sm">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="text-xs font-bold text-zinc-500 group-hover:text-[#ff8a98]">
                        قيَمنا • 0{i + 1}
                      </span>
                    </div>
                    <h3 className="text-2xl font-black text-[#070708] group-hover:text-white transition-colors mb-2.5">
                      {v.title}
                    </h3>
                    <p className="text-sm text-zinc-600 group-hover:text-zinc-300 leading-relaxed transition-colors">
                      {v.desc}
                    </p>
                  </div>
                  <div className="h-[2px] w-10 bg-[#e11d35] group-hover:w-full transition-all duration-500 rounded-full" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Video Lightbox Modal */}
      <AnimatePresence>
        {activeVideoId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveVideoId(null)}
            className="fixed inset-0 z-[85] bg-black/92 backdrop-blur-md p-4 sm:p-8 flex items-center justify-center"
          >
            <motion.div
              ref={videoDialogRef}
              role="dialog"
              aria-modal="true"
              aria-label="شهادة عميل كيان ميديا"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl bg-[#0a0a0d] border border-white/15 rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="px-4 py-3 bg-[#15151b] border-b border-white/10 flex items-center justify-between gap-3">
                <span className="text-sm font-bold text-white">شهادة عميل كيان ميديا</span>
                <div className="flex items-center gap-2">
                  <a
                    href={`https://www.youtube.com/watch?v=${activeVideoId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    فتح على يوتيوب
                  </a>
                  <button
                    ref={videoCloseRef}
                    type="button"
                    aria-label="إغلاق الفيديو"
                    onClick={() => setActiveVideoId(null)}
                    className="p-2 rounded-lg bg-white/10 hover:bg-[#e11d35] text-white cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <div className="aspect-video bg-black">
                <iframe
                  tabIndex={-1}
                  src={`https://www.youtube.com/embed/${activeVideoId}?autoplay=1`}
                  title="شهادة عميل كيان ميديا"
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
