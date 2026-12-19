import Link from "next/link";
import { ArrowLeft, CreditCard, Phone, MessageCircle, ArrowUpLeft } from "lucide-react";
import {
  KAYAN_BRAND,
  PARTNER_LOGOS,
  TECH_PARTNERS,
  PAYMENT_INTEGRATIONS,
} from "@/data/kayan-data";
import seoRoutes from "@/data/kayan-seo-routes.json";
import HeroShowcaseV2 from "@/components/HeroShowcaseV2";
import ServicesStageV2 from "@/components/ServicesStageV2";
import PortfolioGalleryV2 from "@/components/PortfolioGalleryV2";
import IndustriesSectionV2 from "@/components/IndustriesSectionV2";
import ProcessTimelineV2 from "@/components/ProcessTimelineV2";
import PerformanceCompareV2 from "@/components/PerformanceCompareV2";
import QuoteBuilder from "@/components/QuoteBuilder";
import TestimonialsEditorialV2 from "@/components/TestimonialsEditorialV2";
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

export default function HomePage() {
  const featuredPosts = seoRoutes.posts.slice(0, 8);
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
              {[...logoRowA, ...logoRowA, ...logoRowA].map((logo, idx) => (
                <div
                  key={`a-${idx}`}
                  className="h-16 w-40 px-4 rounded-xl bg-[#f6f6f8] border border-black/5 flex items-center justify-center shrink-0 grayscale hover:grayscale-0 opacity-80 hover:opacity-100 transition-all duration-300"
                >
                  <img
                    src={logo}
                    alt="شريك نجاح كيان ميديا"
                    className="max-h-10 max-w-[120px] object-contain"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden">
            <div className="animate-marquee-reverse items-center gap-6 px-4">
              {[...logoRowB, ...logoRowB, ...logoRowB].map((logo, idx) => (
                <div
                  key={`b-${idx}`}
                  className="h-16 w-40 px-4 rounded-xl bg-[#f6f6f8] border border-black/5 flex items-center justify-center shrink-0 grayscale hover:grayscale-0 opacity-80 hover:opacity-100 transition-all duration-300"
                >
                  <img
                    src={logo}
                    alt="شريك نجاح كيان ميديا"
                    className="max-h-10 max-w-[120px] object-contain"
                    loading="lazy"
                  />
                </div>
              ))}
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

      {/* 9. EDITORIAL PULL-QUOTE TESTIMONIALS + VALUES MANIFESTO */}
      <TestimonialsEditorialV2 />

      {/* 10. PAYMENT GATEWAYS & CLOUD INFRASTRUCTURE */}
      <section className="py-12 bg-[#0e0e11] text-white border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-[#e11d35] flex items-center justify-center shrink-0">
                <CreditCard className="w-5 h-5 text-white" />
              </span>
              <div>
                <h3 className="text-base sm:text-lg font-extrabold">
                  بوابات الدفع والاستضافة العالمية المعتمدة
                </h3>
                <p className="text-xs text-zinc-400">
                  تكامل مباشر وآمن للبيع والتحصيل داخل مصر والسعودية والخليج
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {PAYMENT_INTEGRATIONS.map((pg) => (
                <span
                  key={pg}
                  className="px-3.5 py-1.5 rounded-lg bg-white/[0.06] border border-white/10 text-xs font-bold text-zinc-200 hover:border-[#e11d35]/60 transition-colors"
                >
                  {pg}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-center sm:justify-between gap-8">
            {TECH_PARTNERS.map((tp) => (
              <div
                key={tp.name}
                className="h-9 flex items-center bg-white/95 px-4 py-1.5 rounded-lg opacity-85 hover:opacity-100 transition-opacity"
              >
                <img
                  src={tp.img}
                  alt={tp.name}
                  className="max-h-6 w-auto object-contain"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. NEWSPAPER-STYLE HAIRLINE ARTICLES INDEX */}
      <section className="py-20 sm:py-28 bg-white border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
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

          <div className="divide-y divide-black/10">
            {featuredPosts.map((post, i) => (
              <Link
                key={post.path}
                href={`/${post.path}/`}
                className="group py-5 sm:py-6 flex items-center justify-between gap-4 hover:pr-3 transition-all"
              >
                <div className="flex items-center gap-5 min-w-0">
                  <span className="font-mono text-sm font-bold text-zinc-400 group-hover:text-[#e11d35] shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-base sm:text-xl font-extrabold text-[#070708] group-hover:text-[#e11d35] transition-colors truncate">
                    {post.title}
                  </h3>
                </div>
                <span className="shrink-0 w-10 h-10 rounded-full border border-black/15 group-hover:bg-[#e11d35] group-hover:border-[#e11d35] group-hover:text-white flex items-center justify-center transition-all">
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
