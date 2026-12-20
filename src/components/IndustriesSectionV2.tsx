"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2,
  ShoppingCart,
  Hotel,
  Stethoscope,
  GraduationCap,
  Truck,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import { KAYAN_BRAND } from "@/data/kayan-data";
import { getImgDims, getSrcSet } from "@/data/image-dims";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const INDUSTRIES = [
  {
    id: "real-estate",
    label: "المقاولات والعقارات",
    icon: Building2,
    headline: "منصات عرض مشاريع هندسية وعقارية تقنع المستثمرين وتجلب طلبات التعاقد",
    desc: "هيكلة احترافية للمشاريع السابقة، خرائط ومواصفات فنية، ملفات تحميل PDF، وتصدر كلمات البحث المحلية في مصر والسعودية.",
    features: ["معارض مشاريع بالصور والمواصفات", "حجز معاينة وطلب عرض سعر فوري", "تهيئة سيو لمدن ومناطق محددة", "ملف شركة رقمي متوافق مع الجوال"],
    timeline: "10 – 15 يوم عمل",
    client: "مؤسسة تفاصيل المعمار الحديث",
    clientUrl: "http://tfasilalmeamar.com/",
    clientImage: "/images/projects/tfasil.webp",
  },
  {
    id: "retail",
    label: "المتاجر والتجزئة",
    icon: ShoppingCart,
    headline: "متاجر إلكترونية مصممة لزيادة معدل التحويل وإتمام الشراء بأقل خطوات",
    desc: "واجهة شراء سريعة، ربط كامل مع بوابات الدفع وشركات الشحن وإدارة المخزون والفواتير والكوبونات.",
    features: ["ربط Paymob وMyFatoorah وTamara وTabby", "سلة شراء سريعة وخصومات وعروض", "إشعارات واتساب لحالة الطلب", "تقارير مبيعات وتحليل سلوك الزوار"],
    timeline: "3 – 6 أسابيع",
    client: "مؤسسة المشكاة للنجف والفيرفورجيه",
    clientUrl: "https://elmishkah.com/",
    clientImage: "/images/projects/elmishkah.webp",
  },
  {
    id: "hospitality",
    label: "السياحة والفنادق",
    icon: Hotel,
    headline: "مواقع ضيافة وفنادق تبرز الفخامة وتحوّل الزائر إلى حجز مباشر",
    desc: "عرض غرف وباقات بجودة سينمائية، دعم تعدد اللغات والعملات، وتكامل مباشر مع واتساب وأنظمة الحجز.",
    features: ["عرض غرف وفروع وأجنحة بتفاصيل كاملة", "استفسار وحجز سريع عبر واتساب والنموذج", "جاهزية لغات متعددة للزوار الأجانب", "سرعة تصفح ممتازة عبر الهواتف"],
    timeline: "3 – 5 أسابيع",
    client: "شركة سنود الفندقية",
    clientUrl: "https://www.snoodhotels.sa/",
    clientImage: "/images/projects/snoodhotels.webp",
  },
  {
    id: "medical",
    label: "العيادات والعناية",
    icon: Stethoscope,
    headline: "مواقع طبية موثوقة تزيد حجوزات المرضى وتبرز خبرة الأطباء والتخصصات",
    desc: "تصميم مريح يرفع الثقة الطبية مع صفحات مستقلة لكل تخصص وطبيب وحجز مواعيد سريع وتكامل مع خرائط جوجل.",
    features: ["صفحات تخصصات وأطباء ومقالات طبية", "نظام حجز مواعيد سريع وتأكيد واتساب", "تهيئة سيو محلي لخرائط جوجل", "التزام بمعايير الخصوصية وسرعة الفتح"],
    timeline: "2 – 4 أسابيع",
    client: "متجر دكتور فاي — Dr. Phi",
    clientUrl: "https://dr-phi.com/",
    clientImage: "/images/wp/capture-5-e8343145.webp",
  },
  {
    id: "education",
    label: "التعليم والأكاديميات",
    icon: GraduationCap,
    headline: "منصات تعليمية وتدريبية متكاملة لإدارة الدورات والطلاب والمدفوعات",
    desc: "بناء أكاديميات رقمية منظمة تشمل تسجيل الطلاب، باقات الكورسات، الاختبارات، والشهادات الإلكترونية.",
    features: ["عرض المسارات والدورات والتسجيل الفوري", "دفع إلكتروني وتقسيط عبر بوابات معتمدة", "لوحة تحكم للطلاب والمدربين والمحتوى", "صفحات هبوط عالية التحويل للحملات"],
    timeline: "4 – 7 أسابيع",
    client: "جامعة الفنار بالإسكندرية",
    clientUrl: "https://alfanaruniversity.com/",
    clientImage: "/images/wp/kayan-fanar-642fe97a.webp",
  },
  {
    id: "logistics",
    label: "الشحن والخدمات المحلية",
    icon: Truck,
    headline: "مواقع خدمات سريعة التحويل تتصدر البحث المحلي وتضاعف المكالمات اليومية",
    desc: "مخصصة لشركات النقل والتنظيف والصيانة والمقاولات الخفيفة مع أزرار اتصال وواتساب بارزة وصفحات لكل مدينة وحي.",
    features: ["تصدر كلمات البحث المحلية ذات النية العاجلة", "أزرار مكالمة فورية وواتساب في كل قسم", "توزيع صفحات مخصصة لكل منطقة خدمة", "تتبع التحويلات والمكالمات الواردة"],
    timeline: "10 – 20 يوماً",
    client: "شركة الشمري للنقليات",
    clientUrl: "https://alshammarinakl.com/",
    clientImage: "/images/wp/10-fca39ee7.webp",
  },
];

