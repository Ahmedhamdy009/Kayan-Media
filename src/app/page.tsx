import Link from "next/link";
import {
  ArrowLeft,
  Phone,
  MessageCircle,
  Globe,
  ShoppingBag,
  TrendingUp,
  Smartphone,
  Megaphone,
  Palette,
  Layers,
  ShieldCheck,
  CheckCircle2,
  Star,
  Quote,
  Award,
  Clock,
  Headphones,
  CreditCard,
  BookOpen,
} from "lucide-react";
import {
  KAYAN_BRAND,
  KAYAN_STATS,
  KAYAN_SERVICES,
  METHODOLOGY_STEPS,
  TESTIMONIALS,
  PARTNER_LOGOS,
  TECH_PARTNERS,
  PAYMENT_INTEGRATIONS,
  CORE_VALUES,
} from "@/data/kayan-data";
import seoRoutes from "@/data/kayan-seo-routes.json";
import PortfolioSection from "@/components/PortfolioSection";
import QuoteBuilder from "@/components/QuoteBuilder";
import ContactSection from "@/components/ContactSection";
import FaqAccordion from "@/components/FaqAccordion";

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "web-design": Globe,
  ecommerce: ShoppingBag,
  seo: TrendingUp,
  "mobile-apps": Smartphone,
  marketing: Megaphone,
  branding: Palette,
  "erp-crm": Layers,
  "hosting-support": ShieldCheck,
};

