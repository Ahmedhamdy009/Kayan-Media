"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Globe, MapPin, MessageCircle } from "lucide-react";
import { KAYAN_BRAND, PORTFOLIO_HIGHLIGHTS } from "@/data/kayan-data";

const CATEGORIES = [
  "الكل",
  "مواقع شركات",
  "متاجر ومنصات",
  "مقاولات وعقارات",
  "خدمات ونقل",
  "سيو وتسويق",
] as const;

export default function PortfolioSection() {
  const [active, setActive] = useState<(typeof CATEGORIES)[number]>("الكل");

  const filtered =
    active === "الكل"
      ? PORTFOLIO_HIGHLIGHTS.slice(0, 9)
      : PORTFOLIO_HIGHLIGHTS.filter((p) => p.category === active);

  return (
    <section id="portfolio" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold text-[#e11d35] tracking-wider mb-3">
              <span className="w-6 h-[2px] bg-[#e11d35]" />
              نماذج حقيقية من سابقة الأعمال
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0a0a0b] leading-tight tracking-tight">
              مشاريع بنيناها لعملائنا في مصر والسعودية
            </h2>
            <p className="text-zinc-600 mt-3 text-base sm:text-lg leading-relaxed">
              تصفّح عيّنة من أكثر من 58 مشروعاً مؤرشفاً في سابقة أعمال كيان ميديا عبر قطاعات
              متنوعة.
            </p>
          </div>
          <Link
            href="/سابقة-الاعمال/"
            className="inline-flex items-center gap-2 self-start lg:self-auto px-5 py-3 rounded-xl border border-zinc-300 hover:border-[#0a0a0b] hover:bg-[#0a0a0b] hover:text-white text-[#0a0a0b] text-sm font-bold transition-all"
          >
            عرض كل سابقة الأعمال (58)
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-10 pb-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                active === cat
                  ? "bg-[#0a0a0b] text-white shadow-md"
                  : "bg-[#f5f5f7] text-zinc-600 hover:bg-zinc-200 hover:text-[#0a0a0b]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, idx) => (
            <article
              key={item.href}
              className="group relative bg-[#f5f5f7] hover:bg-[#0a0a0b] border border-zinc-200 hover:border-[#e11d35]/60 rounded-3xl p-6 transition-all duration-300 flex flex-col justify-between min-h-[260px]"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="px-3 py-1 rounded-lg bg-white group-hover:bg-white/10 text-xs font-bold text-[#0a0a0b] group-hover:text-white transition-colors">
                    {item.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-500 group-hover:text-zinc-300">
                    <MapPin className="w-3.5 h-3.5 text-[#e11d35]" />
                    {item.market}
                  </span>
                </div>

                {/* Stylized index accent */}
                <div className="text-[11px] font-mono text-zinc-400 group-hover:text-[#ff6b7d] mb-2">
                  PROJECT // {String(idx + 1).padStart(2, "0")}
                </div>

                <h3 className="text-xl font-extrabold text-[#0a0a0b] group-hover:text-white leading-snug transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-zinc-600 group-hover:text-zinc-300 mt-2 leading-relaxed">
                  {item.scope}
                </p>
                <p className="text-xs font-semibold text-[#e11d35] group-hover:text-[#ff8a98] mt-3 flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5" />
                  {item.outcome}
                </p>
              </div>

              <div className="pt-5 mt-5 border-t border-zinc-200 group-hover:border-white/10 flex items-center justify-between gap-3">
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0a0a0b] group-hover:text-white transition-colors"
                >
                  تفاصيل المشروع
                  <ArrowLeft className="w-4 h-4 text-[#e11d35] group-hover:-translate-x-1 transition-transform" />
                </Link>
                <a
                  href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
                    `مرحباً كيان ميديا، أعجبني مشروع "${item.title}" وأريد تنفيذ مشروع مشابه.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-emerald-700 group-hover:text-emerald-400 inline-flex items-center gap-1 hover:underline"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  أريد مشابهاً
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
