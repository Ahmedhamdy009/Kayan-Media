"use client";

import Link from "next/link";
import {
  Server,
  ShieldCheck,
  DatabaseBackup,
  Globe,
  CreditCard,
  ArrowLeft,
  MessageCircle,
  CheckCircle2,
  Cpu,
} from "lucide-react";
import { KAYAN_BRAND, TECH_PARTNERS } from "@/data/kayan-data";

const INFRA_PILLARS = [
  {
    icon: Server,
    title: "سيرفرات سريعة ومستقرة",
    metric: "99.9% Uptime",
    desc: "استضافة سحابية مهيأة للزيارات العالية تضمن بقاء موقعك ومتجرك متاحاً بسرعة استجابة ممتازة.",
  },
  {
    icon: DatabaseBackup,
    title: "نسخ احتياطي يومي آلي",
    metric: "Daily Backup",
    desc: "حفظ آلي مستمر لقاعدة البيانات والملفات مع إمكانية الاستعادة الفورية عند أي طارئ.",
  },
  {
    icon: ShieldCheck,
    title: "حماية متقدمة وشهادات أمان",
    metric: "SSL + WAF",
    desc: "تشفير كامل لحركة البيانات وحماية فعّالة ضد الاختراقات ومحاولات الهجوم الإلكتروني.",
  },
  {
    icon: Globe,
    title: "نطاق مجاني وبريد رسمي",
    metric: "Free Domain",
    desc: "حجز وإدارة النطاق وربطه ببريد إلكتروني رسمي باسم شركتك مع إعداد السجلات بالكامل.",
  },
];

const TECH_ROLES: Record<string, string> = {
  WordPress: "أنظمة إدارة المحتوى",
  cPanel: "لوحة إدارة الاستضافة",
  Hostinger: "استضافة سحابية سريعة",
  Bluehost: "بنية سيرفرات موثوقة",
  GoDaddy: "إدارة النطاقات العالمية",
};

const GATEWAYS = [
  { name: "Paymob", market: "مصر", type: "بطاقات • محافظ • تقسيط" },
  { name: "MyFatoorah", market: "السعودية والخليج", type: "مدى • Apple Pay • فيزا" },
  { name: "Stripe", market: "دولي", type: "دفع عالمي واشتراكات" },
  { name: "Fawry", market: "مصر", type: "كاش • فوري باي • بطاقات" },
  { name: "Tap Payments", market: "الخليج", type: "مدى • كي نت • فيزا" },
  { name: "Tabby", market: "السعودية والخليج", type: "اشترِ الآن وادفع لاحقاً" },
  { name: "Tamara", market: "السعودية والخليج", type: "تقسيط بدون فوائد" },
  { name: "HyperPay", market: "الشرق الأوسط", type: "بوابة مؤسسية متكاملة" },
];

