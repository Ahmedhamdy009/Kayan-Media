"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Search,
  LayoutTemplate,
  Code2,
  ShieldCheck,
  Rocket,
  Clock,
  CheckCircle2,
  FileCheck2,
} from "lucide-react";
import { METHODOLOGY_STEPS } from "@/data/kayan-data";

const STEP_META = [
  { icon: Search, timing: "المرحلة الأولى • 1 – 3 أيام", output: "وثيقة تحليل المنافسين وخطة المشروع" },
  { icon: LayoutTemplate, timing: "المرحلة الثانية • 3 – 5 أيام", output: "خريطة الصفحات ونموذج التجربة البصرية" },
  { icon: Code2, timing: "المرحلة الثالثة • 7 – 14 يوماً", output: "موقع مبرمج سريع متجاوب ومهيأ للسيو" },
  { icon: ShieldCheck, timing: "المرحلة الرابعة • 2 – 4 أيام", output: "تقرير فحص السرعة والأمان وحفظ الروابط" },
  { icon: Rocket, timing: "المرحلة الخامسة • دعم مستمر", output: "إطلاق رسمي وربط القياس والمتابعة الدورية" },
];

export default function ProcessTimelineV2() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 65%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Sticky Editorial Title + Project Assurance Card */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 space-y-6">
            <p className="text-xs font-extrabold text-[#e11d35] tracking-wider flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#e11d35]" />
              رحلة تنفيذ مشروعك
            </p>
            <h2 className="text-3xl sm:text-5xl font-black text-[#070708] leading-[1.15]">
              منهجية واضحة من أول مكالمة حتى تصدر النتائج
            </h2>
            <p className="text-zinc-600 text-base leading-relaxed">
              لا نبدأ بالبرمجة العشوائية؛ كل مشروع يمر بخمس محطات دقيقة وموقوتة تضمن خروج
              المنتج بأعلى جودة وحفاظ كامل على أرشفتك وهوية شركتك.
            </p>

            {/* Visual Milestone Assurance Card */}
            <div className="rounded-2xl bg-[#070708] text-white p-6 space-y-4 border border-black/10 shadow-xl">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono text-[#ff8a98] uppercase tracking-wider">
                  SLA GUARANTEE
                </span>
                <FileCheck2 className="w-5 h-5 text-[#e11d35]" />
              </div>
              <p className="font-extrabold text-base leading-snug">
                تقرير واضح في نهاية كل مرحلة قبل الانتقال للتي تليها
              </p>
              <div className="space-y-2 text-xs text-zinc-300 pt-1">
                <p className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#e11d35] shrink-0" />
                  معاينة حية على رابط خاص بكل مرحلة
                </p>
                <p className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#e11d35] shrink-0" />
                  حفظ كامل لروابط وأرشفة موقعك السابق
                </p>
              </div>
            </div>
          </div>

          {/* Scroll-linked Vertical Crimson Rail */}
          <div ref={containerRef} className="lg:col-span-8 relative pr-10 sm:pr-14">
            {/* Background track */}
            <div className="absolute right-[11px] sm:right-[15px] top-3 bottom-3 w-[2px] bg-zinc-200" />
            {/* Animated progress rail */}
            <motion.div
              style={{ scaleY: lineScaleY, transformOrigin: "50% 0%" }}
              className="absolute right-[11px] sm:right-[15px] top-3 bottom-3 w-[2px] bg-[#e11d35]"
            />

            <div className="space-y-6 sm:space-y-7">
              {METHODOLOGY_STEPS.map((st, idx) => {
                const meta = STEP_META[idx] || STEP_META[0];
                const Icon = meta.icon;
                return (
                  <motion.div
                    key={st.step}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.5, delay: idx * 0.04 }}
                    className="relative group"
                  >
                    {/* Rail node */}
                    <span className="absolute -right-[40px] sm:-right-[56px] top-6 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white border-2 border-[#e11d35] flex items-center justify-center shadow-sm">
                      <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#e11d35]" />
                    </span>

                    <div className="rounded-2xl bg-[#f6f6f8] group-hover:bg-white border border-black/8 group-hover:border-[#e11d35]/50 group-hover:shadow-xl p-6 transition-all">
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                        <div className="flex items-center gap-3">
                          <span className="w-10 h-10 rounded-xl bg-white group-hover:bg-[#e11d35] text-[#e11d35] group-hover:text-white border border-black/10 group-hover:border-[#e11d35] flex items-center justify-center transition-colors">
                            <Icon className="w-5 h-5" />
                          </span>
                          <span className="font-mono text-2xl font-black text-zinc-300 group-hover:text-[#e11d35] transition-colors">
                            {st.step}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-black/10 text-[11px] font-bold text-zinc-600">
                          <Clock className="w-3.5 h-3.5 text-[#e11d35]" />
                          {meta.timing}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-extrabold text-[#070708] mb-2">
                        {st.title}
                      </h3>
                      <p className="text-zinc-600 text-sm sm:text-base leading-relaxed max-w-2xl">
                        {st.desc}
                      </p>

                      <div className="mt-4 pt-3.5 border-t border-black/8 flex items-center gap-2 text-xs font-bold text-[#070708]">
                        <CheckCircle2 className="w-4 h-4 text-[#e11d35] shrink-0" />
                        <span>المخرج المسلَّم: {meta.output}</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
