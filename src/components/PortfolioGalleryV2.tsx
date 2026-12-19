"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ExternalLink,
  MessageCircle,
  X,
  Maximize2,
  MapPin,
} from "lucide-react";
import { KAYAN_BRAND } from "@/data/kayan-data";
import portfolioMedia from "@/data/portfolio-media.json";

interface CaseStudy {
  path: string;
  title: string;
  image: string;
  liveUrl: string;
  category: string;
  market: string;
  scope: string;
}

function classifyProject(item: { path: string; title: string; image: string; liveUrl: string }): CaseStudy {
  const t = item.title.toLowerCase();
  const u = item.liveUrl.toLowerCase();
  let category = "مواقع شركات";
  if (/(متجر|نجف|اثاث|أثاث|فنادق|تجهيزات|تموين|audio|shop|store|مشروع)/.test(t + " " + u)) {
    category = "متاجر ومنصات";
  } else if (/(معمار|مقاول|مصاعد|ترميم|عوازل|عقار|الزهرنة|mix|building|contract)/.test(t + " " + u)) {
    category = "مقاولات وعقارات";
  } else if (/(نقل|عفش|تنظيف|تعقيم|سيارات|شحن|توصيل)/.test(t)) {
    category = "خدمات ونقل";
  }
  const market =
    u.includes(".sa") || /(سعود|خليج|رياض|جدة|الشمري|الميس|سنود|تفاصيل|الكو|الخليج|مكة)/.test(t)
      ? "السعودية"
      : "مصر";
  const scope =
    category === "متاجر ومنصات"
      ? "تطوير متجر ومنصة عرض متكاملة + سيو"
      : category === "مقاولات وعقارات"
      ? "موقع شركة مؤسسي + هيكلة مشاريع وتصدر بحث"
      : category === "خدمات ونقل"
      ? "صفحة خدمات عالية التحويل + سيو محلي ومكالمات"
      : "تصميم موقع شركة مخصص + تجربة مستخدم وسرعة";

  return { ...item, category, market, scope };
}

const ALL_REAL_PROJECTS: CaseStudy[] = portfolioMedia
  .filter((p) => p && p.image && !p.title.includes("اعرف أفضل"))
  .map(classifyProject);

const FILTER_TABS = [
  "الكل",
  "السعودية",
  "مصر",
  "مواقع شركات",
  "متاجر ومنصات",
  "مقاولات وعقارات",
  "خدمات ونقل",
] as const;

