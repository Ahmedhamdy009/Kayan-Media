import Link from "next/link";
import { ArrowLeft, Phone, MessageCircle, ArrowUpLeft } from "lucide-react";
import { KAYAN_BRAND, PARTNER_LOGOS } from "@/data/kayan-data";
import seoRoutes from "@/data/kayan-seo-routes.json";
import featuredPostsData from "@/data/featured-posts.json";
import HeroShowcaseV2 from "@/components/HeroShowcaseV2";
import ServicesStageV2 from "@/components/ServicesStageV2";
import PortfolioGalleryV2 from "@/components/PortfolioGalleryV2";
import IndustriesSectionV2 from "@/components/IndustriesSectionV2";
import ProcessTimelineV2 from "@/components/ProcessTimelineV2";
import PerformanceCompareV2 from "@/components/PerformanceCompareV2";
import QuoteBuilder from "@/components/QuoteBuilder";
import TestimonialsEditorialV2 from "@/components/TestimonialsEditorialV2";
import InfrastructureSectionV4 from "@/components/InfrastructureSectionV4";
import FaqAccordion from "@/components/FaqAccordion";
import ContactSection from "@/components/ContactSection";

const TICKER_WORDS = [
  "تصميم معماري فريد",
  "هندسة ويب فائقة السرعة",
  "تصدر نتائج جوجل",
  "متاجر عالية التحويل",
  "تطبيقات جوال ذكية",
  "هوية تجارية مؤثرة",
];

const LIGHT_INK_LOGOS = [
  "3OMRTK-LOGO.webp",
  "artlogo.webp",
  "LAWER.webp",
  "MAYSLOGO-1.webp",
];

function isLightInkLogo(url: string) {
  return LIGHT_INK_LOGOS.some((fn) => url.includes(fn));
}

