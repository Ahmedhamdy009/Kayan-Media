"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { TESTIMONIALS, CORE_VALUES } from "@/data/kayan-data";

export default function TestimonialsEditorialV2() {
  const [idx, setIdx] = useState(0);
  const current = TESTIMONIALS[idx];

  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-20">
        {/* Asymmetric Luxury Pull-Quote */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-4 space-y-5">
            <p className="text-xs font-extrabold text-[#e11d35] tracking-wider flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#e11d35]" />
              شهادات عملائنا الحقيقية
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-[#070708] leading-tight">
              ثقة ممتدة في مصر والسعودية منذ 2008
            </h2>
            <div className="space-y-2 pt-2">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => setIdx(i)}
                  className={`w-full p-3.5 rounded-xl flex items-center gap-3 text-right transition-all cursor-pointer border ${
                    i === idx
                      ? "bg-[#070708] text-white border-[#070708] shadow-lg"
                      : "bg-[#f6f6f8] text-[#070708] border-transparent hover:border-black/15"
                  }`}
                >
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover shrink-0 border border-white/20"
                  />
                  <div className="min-w-0">
                    <p className="font-bold text-sm truncate">{t.name}</p>
                    <p className={`text-[11px] truncate ${i === idx ? "text-zinc-400" : "text-zinc-500"}`}>
                      {t.role}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="relative border-r-4 border-[#e11d35] bg-[#f6f6f8] rounded-l-3xl p-8 sm:p-12 lg:p-14 min-h-[300px] flex flex-col justify-between">
              <Quote className="w-14 h-14 text-[#e11d35]/15 absolute top-6 left-6" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.name}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-1 text-[#e11d35]">
                    {[...Array(5)].map((_, s) => (
                      <Star key={s} className="w-5 h-5 fill-[#e11d35]" />
                    ))}
                  </div>
                  <blockquote className="text-xl sm:text-3xl font-extrabold text-[#070708] leading-snug">
                    &ldquo;{current.quote}&rdquo;
                  </blockquote>
                  <div className="pt-4 border-t border-black/10 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-black text-[#070708] text-base">{current.name}</p>
                      <p className="text-xs text-zinc-500 mt-0.5">{current.role}</p>
                    </div>
                    <span className="px-3 py-1.5 rounded-full bg-white border border-black/10 text-xs font-bold text-[#e11d35]">
                      {current.project}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Hairline Architectural Values Manifesto (NO boxes!) */}
        <div className="pt-12 border-t border-black/10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {CORE_VALUES.map((v, i) => (
              <div key={v.title} className="space-y-3 border-t-2 border-[#070708] pt-5 relative">
                <span className="font-mono text-xs font-bold text-[#e11d35]">
                  0{i + 1} / PHILOSOPHY
                </span>
                <h3 className="text-2xl font-black text-[#070708]">{v.title}</h3>
                <p className="text-sm text-zinc-600 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