export default function PortfolioGalleryV2() {
  const [filter, setFilter] = useState<(typeof FILTER_TABS)[number]>("الكل");
  const [preview, setPreview] = useState<CaseStudy | null>(null);

  const visible = ALL_REAL_PROJECTS.filter((p) => {
    if (filter === "الكل") return true;
    if (filter === "السعودية" || filter === "مصر") return p.market === filter;
    return p.category === filter;
  }).slice(0, 10);

  const featured = visible[0];
  const rest = visible.slice(1, 7);

  return (
    <section
      id="portfolio"
      className="py-20 sm:py-28 bg-[#070708] bg-fine-noise text-white relative overflow-hidden"
    >
      <div className="absolute top-1/3 right-0 w-[480px] h-[480px] rounded-full bg-[#e11d35]/10 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold text-[#e11d35] tracking-wider flex items-center gap-2 mb-3">
              <span className="w-8 h-[2px] bg-[#e11d35]" />
              نماذج حية من أعمالنا المنفذة
            </p>
            <h2 className="text-3xl sm:text-5xl font-black leading-[1.14] tracking-tight">
              شاهد جودة الشغل <span className="text-[#e11d35]">الحقيقي</span> بالصورة والرابط الحي
            </h2>
            <p className="text-zinc-400 mt-4 text-base sm:text-lg leading-relaxed">
              لقطات حقيقية من مواقع عملائنا في مصر والسعودية — اضغط على أي مشروع لمعاينته بحجم
              كامل أو زيارة الموقع مباشرة.
            </p>
          </div>
          <Link
            href="/سابقة-الاعمال/"
            className="inline-flex items-center gap-2 self-start lg:self-auto px-6 py-3.5 rounded-xl border border-white/20 hover:bg-white hover:text-[#070708] text-white text-sm font-bold transition-all"
          >
            أرشيف كل المشاريع ({ALL_REAL_PROJECTS.length}+)
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>

        {/* Filter bar */}
        <div className="flex flex-wrap gap-2 mb-12 pb-6 border-b border-white/10">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                filter === tab
                  ? "bg-[#e11d35] text-white shadow-lg shadow-[#e11d35]/25"
                  : "bg-white/[0.04] border border-white/10 text-zinc-300 hover:text-white hover:border-white/30"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Asymmetric Featured Case Study */}
        {featured && (
          <motion.article
            key={featured.path}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8 rounded-2xl bg-[#111115] border border-white/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12 group"
          >
            {/* Large Real Browser Mockup */}
            <div className="lg:col-span-7 bg-[#18181e] p-4 sm:p-6 flex items-center">
              <div className="w-full rounded-xl overflow-hidden border border-white/10 shadow-2xl">
                <div className="h-8 px-3 bg-[#101014] border-b border-white/10 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#e11d35]" />
                    <span className="w-2 h-2 rounded-full bg-zinc-600" />
                    <span className="w-2 h-2 rounded-full bg-zinc-700" />
                  </div>
                  <span
                    dir="ltr"
                    className="text-[10px] font-mono text-zinc-400 truncate max-w-[240px]"
                  >
                    {featured.liveUrl || "kayanmedia.com"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPreview(featured)}
                    className="text-zinc-400 hover:text-white cursor-pointer"
                    aria-label="معاينة بحجم كامل"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div
                  onClick={() => setPreview(featured)}
                  className="relative aspect-[16/10] overflow-hidden cursor-pointer bg-black"
                >
                  <img
                    src={featured.image}
                    alt={featured.title}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>
            </div>

            {/* Featured Details */}
            <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center gap-2.5 mb-5">
                  <span className="px-3 py-1 rounded-full bg-[#e11d35] text-white text-[11px] font-extrabold">
                    مشروع مميّز
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-300 border border-white/15 px-2.5 py-1 rounded-full">
                    <MapPin className="w-3 h-3 text-[#e11d35]" />
                    {featured.market}
                  </span>
                </div>
                <p className="text-xs font-mono text-zinc-400 mb-2">{featured.category}</p>
                <h3 className="text-2xl sm:text-4xl font-black leading-tight text-white">
                  {featured.title}
                </h3>
                <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mt-4">
                  {featured.scope} — تنفيذ كامل من الهيكلة وتجربة المستخدم حتى الإطلاق وضبط
                  معايير السرعة والظهور في نتائج البحث.
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/10">
                <div className="flex flex-wrap gap-2.5">
                  {featured.liveUrl && (
                    <a
                      href={featured.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-w-[160px] py-3 px-4 rounded-xl bg-white hover:bg-zinc-200 text-[#070708] font-extrabold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      زيارة الموقع الحي
                    </a>
                  )}
                  <Link
                    href={`/${featured.path}/`}
                    className="flex-1 min-w-[140px] py-3 px-4 rounded-xl border border-white/20 hover:border-[#e11d35] text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    تفاصيل الحالة
                    <ArrowLeft className="w-4 h-4" />
                  </Link>
                </div>
                <a
                  href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
                    `مرحباً كيان ميديا، أعجبني مشروع "${featured.title}" وأرغب في تنفيذ موقع مشابه.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl bg-[#e11d35]/15 hover:bg-[#e11d35] border border-[#e11d35]/40 text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  أريد موقعاً بمستوى هذا المشروع
                </a>
              </div>
            </div>
          </motion.article>
        )}

        {/* Image-First Grid of Real Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((item) => (
            <article
              key={item.path}
              className="group bg-[#111115] border border-white/10 hover:border-[#e11d35]/70 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col"
            >
              {/* Screenshot with mini browser chrome */}
              <div
                onClick={() => setPreview(item)}
                className="relative aspect-[16/10] bg-black overflow-hidden cursor-pointer border-b border-white/10"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur border border-white/15 text-[10px] font-bold text-white">
                  {item.market}
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setPreview(item);
                  }}
                  aria-label="تكبير المعاينة"
                  className="absolute bottom-3 left-3 p-2 rounded-lg bg-black/70 hover:bg-[#e11d35] text-white opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold text-[#ff6b7d] mb-1">{item.category}</p>
                  <h3 className="text-lg font-extrabold text-white leading-snug line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1.5 line-clamp-1">{item.scope}</p>
                </div>

                <div className="pt-3.5 border-t border-white/10 flex items-center justify-between gap-2 text-xs font-bold">
                  <Link
                    href={`/${item.path}/`}
                    className="text-white hover:text-[#e11d35] inline-flex items-center gap-1 transition-colors"
                  >
                    التفاصيل
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </Link>
                  <div className="flex items-center gap-3">
                    {item.liveUrl && (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-zinc-400 hover:text-white inline-flex items-center gap-1 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        الموقع
                      </a>
                    )}
                    <a
                      href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
                        `أريد مشروعاً مشابهاً لـ: ${item.title}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-400 hover:text-emerald-300"
                    >
                      أريد مشابهاً
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox Preview Modal */}
      <AnimatePresence>
        {preview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreview(null)}
            className="fixed inset-0 z-[70] bg-black/90 backdrop-blur-md p-4 sm:p-8 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl bg-[#111115] border border-white/15 rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="px-5 py-3.5 bg-[#18181e] border-b border-white/10 flex items-center justify-between gap-4">
                <div>
                  <p className="text-white font-extrabold text-sm sm:text-base">{preview.title}</p>
                  <p className="text-xs text-zinc-400">{preview.scope}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setPreview(null)}
                  className="p-2 rounded-lg bg-white/10 hover:bg-[#e11d35] text-white cursor-pointer transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="max-h-[65vh] overflow-y-auto bg-black">
                <img
                  src={preview.image}
                  alt={preview.title}
                  className="w-full h-auto object-contain"
                />
              </div>
              <div className="p-4 sm:px-6 bg-[#141418] border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2.5">
                  {preview.liveUrl && (
                    <a
                      href={preview.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 rounded-xl bg-white text-[#070708] font-extrabold text-xs sm:text-sm inline-flex items-center gap-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                      فتح الموقع الحي
                    </a>
                  )}
                  <Link
                    href={`/${preview.path}/`}
                    className="px-5 py-2.5 rounded-xl border border-white/20 text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2"
                  >
                    صفحة المشروع
                  </Link>
                </div>
                <a
                  href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
                    `مرحباً كيان ميديا، أريد تنفيذ مشروع مشابه لـ: ${preview.title}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-[#e11d35] hover:bg-[#be1227] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  اطلب موقعاً مشابهاً الآن
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
