"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: "100% 50%" }}
      className="fixed top-0 inset-x-0 h-[3px] bg-gradient-to-l from-[#e11d35] via-[#ff3b52] to-[#e11d35] z-[60] pointer-events-none"
    />
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 26,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedCounter({
  target,
  prefix = "+",
  suffix = "",
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  return (
    <span dir="ltr" className="tabular-nums">
      {prefix}
      {target.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}