export default function HomePage() {
  const featuredPosts = featuredPostsData;
  const heroPosts = featuredPosts.slice(0, 2);
  const listPosts = featuredPosts.slice(2, 8);
  const logoRowA = PARTNER_LOGOS.slice(0, 7);
  const logoRowB = PARTNER_LOGOS.slice(7);

  return (
    <>
      {/* 1. CINEMATIC HERO + LIVE MULTI-DEVICE SHOWCASE */}
      <HeroShowcaseV2 />

      {/* 2. KINETIC OUTLINE TICKER + DUAL-ROW CLIENT LOGO WALL */}
      <section className="bg-[#0e0e11] text-white border-y border-white/10 overflow-hidden marquee-pause">
        {/* Giant scrolling manifesto strip */}
        <div className="py-5 border-b border-white/10 overflow-hidden">
          <div className="animate-marquee-ticker items-center gap-10 whitespace-nowrap">
            {[...TICKER_WORDS, ...TICKER_WORDS, ...TICKER_WORDS].map((word, i) => (
              <span key={`${word}-${i}`} className="inline-flex items-center gap-10">
                <span
                  className={`text-2xl sm:text-4xl font-black tracking-tight ${
                    i % 2 === 0 ? "text-white" : "text-stroke-white"
                  }`}
                >
                  {word}
                </span>
                <span className="w-2.5 h-2.5 rotate-45 bg-[#e11d35] inline-block shrink-0" />
              </span>
            ))}
          </div>
        </div>

        {/* Dual-row opposite-direction real partner logos */}
        <div className="py-10 bg-white space-y-5 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between text-xs font-bold text-zinc-500">
            <span>شركاء النجاح — علامات تجارية ومؤسسات وثقت في كيان ميديا</span>
            <span className="font-mono text-[#e11d35]">+500 CLIENTS</span>
          </div>

          <div className="overflow-hidden">
            <div className="animate-marquee-slow items-center gap-6 px-4">
              {[...logoRowA, ...logoRowA, ...logoRowA].map((logo, idx) => {
                const darkTile = isLightInkLogo(logo);
                return (
                  <div
                    key={`a-${idx}`}
                    className={`h-16 w-40 px-4 rounded-xl border flex items-center justify-center shrink-0 transition-all duration-300 ${
                      darkTile
                        ? "bg-[#111116] border-white/10 hover:border-[#e11d35]/60"
                        : "bg-[#f6f6f8] border-black/8 hover:border-[#e11d35]/40"
                    }`}
                  >
                    <img
                      src={logo}
                      alt="شريك نجاح كيان ميديا"
                      className="max-h-10 max-w-[120px] object-contain opacity-90 hover:opacity-100 hover:scale-105 transition-all"
                      loading="lazy"
                    />
                  </div>
                );
              })}
            </div>
          </div>

          <div className="overflow-hidden">
            <div className="animate-marquee-reverse items-center gap-6 px-4">
              {[...logoRowB, ...logoRowB, ...logoRowB].map((logo, idx) => {
                const darkTile = isLightInkLogo(logo);
                return (
                  <div
                    key={`b-${idx}`}
                    className={`h-16 w-40 px-4 rounded-xl border flex items-center justify-center shrink-0 transition-all duration-300 ${
                      darkTile
                        ? "bg-[#111116] border-white/10 hover:border-[#e11d35]/60"
                        : "bg-[#f6f6f8] border-black/8 hover:border-[#e11d35]/40"
                    }`}
                  >
                    <img
                      src={logo}
                      alt="شريك نجاح كيان ميديا"
                      className="max-h-10 max-w-[120px] object-contain opacity-90 hover:opacity-100 hover:scale-105 transition-all"
                      loading="lazy"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE SPLIT-SCREEN SERVICES STAGE */}
      <ServicesStageV2 />

      {/* 4. REAL-SCREENSHOT FLAGSHIP PORTFOLIO GALLERY + LIGHTBOX */}
      <PortfolioGalleryV2 />

      {/* 5. INTERACTIVE INDUSTRY BLUEPRINTS SWITCHER */}
      <IndustriesSectionV2 />

      {/* 6. SCROLL-LINKED VERTICAL EXECUTION TIMELINE */}
      <ProcessTimelineV2 />

      {/* 7. PERFORMANCE & ENGINEERING COMPARISON (SVG RINGS) */}
      <PerformanceCompareV2 />

      {/* 8. INTERACTIVE INSTANT QUOTE BUILDER */}
      <QuoteBuilder />

      {/* 9. AUTO-SLIDER TESTIMONIALS + REAL YOUTUBE VIDEOS + VALUES */}
      <TestimonialsEditorialV2 />

      {/* 10. ENTERPRISE HOSTING, CLOUD SECURITY & PAYMENT INTEGRATIONS */}
      <InfrastructureSectionV4 />

      {/* 11. VISUAL EDITORIAL ARTICLES MAGAZINE (REAL VERIFIED COVERS) */}
      <section className="py-20 sm:py-28 bg-white border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b-2 border-[#070708]">
            <div>
              <p className="text-xs font-extrabold text-[#e11d35] tracking-wider mb-2">
                المكتبة المعرفية وأرشيف السيو
              </p>
              <h2 className="text-3xl sm:text-5xl font-black text-[#070708]">
                أحدث المقالات الإرشادية
              </h2>
            </div>
            <Link
              href="/أفضل-شركات-تصميم-مواقع-انترنت/"
              className="inline-flex items-center gap-2 text-sm font-extrabold text-[#070708] hover:text-[#e11d35] transition-colors"
            >
              تصفح كل المقالات ({seoRoutes.posts.length})
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>

          {/* 2 Featured Cover Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {heroPosts.map((post, i) => (
              <Link
                key={post.path}
                href={`/${post.path}/`}
                className="group rounded-2xl overflow-hidden bg-[#070708] text-white border border-black/15 hover:border-[#e11d35] transition-all flex flex-col shadow-xl"
              >
                <div className="relative aspect-[16/9] bg-zinc-900 overflow-hidden">
                  {post.image && (
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      className="w-full h-full object-cover opacity-90 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                  <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#e11d35] text-white text-[10px] font-extrabold">
                    {i === 0 ? "مقال مميّز" : "دليل شامل"}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <h3 className="text-xl sm:text-2xl font-black leading-snug group-hover:text-[#ff6b7d] transition-colors">
                    {post.title}
                  </h3>
                  <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs text-zinc-400">
                    <span>قراءة • 4 دقائق</span>
                    <span className="font-bold text-white group-hover:text-[#e11d35] inline-flex items-center gap-1 transition-colors">
                      اقرأ المقال
                      <ArrowUpLeft className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* 6 Horizontal Visual Thumbnail Rows */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {listPosts.map((post, i) => (
              <Link
                key={post.path}
                href={`/${post.path}/`}
                className="group p-3.5 rounded-2xl bg-[#f6f6f8] hover:bg-white border border-black/8 hover:border-[#e11d35]/60 hover:shadow-lg transition-all flex items-center gap-4"
              >
                <div className="w-28 sm:w-32 aspect-[16/10] rounded-xl overflow-hidden bg-zinc-200 shrink-0">
                  {post.image && (
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex items-center gap-2 text-[10px] font-bold">
                    <span className="font-mono text-[#e11d35]">
                      {String(i + 3).padStart(2, "0")}
                    </span>
                    <span className="text-zinc-500">مقال إرشادي</span>
                  </div>
                  <h3 className="text-sm sm:text-base font-extrabold text-[#070708] group-hover:text-[#e11d35] leading-snug line-clamp-2 transition-colors">
                    {post.title}
                  </h3>
                </div>
                <span className="hidden sm:flex shrink-0 w-9 h-9 rounded-full border border-black/10 group-hover:bg-[#e11d35] group-hover:border-[#e11d35] group-hover:text-white items-center justify-center transition-all">
                  <ArrowUpLeft className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 12. ASYMMETRIC FAQ + STICKY EXPERT CALLOUT */}
      <section className="py-20 sm:py-28 bg-[#f6f6f8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-32 space-y-5">
            <p className="text-xs font-extrabold text-[#e11d35] tracking-wider flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#e11d35]" />
              الأسئلة الشائعة
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-[#070708] leading-tight">
              كل ما تحتاج معرفته قبل بدء مشروعك
            </h2>
            <p className="text-sm text-zinc-600 leading-relaxed">
              لم تجد إجابة سؤالك؟ تحدث مباشرةً مع مستشارنا الآن بدون أي التزام.
            </p>
            <div className="flex flex-col gap-2.5 pt-2">
              <a
                href={`tel:${KAYAN_BRAND.phone}`}
                className="py-3.5 px-5 rounded-xl bg-[#070708] hover:bg-[#e11d35] text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4" />
                اتصل: <span dir="ltr">{KAYAN_BRAND.phone}</span>
              </a>
              <a
                href={`https://wa.me/${KAYAN_BRAND.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 px-5 rounded-xl bg-white border border-black/15 hover:border-emerald-600 text-[#070708] font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                اسألنا عبر واتساب
              </a>
            </div>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion />
          </div>
        </div>
      </section>

      {/* 13. CLOSING CONTACT & WORKING FORM */}
      <ContactSection />
    </>
  );
}