export default function InfrastructureSectionV4() {
  return (
    <section className="py-20 sm:py-28 bg-[#070708] bg-fine-noise text-white border-y border-white/10 relative overflow-hidden">
      <div className="absolute -top-32 right-1/4 w-[480px] h-[480px] rounded-full bg-[#e11d35]/10 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 space-y-16">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold text-[#e11d35] tracking-wider flex items-center gap-2 mb-3">
              <Cpu className="w-4 h-4" />
              البنية التحتية والاستضافة وبوابات الدفع
            </p>
            <h2 className="text-3xl sm:text-5xl font-black leading-[1.15] tracking-tight">
              تقنيات وشراكات عالمية تحمي <span className="text-[#e11d35]">استقرار وأرباح</span>{" "}
              موقعك
            </h2>
            <p className="text-zinc-400 mt-4 text-base sm:text-lg leading-relaxed">
              لا نعتمد على استضافات عشوائية؛ نوفّر لك بنية استضافة سريعة وآمنة مع تكامل رسمي
              لبوابات الدفع المعتمدة في مصر والسعودية والأسواق العالمية.
            </p>
          </div>
          <div className="inline-flex items-center gap-2.5 self-start lg:self-auto px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 text-xs font-bold text-zinc-200">
            <span className="w-2 h-2 rounded-full bg-[#e11d35] animate-pulse" />
            مراقبة ودعم فني على مدار الساعة
          </div>
        </div>

        {/* 1. Cloud & Hosting Pillars (Enterprise Grid) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {INFRA_PILLARS.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="group rounded-2xl bg-[#111116] border border-white/10 hover:border-[#e11d35]/70 p-6 transition-all flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="w-11 h-11 rounded-xl bg-[#e11d35]/15 group-hover:bg-[#e11d35] text-[#ff6b7d] group-hover:text-white flex items-center justify-center transition-colors">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span
                      dir="ltr"
                      className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-zinc-300"
                    >
                      {p.metric}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-white mb-2">{p.title}</h3>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{p.desc}</p>
                </div>
                <div className="h-[2px] w-12 bg-[#e11d35]/60 group-hover:w-full transition-all duration-500 rounded-full" />
              </div>
            );
          })}
        </div>

        {/* 2. Official Hosting & CMS Partners — Sleek Infinite Partner Marquee */}
        <div className="space-y-5 marquee-pause">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-base sm:text-lg font-extrabold text-white">
              منصات الاستضافة وإدارة المواقع المعتمدة
            </h3>
            <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-widest">
              Official Platforms
            </span>
          </div>
          <div className="overflow-hidden py-2">
            <div className="animate-marquee-slow items-center gap-5 px-2">
              {[...TECH_PARTNERS, ...TECH_PARTNERS, ...TECH_PARTNERS].map((tp, i) => (
                <div
                  key={`${tp.name}-${i}`}
                  className="shrink-0 w-56 rounded-2xl bg-[#111116] border border-white/10 hover:border-[#e11d35]/60 p-4 flex items-center gap-3.5 transition-all group"
                >
                  <div className="w-24 h-11 rounded-xl bg-white px-2.5 py-1.5 flex items-center justify-center shrink-0">
                    <img
                      src={tp.img}
                      alt={tp.name}
                      loading="lazy"
                      className="max-h-6 max-w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0 text-right">
                    <p className="text-xs font-extrabold text-white truncate">{tp.name}</p>
                    <p className="text-[10px] text-zinc-400 truncate mt-0.5">
                      {TECH_ROLES[tp.name] || "شريك تقني"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3. Payment Gateways Integration Matrix */}
        <div className="space-y-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2.5">
              <CreditCard className="w-5 h-5 text-[#e11d35]" />
              <h3 className="text-base sm:text-lg font-extrabold text-white">
                بوابات الدفع الإلكتروني والتقسيط الجاهزة للربط
              </h3>
            </div>
            <span className="hidden sm:inline-block text-[11px] font-mono text-zinc-500 uppercase tracking-widest">
              EG • KSA • GLOBAL
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {GATEWAYS.map((gw) => (
              <div
                key={gw.name}
                className="rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-[#e11d35]/50 p-4 flex flex-col justify-between gap-2.5 transition-all"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-base font-black text-white tracking-tight" dir="ltr">
                    {gw.name}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#e11d35]/15 text-[#ff8a98]">
                    {gw.market}
                  </span>
                </div>
                <p className="text-[11px] text-zinc-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#e11d35] shrink-0" />
                  {gw.type}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA Row */}
        <div className="rounded-2xl bg-[#111116] border border-white/12 p-6 sm:p-7 flex flex-col md:flex-row items-center justify-between gap-5">
          <div>
            <h3 className="text-lg sm:text-xl font-extrabold text-white">
              تحتاج استضافة سريعة أو نقل موقعك أو ربط بوابات الدفع دون توقف؟
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
              ننفذ الإعداد والنقل والربط الكامل مع فحص أمني شامل ودعم فني مستمر.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/استضافة-مواقع-ودعم-فني/"
              className="px-5 py-3 rounded-xl bg-white hover:bg-zinc-200 text-[#070708] font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
            >
              تفاصيل الاستضافة والدعم
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <a
              href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
                "مرحباً كيان ميديا، أرغب في الاستفسار عن الاستضافة أو ربط بوابات الدفع لموقعي."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-[#e11d35] hover:bg-[#be1227] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              اسأل مهندساً الآن
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