export default function HomePage() {
  const featuredPosts = seoRoutes.posts.slice(0, 6);

  return (
    <>
      {/* 1. HERO — High-Impact Obsidian Architectural Band */}
      <section className="relative bg-arch-dark text-white overflow-hidden">
        {/* Subtle surgical crimson aura */}
        <div className="absolute top-0 right-1/4 w-[620px] h-[620px] rounded-full bg-[#e11d35]/12 blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[420px] h-[420px] rounded-full bg-[#e11d35]/8 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-20 sm:pt-20 sm:pb-28 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-7 space-y-7">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-xs sm:text-sm text-zinc-200">
                <span className="w-2 h-2 rounded-full bg-[#e11d35] animate-pulse" />
                <span>خبرة تمتد منذ 2008 في مصر والمملكة العربية السعودية</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-black leading-[1.16] tracking-tight">
                نبني لمشروعك <span className="text-[#e11d35]">منصة رقمية</span>
                <br />
                تتصدر البحث وتضاعف مبيعاتك
              </h1>

              <p className="text-zinc-300 text-base sm:text-lg lg:text-xl leading-relaxed max-w-2xl">
                في <strong className="text-white">كيان ميديا</strong> نصمم ونبرمج المواقع
                والمتاجر الإلكترونية وتطبيقات الجوال وحملات السيو والتسويق بهوية معمارية حديثة
                تمنح شركتك حضوراً يتفوق على المنافسين ويحوّل الزوار إلى مكالمات وعملاء فعليين.
              </p>

              {/* High-clarity CTAs */}
              <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                <a
                  href="#quote-builder"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-[#e11d35] hover:bg-[#be1227] text-white font-extrabold text-base shadow-xl shadow-[#e11d35]/30 transition-all hover:-translate-y-0.5"
                >
                  <span>اطلب عرض سعر لمشروعك</span>
                  <ArrowLeft className="w-5 h-5" />
                </a>
                <a
                  href={`tel:${KAYAN_BRAND.phone}`}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-white text-[#0a0a0b] hover:bg-zinc-200 font-extrabold text-base transition-all"
                >
                  <Phone className="w-5 h-5 text-[#e11d35]" />
                  <span>اتصل الآن للاستشارة</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2 text-xs sm:text-sm text-zinc-400">
                <a
                  href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
                    "مرحباً كيان ميديا، أرغب في الاستشارة حول موقع أو مشروع رقمي."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  أو راسلنا عبر واتساب — رد سريع
                </a>
                <span className="hidden sm:inline text-white/15">•</span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#e11d35]" />
                  حفاظ كامل على روابط وأرشفة موقعك القديم
                </span>
              </div>
            </div>

            {/* Hero Architectural Visual Card */}
            <div className="lg:col-span-5">
              <div className="relative bg-gradient-to-b from-[#17171b] to-[#0f0f12] border border-white/10 rounded-3xl p-6 sm:p-7 shadow-2xl">
                <div className="absolute top-0 inset-x-6 h-[2px] bg-gradient-to-r from-transparent via-[#e11d35] to-transparent" />

                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-[11px] font-mono text-[#ff6b7d] uppercase tracking-widest">
                      KAYAN DIGITAL SYSTEM
                    </p>
                    <h2 className="text-lg font-extrabold text-white mt-0.5">
                      نتائج وأرقام حقيقية
                    </h2>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-[#e11d35]/15 border border-[#e11d35]/30 flex items-center justify-center">
                    <Award className="w-5 h-5 text-[#e11d35]" />
                  </div>
                </div>

                {/* Live KPIs Grid */}
                <div className="grid grid-cols-2 gap-3.5 mb-6">
                  {KAYAN_STATS.map((st) => (
                    <div
                      key={st.label}
                      className="bg-black/50 border border-white/8 rounded-2xl p-4 hover:border-[#e11d35]/40 transition-colors"
                    >
                      <div className="text-2xl sm:text-3xl font-black text-white tracking-tight" dir="ltr">
                        {st.value}
                      </div>
                      <p className="text-xs text-zinc-400 mt-1 leading-snug">{st.label}</p>
                    </div>
                  ))}
                </div>

                {/* Quick feature checklist */}
                <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-4 space-y-2.5 text-sm">
                  <div className="flex items-center gap-2.5 text-zinc-200">
                    <Clock className="w-4 h-4 text-[#e11d35] shrink-0" />
                    <span>التزام صارم بمواعيد التسليم وجودة التنفيذ</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-zinc-200">
                    <TrendingUp className="w-4 h-4 text-[#e11d35] shrink-0" />
                    <span>بنية سيو متكاملة وتوافق كامل مع جوالات العملاء</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-zinc-200">
                    <Headphones className="w-4 h-4 text-[#e11d35] shrink-0" />
                    <span>دعم فني مستمر وفرعان في مدينة نصر والمعادي</span>
                  </div>
                </div>

                <Link
                  href="/سابقة-الاعمال/"
                  className="mt-5 w-full py-3 rounded-xl bg-white/5 hover:bg-[#e11d35] border border-white/10 hover:border-[#e11d35] text-white text-sm font-bold flex items-center justify-center gap-2 transition-all"
                >
                  استعرض سابقة أعمالنا (58 مشروعاً)
                  <ArrowLeft className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST MARQUEE — Real Partner Logos from kayanmedia.com */}
      <section className="py-10 bg-white border-b border-zinc-200 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-6 text-center">
          <p className="text-xs font-bold text-zinc-500 tracking-wide">
            شركاء النجاح — شركات ومؤسسات وثقت في كيان ميديا عبر مصر والخليج
          </p>
        </div>
        <div className="relative overflow-hidden">
          <div className="animate-kayan-marquee items-center gap-12 px-6">
            {[...PARTNER_LOGOS, ...PARTNER_LOGOS].map((logo, idx) => (
              <div
                key={`${logo}-${idx}`}
                className="h-14 w-36 flex items-center justify-center shrink-0 grayscale opacity-75 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              >
                <img
                  src={logo}
                  alt="شريك نجاح كيان ميديا"
                  className="max-h-12 max-w-[130px] object-contain"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CORE SERVICES — Clean Architectural Bento Grid */}
      <section id="services" className="py-20 sm:py-28 bg-arch-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold text-[#e11d35] tracking-wider mb-3">
                <span className="w-6 h-[2px] bg-[#e11d35]" />
                خدمات كيان ميديا المتكاملة
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0a0a0b] leading-tight tracking-tight">
                كل ما تحتاجه لبناء حضور رقمي قوي ومربح تحت سقف واحد
              </h2>
            </div>
            <Link
              href="/خدماتنا/"
              className="inline-flex items-center gap-2 self-start lg:self-auto px-5 py-3 rounded-xl bg-[#0a0a0b] hover:bg-[#e11d35] text-white text-sm font-bold transition-all"
            >
              تصفح كل الخدمات
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {KAYAN_SERVICES.map((srv) => {
              const Icon = SERVICE_ICONS[srv.id] || Globe;
              return (
                <Link
                  key={srv.id}
                  href={srv.href}
                  className="group relative bg-white border border-zinc-200 hover:border-[#e11d35] rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-5">
                      <div className="w-12 h-12 rounded-2xl bg-[#f5f5f7] group-hover:bg-[#e11d35] text-[#0a0a0b] group-hover:text-white flex items-center justify-center transition-colors">
                        <Icon className="w-6 h-6" />
                      </div>
                      {srv.badge && (
                        <span className="px-2.5 py-1 rounded-full bg-[#e11d35]/10 text-[#e11d35] text-[11px] font-bold">
                          {srv.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 mb-1.5">
                      {srv.enTag}
                    </p>
                    <h3 className="text-xl font-extrabold text-[#0a0a0b] group-hover:text-[#e11d35] transition-colors">
                      {srv.title}
                    </h3>
                    <p className="text-sm text-zinc-600 leading-relaxed mt-2.5">
                      {srv.shortDesc}
                    </p>
                  </div>

                  <div className="pt-5 mt-6 border-t border-zinc-100 flex items-center justify-between text-xs font-bold text-[#0a0a0b]">
                    <span>تفاصيل الخدمة</span>
                    <ArrowLeft className="w-4 h-4 text-[#e11d35] group-hover:-translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Mid-page Action Strip */}
          <div className="mt-12 bg-[#0a0a0b] text-white rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6 border border-white/10">
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold">
                محتار في اختيار الخدمة المناسبة أو تريد مقارنة التكلفة؟
              </h3>
              <p className="text-zinc-400 text-sm mt-1">
                تحدث معنا الآن وسيقدم لك فريق كيان ميديا استشارة مجانية وخطة واضحة بدون أي التزام.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={`tel:${KAYAN_BRAND.phone}`}
                className="px-5 py-3 rounded-xl bg-[#e11d35] hover:bg-[#be1227] text-white text-sm font-bold inline-flex items-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4" />
                اسأل خبيراً عبر مكالمة
              </a>
              <a
                href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
                  "مرحباً كيان ميديا، أحتاج استشارة لتحديد الخدمة الأنسب لمشروعي."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl bg-white/10 hover:bg-emerald-600 text-white text-sm font-bold inline-flex items-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                أرسل سؤالك واتساب
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FILTERABLE PORTFOLIO SHOWCASE */}
      <PortfolioSection />

      {/* 5. INTERACTIVE INSTANT QUOTE BUILDER */}
      <QuoteBuilder />

      {/* 6. METHODOLOGY — 5 Steps to Launch */}
      <section className="py-20 sm:py-28 bg-[#f5f5f7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-14">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold text-[#e11d35] tracking-wider mb-3">
              <span className="w-6 h-[2px] bg-[#e11d35]" />
              منهجية التنفيذ الاحترافية
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0a0a0b] leading-tight">
              5 مراحل منظمة من الفكرة حتى تصدر النتائج
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {METHODOLOGY_STEPS.map((m) => (
              <div
                key={m.step}
                className="bg-white border border-zinc-200 rounded-3xl p-6 relative overflow-hidden group hover:border-[#e11d35] transition-all"
              >
                <span className="text-4xl font-black text-zinc-100 group-hover:text-[#e11d35]/20 transition-colors absolute top-4 left-4 font-mono">
                  {m.step}
                </span>
                <div className="w-9 h-1 bg-[#e11d35] rounded-full mb-5" />
                <h3 className="text-lg font-extrabold text-[#0a0a0b] mb-2.5 leading-snug">
                  {m.title}
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. WHY KAYAN MEDIA & CORE VALUES */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold text-[#e11d35] tracking-wider">
                <span className="w-6 h-[2px] bg-[#e11d35]" />
                لماذا تختار كيان ميديا؟
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0a0a0b] leading-tight">
                شريك تقني يفهم السوق العربي منذ عام 2008
              </h2>
              <p className="text-zinc-600 leading-relaxed text-base">
                لا نكتفي بتسليم واجهة جميلة، بل نصنع منظومة رقمية متكاملة تجمع بين السرعة
                والأمان وتجربة المستخدم والقدرة الحقيقية على جذب العملاء عبر محركات البحث.
              </p>
              <div className="space-y-3 pt-2 text-sm font-semibold text-[#0a0a0b]">
                {[
                  "تصميم متجاوب ومخصص يعكس هيبة شركتك",
                  "حفاظ تام على روابط وأرشفة موقعك القديم",
                  "لوحة تحكم مرنة وأمان وحماية شاملة",
                  "دعم فني متواصل وفرعان قائمان بالقاهرة",
                ].map((point) => (
                  <div key={point} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-[#e11d35] shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
              <div className="pt-4">
                <Link
                  href="/تصميم-مواقع-انترنت/"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0a0a0b] hover:bg-[#e11d35] text-white text-sm font-bold transition-colors"
                >
                  تعرّف على قصة كيان ميديا
                  <ArrowLeft className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-4">
              {CORE_VALUES.map((val, i) => (
                <div
                  key={val.title}
                  className={`rounded-3xl p-7 border transition-all ${
                    i === 0
                      ? "bg-[#0a0a0b] text-white border-[#0a0a0b]"
                      : "bg-[#f5f5f7] text-[#0a0a0b] border-zinc-200 hover:border-[#e11d35]/50"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-[#e11d35] text-white">
                      0{i + 1}
                    </span>
                    <h3 className="text-2xl font-extrabold">{val.title}</h3>
                  </div>
                  <p className={`text-sm sm:text-base leading-relaxed ${i === 0 ? "text-zinc-300" : "text-zinc-600"}`}>
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. PAYMENT GATEWAYS & INFRASTRUCTURE TRUST BAR */}
      <section className="py-16 bg-[#f5f5f7] border-y border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#e11d35] text-white flex items-center justify-center shrink-0">
                <CreditCard className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-[#0a0a0b]">
                  بوابات الدفع والاستضافة والتقنيات المعتمدة
                </h3>
                <p className="text-xs text-zinc-500">
                  تكامل رسمي وآمن مع أبرز مزودي الدفع الإلكتروني والسيرفرات العالمية
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {PAYMENT_INTEGRATIONS.map((pg) => (
                <span
                  key={pg}
                  className="px-3.5 py-1.5 rounded-lg bg-white border border-zinc-200 text-xs font-bold text-[#0a0a0b]"
                >
                  {pg}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-between gap-8 pt-6 border-t border-zinc-200">
            {TECH_PARTNERS.map((tp) => (
              <div
                key={tp.name}
                className="h-10 flex items-center opacity-70 hover:opacity-100 transition-opacity grayscale hover:grayscale-0"
              >
                <img
                  src={tp.img}
                  alt={tp.name}
                  className="max-h-9 w-auto object-contain"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. TESTIMONIALS */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-14">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold text-[#e11d35] tracking-wider mb-3">
              <span className="w-6 h-[2px] bg-[#e11d35]" />
              آراء وتجارب عملائنا
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0a0a0b] leading-tight">
              ثقة عملائنا في مصر والسعودية هي أكبر دليل
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="bg-[#f5f5f7] border border-zinc-200 rounded-3xl p-7 flex flex-col justify-between hover:border-[#e11d35]/50 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-0.5 text-[#e11d35]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#e11d35]" />
                      ))}
                    </div>
                    <Quote className="w-7 h-7 text-zinc-300" />
                  </div>
                  <p className="text-[#0a0a0b] text-sm sm:text-base leading-relaxed font-medium">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-zinc-200 flex items-center gap-3.5">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm bg-zinc-200"
                    loading="lazy"
                  />
                  <div>
                    <p className="font-extrabold text-[#0a0a0b] text-sm">{t.name}</p>
                    <p className="text-xs text-zinc-500">{t.role}</p>
                    <p className="text-[11px] font-semibold text-[#e11d35] mt-0.5">{t.project}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FEATURED SEO ARTICLES */}
      <section className="py-20 sm:py-24 bg-[#f5f5f7] border-t border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-extrabold text-[#e11d35] tracking-wider mb-3">
                <span className="w-6 h-[2px] bg-[#e11d35]" />
                المكتبة المعرفية والمقالات
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0a0a0b]">
                مقالات متخصصة تساعدك في تنمية أعمالك
              </h2>
            </div>
            <Link
              href="/أفضل-شركات-تصميم-مواقع-انترنت/"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0a0a0b] hover:text-[#e11d35] transition-colors"
            >
              تصفح كل المقالات ({seoRoutes.posts.length})
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredPosts.map((post) => (
              <Link
                key={post.path}
                href={`/${post.path}/`}
                className="group bg-white border border-zinc-200 hover:border-[#e11d35] rounded-2xl p-6 transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#e11d35] mb-3">
                    <BookOpen className="w-3.5 h-3.5" />
                    مقال إرشادي
                  </span>
                  <h3 className="font-bold text-[#0a0a0b] group-hover:text-[#e11d35] text-base leading-relaxed line-clamp-2 transition-colors">
                    {post.title}
                  </h3>
                </div>
                <span className="mt-5 pt-4 border-t border-zinc-100 inline-flex items-center gap-1.5 text-xs font-bold text-zinc-600 group-hover:text-[#0a0a0b]">
                  اقرأ المقال
                  <ArrowLeft className="w-3.5 h-3.5 text-[#e11d35]" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FAQ ACCORDION */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold text-[#e11d35] tracking-wider mb-3">
              الأسئلة الشائعة
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0a0a0b]">
              إجابات واضحة لأهم استفساراتك قبل البدء
            </h2>
          </div>
          <FaqAccordion />
          <div className="text-center mt-8">
            <Link
              href="/الأسئلة-الشائعة/"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#e11d35] hover:underline"
            >
              عرض صفحة الأسئلة الشائعة الكاملة
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 12. CONTACT & WORKING MESSAGE FORM */}
      <ContactSection />
    </>
  );
}
