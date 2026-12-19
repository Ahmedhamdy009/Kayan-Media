"use client";

import { motion } from "framer-motion";
import { Check, X, Zap, ArrowLeft } from "lucide-react";

const METRICS = [
  { label: "سرعة التحميل والأداء", kayan: 98, template: 54 },
  { label: "جاهزية تصدر محركات البحث", kayan: 100, template: 62 },
  { label: "تجربة الهاتف ومعدل التحويل", kayan: 99, template: 65 },
  { label: "الأمان وسهولة التوسع المستقبلي", kayan: 97, template: 58 },
];

const ROWS = [
  { title: "تصميم مخصص لهوية الشركة وليس قالباً مكرراً", kayan: true, template: false },
  { title: "الحفاظ الكامل على روابط وأرشفة الموقع القديم", kayan: true, template: false },
  { title: "أزرار اتصال وواتساب وأداة عرض سعر تفاعلية", kayan: true, template: false },
  { title: "كود نظيف قابل للنقل السلس لووردبريس مستقبلاً", kayan: true, template: false },
  { title: "دعم فني مستمر وخبرة فعلية منذ عام 2008", kayan: true, template: false },
];

function ScoreRing({ score, accent }: { score: number; accent: boolean }) {
  const r = 34;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  return (
    <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
      <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
        <circle
          cx="40"
          cy="40"
          r={r}
          fill="none"
          stroke={accent ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.07)"}
          strokeWidth="6"
        />
        <motion.circle
          cx="40"
          cy="40"
          r={r}
          fill="none"
          stroke={accent ? "#e11d35" : "#52525b"}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          whileInView={{ strokeDashoffset: offset }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <span
        dir="ltr"
        className={`absolute text-lg font-black font-mono ${
          accent ? "text-white" : "text-zinc-500"
        }`}
      >
        {score}
      </span>
    </div>
  );
}

export default function PerformanceCompareV2() {
  return (
    <section className="py-20 sm:py-28 bg-[#070708] bg-fine-noise text-white border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold text-[#e11d35] tracking-wider flex items-center gap-2 mb-3">
              <Zap className="w-4 h-4" />
              الفرق الهندسي الحقيقي
            </p>
            <h2 className="text-3xl sm:text-5xl font-black leading-[1.15]">
              لماذا تتفوق منصة كيان ميديا على القوالب التقليدية؟
            </h2>
          </div>
          <a
            href="#quote-builder"
            className="inline-flex items-center gap-2 self-start lg:self-auto px-6 py-3.5 rounded-xl bg-[#e11d35] hover:bg-[#be1227] text-white font-bold text-sm transition-colors"
          >
            اطلب تطويراً بهذا المستوى
            <ArrowLeft className="w-4 h-4" />
          </a>
        </div>

        {/* Score Rings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {METRICS.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl bg-[#111115] border border-white/10 p-5 flex flex-col justify-between gap-5"
            >
              <p className="text-sm font-bold text-white leading-snug">{m.label}</p>
              <div className="flex items-center justify-between gap-3">
                <div className="flex flex-col items-center gap-1">
                  <ScoreRing score={m.kayan} accent />
                  <span className="text-[11px] font-bold text-[#ff6b7d]">كيان ميديا</span>
                </div>
                <span className="text-xs font-mono text-zinc-600">VS</span>
                <div className="flex flex-col items-center gap-1">
                  <ScoreRing score={m.template} accent={false} />
                  <span className="text-[11px] text-zinc-500">قالب تقليدي</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Hairline Feature Matrix */}
        <div className="rounded-2xl border border-white/10 bg-[#0d0d10] overflow-hidden">
          <div className="grid grid-cols-12 px-5 py-3.5 bg-white/[0.04] border-b border-white/10 text-xs font-bold text-zinc-400">
            <div className="col-span-8 sm:col-span-8">المعيار التنفيذي</div>
            <div className="col-span-2 text-center text-[#ff6b7d]">كيان ميديا</div>
            <div className="col-span-2 text-center">التقليدي</div>
          </div>
          {ROWS.map((row) => (
            <div
              key={row.title}
              className="grid grid-cols-12 px-5 py-4 border-b border-white/5 last:border-b-0 items-center text-sm"
            >
              <div className="col-span-8 font-semibold text-zinc-200">{row.title}</div>
              <div className="col-span-2 flex justify-center">
                <span className="w-7 h-7 rounded-full bg-[#e11d35]/20 text-[#ff4d63] flex items-center justify-center">
                  <Check className="w-4 h-4" />
                </span>
              </div>
              <div className="col-span-2 flex justify-center">
                <span className="w-7 h-7 rounded-full bg-white/5 text-zinc-600 flex items-center justify-center">
                  <X className="w-4 h-4" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
