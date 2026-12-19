"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { METHODOLOGY_STEPS } from "@/data/kayan-data";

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
          {/* Sticky Editorial Title */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 space-y-5">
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

            <div className="space-y-10 sm:space-y-12">
              {METHODOLOGY_STEPS.map((st, idx) => (
                <motion.div
                  key={st.step}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.55, delay: idx * 0.05 }}
                  className="relative pb-10 border-b border-black/10 last:border-b-0 last:pb-0"
                >
                  {/* Rail node */}
                  <span className="absolute -right-[40px] sm:-right-[56px] top-1.5 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white border-2 border-[#e11d35] flex items-center justify-center shadow-sm">
                    <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#e11d35]" />
                  </span>

                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
                    <span className="font-mono text-4xl sm:text-5xl font-black text-zinc-200 leading-none select-none">
                      {st.step}
                    </span>
                    <div className="space-y-2.5">
                      <h3 className="text-xl sm:text-2xl font-extrabold text-[#070708]">
                        {st.title}
                      </h3>
                      <p className="text-zinc-600 text-sm sm:text-base leading-relaxed max-w-2xl">
                        {st.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