export default function IndustriesSectionV2() {
  const [activeId, setActiveId] = useState(INDUSTRIES[0].id);
  const current = INDUSTRIES.find((i) => i.id === activeId) || INDUSTRIES[0];

  return (
    <section className="py-14 sm:py-16 bg-[#f6f6f8] border-y border-black/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-7">
          <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2 mb-2.5">
            <span className="w-8 h-[2px] bg-[#b51226]" />
            حلول مفصّلة حسب قطاع عملك
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-[#070708] leading-[1.2] tracking-tight">
            كل نشاط له معادلة نجاح مختلفة — ونحن نتقنها
          </h2>
        </div>

        {/* Minimalist underline tab bar */}
        <div className="flex overflow-x-auto gap-2 pb-3 mb-7 border-b border-black/10 no-scrollbar">
          {INDUSTRIES.map((ind) => {
            const Icon = ind.icon;
            const isActive = ind.id === activeId;
            return (
              <button
                key={ind.id}
                type="button"
                onClick={() => setActiveId(ind.id)}
                className={`relative shrink-0 px-4 py-3 rounded-xl text-sm font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#070708] text-white shadow-lg"
                    : "bg-white text-zinc-600 border border-black/10 hover:text-[#070708] hover:border-black/25"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-[#e11d35]" : "text-zinc-500"}`} />
                <span>{ind.label}</span>
              </button>
            );
          })}
        </div>

        {/* Split Blueprint Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/10 text-xs font-bold text-[#070708]">
                <span className="w-2 h-2 rounded-full bg-[#e11d35]" />
                المدة التقديرية للتنفيذ: {current.timeline}
              </div>
              <h3 className="text-2xl sm:text-4xl font-black text-[#070708] leading-snug">
                {current.headline}
              </h3>
              <p className="text-zinc-600 text-base leading-relaxed">{current.desc}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {current.features.map((f) => (
                  <div key={f} className="flex items-start gap-2.5 text-sm font-semibold text-[#070708]">
                    <CheckCircle2 className="w-4 h-4 text-[#e11d35] shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
                    `مرحباً كيان ميديا، أعمل في مجال "${current.label}" وأرغب في استشارة وعرض سعر.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#e11d35] hover:bg-[#be1227] text-white font-bold text-sm shadow-lg shadow-[#e11d35]/20 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  اطلب خطة مخصصة لمجال {current.label}
                </a>
                {current.clientUrl !== "https://kayanmedia.com/" && (
                  <a
                    href={current.clientUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white border border-black/15 hover:border-[#070708] text-[#070708] font-bold text-sm transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    مثال حي
                  </a>
                )}
              </div>
            </div>

            {/* Real Sector Project Visual */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden bg-[#070708] p-3 border border-black/15 shadow-2xl">
                <div className="rounded-xl overflow-hidden border border-white/10">
                  <div className="h-8 px-3 bg-[#15151a] flex items-center justify-between text-[11px] text-zinc-400">
                    <div className="flex gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#e11d35]" />
                      <span className="w-2 h-2 rounded-full bg-zinc-600" />
                      <span className="w-2 h-2 rounded-full bg-zinc-700" />
                    </div>
                    <span className="font-semibold text-white">{current.client}</span>
                    <span className="text-[10px] font-bold text-[#ff6b7d]">نموذج حي</span>
                  </div>
                  <div className="aspect-[16/9] bg-[#0b0b0f] overflow-hidden flex items-center justify-center">
                    <img
                      src={current.clientImage}
                      srcSet={getSrcSet(current.clientImage)}
                      sizes="(max-width: 1024px) 100vw, 560px"
                      width={getImgDims(current.clientImage).width}
                      height={getImgDims(current.clientImage).height}
                      loading="lazy"
                      alt={current.client}
                      className="w-full h-full object-contain bg-[#0b0b0f]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
