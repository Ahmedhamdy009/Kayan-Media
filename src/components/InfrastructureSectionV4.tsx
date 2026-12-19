"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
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
  Lock,
  Activity,
  Gauge,
  Smartphone,
  Wallet,
  BadgePercent,
  Sparkles,
} from "lucide-react";
import { KAYAN_BRAND, TECH_PARTNERS } from "@/data/kayan-data";

const INFRA_PILLARS = [
  {
    icon: Server,
    title: "سيرفرات سريعة ومستقرة",
    metric: "99.9%",
    metricLabel: "Uptime SLA",
    pct: 99,
    desc: "استضافة سحابية بموارد NVMe مهيأة للزيارات العالية تضمن سرعة استجابة استثنائية.",
  },
  {
    icon: DatabaseBackup,
    title: "نسخ احتياطي يومي آلي",
    metric: "24H",
    metricLabel: "Auto Backup",
    pct: 100,
    desc: "حفظ تلقائي يومي لقاعدة البيانات والملفات مع استعادة فورية عند أي طارئ.",
  },
  {
    icon: ShieldCheck,
    title: "حماية متقدمة وتشفير SSL",
    metric: "WAF",
    metricLabel: "Full Shield",
    pct: 98,
    desc: "جدار حماية نشط ضد الهجمات وتشفير كامل لبيانات عملائك ومعاملاتهم.",
  },
  {
    icon: Globe,
    title: "نطاق رسمي وبريد احترافي",
    metric: "DNS",
    metricLabel: "Free Setup",
    pct: 100,
    desc: "حجز وإدارة النطاق وربطه ببريد مؤسسي باسم شركتك وضبط كافة السجلات.",
  },
];

const TECH_ROLES: Record<string, string> = {
  WordPress: "أنظمة إدارة المحتوى",
  cPanel: "لوحة التحكم بالسيرفر",
  Hostinger: "استضافة سحابية سريعة",
  Bluehost: "بنية استضافة موثوقة",
  GoDaddy: "إدارة النطاقات العالمية",
};

interface GatewayItem {
  id: string;
  name: string;
  monogram: string;
  accent: string;
  accentBg: string;
  market: string;
  group: "مصر" | "السعودية والخليج" | "تقسيط" | "دولي";
  type: string;
  methods: string[];
}

const GATEWAYS: GatewayItem[] = [
  {
    id: "paymob",
    name: "Paymob",
    monogram: "PM",
    accent: "#0080ff",
    accentBg: "from-[#0080ff]/25 to-[#0080ff]/5",
    market: "مصر",
    group: "مصر",
    type: "بطاقات • محافظ • تقسيط",
    methods: ["Visa", "Mastercard", "ميزة", "فودافون كاش"],
  },
  {
    id: "myfatoorah",
    name: "MyFatoorah",
    monogram: "MF",
    accent: "#0ea5e9",
    accentBg: "from-[#0ea5e9]/25 to-[#0ea5e9]/5",
    market: "السعودية والخليج",
    group: "السعودية والخليج",
    type: "مدى • Apple Pay • بطاقات",
    methods: ["مدى", "Apple Pay", "Visa", "KNET"],
  },
  {
    id: "stripe",
    name: "Stripe",
    monogram: "S",
    accent: "#635bff",
    accentBg: "from-[#635bff]/25 to-[#635bff]/5",
    market: "دولي",
    group: "دولي",
    type: "دفع عالمي واشتراكات",
    methods: ["Visa", "Mastercard", "Apple Pay", "Google Pay"],
  },
  {
    id: "fawry",
    name: "Fawry",
    monogram: "FW",
    accent: "#facc15",
    accentBg: "from-[#facc15]/20 to-[#facc15]/5",
    market: "مصر",
    group: "مصر",
    type: "كاش • فوري باي • بطاقات",
    methods: ["كود فوري", "فوري باي", "Visa", "ميزة"],
  },
  {
    id: "tap",
    name: "Tap Payments",
    monogram: "TP",
    accent: "#2dd4bf",
    accentBg: "from-[#2dd4bf]/22 to-[#2dd4bf]/5",
    market: "الخليج",
    group: "السعودية والخليج",
    type: "بوابة موحدة للخليج",
    methods: ["مدى", "KNET", "Apple Pay", "Benefit"],
  },
  {
    id: "tabby",
    name: "Tabby",
    monogram: "tb",
    accent: "#3effc5",
    accentBg: "from-[#3effc5]/20 to-[#3effc5]/5",
    market: "تقسيط • الخليج",
    group: "تقسيط",
    type: "اشترِ الآن وادفع لاحقاً",
    methods: ["4 دفعات", "بدون فوائد", "زيادة المبيعات"],
  },
  {
    id: "tamara",
    name: "Tamara",
    monogram: "tm",
    accent: "#fb923c",
    accentBg: "from-[#fb923c]/22 to-[#fb923c]/5",
    market: "تقسيط • السعودية",
    group: "تقسيط",
    type: "تقسيط مرن بدون فوائد",
    methods: ["3–4 دفعات", "معتمد شرعياً", "Apple Pay"],
  },
  {
    id: "hyperpay",
    name: "HyperPay",
    monogram: "HP",
    accent: "#f43f5e",
    accentBg: "from-[#f43f5e]/22 to-[#f43f5e]/5",
    market: "الشرق الأوسط",
    group: "دولي",
    type: "حلول دفع مؤسسية كبرى",
    methods: ["مدى", "STC Pay", "Visa", "Amex"],
  },
];

const GW_TABS = ["الكل", "مصر", "السعودية والخليج", "تقسيط", "دولي"] as const;

export default function InfrastructureSectionV4() {
  const [gwTab, setGwTab] = useState<(typeof GW_TABS)[number]>("الكل");
  const visibleGateways =
    gwTab === "الكل" ? GATEWAYS : GATEWAYS.filter((g) => g.group === gwTab);

  return (
    <section
      id="infrastructure"
      className="py-20 sm:py-28 bg-[#070708] bg-fine-noise text-white border-y border-white/10 relative overflow-hidden"
    >
      <div className="absolute -top-32 right-1/4 w-[520px] h-[520px] rounded-full bg-[#e11d35]/12 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[420px] h-[420px] rounded-full bg-[#e11d35]/8 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 space-y-16">
        {/* Header + Live Telemetry Status Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <p className="text-xs font-extrabold text-[#e11d35] tracking-wider flex items-center gap-2 mb-3">
              <Cpu className="w-4 h-4" />
              البنية التحتية والاستضافة وبوابات الدفع
            </p>
            <h2 className="text-3xl sm:text-5xl font-black leading-[1.15] tracking-tight">
              تقنيات وشراكات عالمية تحمي <span className="text-[#e11d35]">استقرار وأرباح</span>{" "}
              موقعك
            </h2>
            <p className="text-zinc-400 mt-4 text-base sm:text-lg leading-relaxed max-w-2xl">
              استضافة سريعة ومراقبة مستمرة على مدار الساعة، مع تكامل مباشر وموثق لأبرز بوابات
              الدفع والتقسيط في مصر والسعودية والأسواق العالمية.
            </p>
          </div>

          {/* Sleek Live Server Status Visual Widget */}
          <div className="lg:col-span-4 rounded-2xl bg-[#111116] border border-white/12 p-5 space-y-3 shadow-2xl">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-2 font-bold text-white">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
                </span>
                جميع الأنظمة تعمل بكفاءة
              </span>
              <Activity className="w-4 h-4 text-[#e11d35]" />
            </div>
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 text-center">
              <div>
                <p className="text-base font-black text-white font-mono" dir="ltr">99.9%</p>
                <p className="text-[10px] text-zinc-400">الاستقرار</p>
              </div>
              <div className="border-x border-white/10">
                <p className="text-base font-black text-[#e11d35] font-mono" dir="ltr">&lt;0.8s</p>
                <p className="text-[10px] text-zinc-400">الاستجابة</p>
              </div>
              <div>
                <p className="text-base font-black text-white font-mono" dir="ltr">24/7</p>
                <p className="text-[10px] text-zinc-400">مراقبة</p>
              </div>
            </div>
          </div>
        </div>

        {/* 1. Cloud & Hosting Pillars with Animated Visual Bars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {INFRA_PILLARS.map((p, idx) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group rounded-2xl bg-[#111116] border border-white/10 hover:border-[#e11d35]/70 p-6 transition-all flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="w-12 h-12 rounded-xl bg-[#e11d35]/15 group-hover:bg-[#e11d35] text-[#ff6b7d] group-hover:text-white flex items-center justify-center transition-colors">
                      <Icon className="w-5 h-5" />
                    </span>
                    <div className="text-left" dir="ltr">
                      <p className="text-lg font-black text-white font-mono leading-none">
                        {p.metric}
                      </p>
                      <p className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider mt-0.5">
                        {p.metricLabel}
                      </p>
                    </div>
                  </div>
                  <h3 className="text-lg font-extrabold text-white mb-2">{p.title}</h3>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{p.desc}</p>
                </div>

                {/* Progress Indicator */}
                <div className="space-y-1.5">
                  <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${p.pct}%` }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 0.9, delay: 0.1 + idx * 0.08 }}
                      className="h-full rounded-full bg-gradient-to-l from-[#e11d35] to-[#ff4d63]"
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* 2. Official Hosting & CMS Partners (FIXED: Pure White Logos on Dark Glass Tiles!) */}
        <div className="space-y-6 marquee-pause">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3.5">
            <div className="flex items-center gap-2.5">
              <Gauge className="w-5 h-5 text-[#e11d35]" />
              <h3 className="text-lg sm:text-xl font-extrabold text-white">
                منصات الاستضافة وإدارة المواقع المعتمدة
              </h3>
            </div>
            <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-widest">
              Official Platforms
            </span>
          </div>

          <div className="overflow-hidden py-2">
            <div className="animate-marquee-slow items-center gap-5 px-2">
              {[...TECH_PARTNERS, ...TECH_PARTNERS, ...TECH_PARTNERS].map((tp, i) => (
                <div
                  key={`${tp.name}-${i}`}
                  className="shrink-0 w-72 rounded-2xl bg-gradient-to-br from-[#191922] to-[#111116] border border-white/12 hover:border-[#e11d35]/70 px-6 py-5 flex flex-col items-center justify-center gap-3.5 text-center transition-all duration-300 shadow-lg group"
                >
                  {/* Dark surface makes pure-white transparent PNGs razor sharp! */}
                  <div className="h-10 w-full flex items-center justify-center">
                    <img
                      src={tp.img}
                      alt={tp.name}
                      loading="lazy"
                      className="max-h-9 max-w-[180px] object-contain opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300 drop-shadow-[0_2px_10px_rgba(255,255,255,0.12)]"
                    />
                  </div>
                  <div className="pt-2.5 border-t border-white/10 w-full flex items-center justify-between text-[11px]">
                    <span className="font-bold text-zinc-300">
                      {TECH_ROLES[tp.name] || "شريك تقني"}
                    </span>
                    <span className="text-[#ff8a98] font-mono text-[10px]">VERIFIED</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3. Visual Brand-Styled Payment Gateways Showcase with Filter Tabs */}
        <div className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-[#e11d35]/15 border border-[#e11d35]/30 flex items-center justify-center shrink-0">
                <CreditCard className="w-5 h-5 text-[#e11d35]" />
              </span>
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-white">
                  بوابات الدفع الإلكتروني والتقسيط الجاهزة للربط
                </h3>
                <p className="text-xs text-zinc-400 mt-0.5">
                  نربط متجرك بأمان كامل مع أشهر وسائل التحصيل والتقسيط لرفع معدل إتمام الطلبات
                </p>
              </div>
            </div>

            {/* Filter tabs */}
            <div className="flex flex-wrap gap-1.5 bg-white/[0.03] p-1 rounded-xl border border-white/10">
              {GW_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setGwTab(tab)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    gwTab === tab
                      ? "bg-[#e11d35] text-white shadow"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {visibleGateways.map((gw) => (
              <div
                key={gw.id}
                className="group relative rounded-2xl bg-[#111116] border border-white/10 hover:border-white/25 overflow-hidden p-5 flex flex-col justify-between gap-4 transition-all duration-300 hover:-translate-y-1"
              >
                {/* Brand-colored subtle glow accent */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${gw.accentBg} opacity-40 group-hover:opacity-90 transition-opacity pointer-events-none`}
                />
                <div
                  className="absolute top-0 inset-x-0 h-[3px]"
                  style={{ backgroundColor: gw.accent }}
                />

                <div className="relative z-10 space-y-4">
                  {/* Visual Brand Monogram Badge + Market */}
                  <div className="flex items-center justify-between gap-3">
                    <div
                      dir="ltr"
                      className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-base tracking-tight text-white shadow-lg border border-white/20 shrink-0"
                      style={{
                        background: `linear-gradient(135deg, ${gw.accent}dd, ${gw.accent}55)`,
                      }}
                    >
                      {gw.monogram}
                    </div>
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-black/55 border border-white/15 text-zinc-200">
                      {gw.market}
                    </span>
                  </div>

                  <div>
                    <p
                      className="text-xl font-black text-white tracking-tight leading-none"
                      dir="ltr"
                    >
                      {gw.name}
                    </p>
                    <p className="text-xs text-zinc-300 mt-1.5 flex items-center gap-1.5">
                      {gw.group === "تقسيط" ? (
                        <BadgePercent className="w-3.5 h-3.5 text-[#ff8a98] shrink-0" />
                      ) : gw.group === "مصر" ? (
                        <Wallet className="w-3.5 h-3.5 text-[#ff8a98] shrink-0" />
                      ) : (
                        <Smartphone className="w-3.5 h-3.5 text-[#ff8a98] shrink-0" />
                      )}
                      {gw.type}
                    </p>
                  </div>
                </div>

                {/* Supported checkout methods pills */}
                <div className="relative z-10 pt-3 border-t border-white/10 flex flex-wrap gap-1.5">
                  {gw.methods.map((m) => (
                    <span
                      key={m}
                      className="px-2 py-0.5 rounded-md bg-black/50 border border-white/10 text-[10px] font-semibold text-zinc-200"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Security reassurance mini-bar */}
          <div className="flex flex-wrap items-center justify-center sm:justify-between gap-4 px-5 py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-zinc-300">
            <span className="inline-flex items-center gap-2 font-semibold">
              <Lock className="w-4 h-4 text-emerald-400" />
              تشفير كامل للمعاملات وحماية SSL متوافقة مع معايير البنوك
            </span>
            <span className="inline-flex items-center gap-2 font-semibold">
              <Sparkles className="w-4 h-4 text-[#e11d35]" />
              ربط رسمي مباشر عبر API بدون أي عمولات خفية من كيان ميديا
            </span>
            <span className="inline-flex items-center gap-2 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-[#e11d35]" />
              اختبار عملي قبل الإطلاق لضمان نجاح كل عملية دفع
            </span>
          </div>
        </div>

        {/* Bottom CTA Row */}
        <div className="rounded-2xl bg-gradient-to-l from-[#17171f] to-[#111116] border border-white/12 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-5">
          <div>
            <h3 className="text-lg sm:text-2xl font-black text-white">
              تحتاج استضافة سريعة أو نقل موقعك أو ربط بوابات الدفع دون توقف؟
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
              ننفذ الإعداد والنقل والربط الكامل مع فحص أمني شامل ودعم فني مستمر.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/استضافة-مواقع-ودعم-فني/"
              className="px-5 py-3.5 rounded-xl bg-white hover:bg-zinc-200 text-[#070708] font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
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
              className="px-5 py-3.5 rounded-xl bg-[#e11d35] hover:bg-[#be1227] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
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
