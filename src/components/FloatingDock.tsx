"use client";

import { Phone, MessageCircle, FileText } from "lucide-react";
import Link from "next/link";
import { KAYAN_BRAND } from "@/data/kayan-data";

export default function FloatingDock() {
  return (
    <div className="fixed bottom-3 inset-x-3 sm:inset-x-auto sm:left-6 sm:bottom-6 z-40 flex justify-center sm:justify-start pointer-events-none">
      <div className="pointer-events-auto flex items-center gap-1 p-1.5 rounded-full bg-[#070708]/95 backdrop-blur-xl border border-white/15 shadow-[0_18px_50px_-10px_rgba(0,0,0,0.85)]">
        {/* Call button with subtle live pulse */}
        <a
          href={`tel:${KAYAN_BRAND.phone}`}
          className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#e11d35] hover:bg-[#be1227] text-white text-xs font-extrabold shadow-lg shadow-[#e11d35]/30 transition-all"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
          </span>
          <Phone className="w-3.5 h-3.5" />
          <span>اتصل الآن</span>
        </a>

        {/* WhatsApp */}
        <a
          href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
            "مرحباً كيان ميديا، أرغب في الاستفسار عن تصميم موقع أو خدمة لمشروعي."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/[0.06] hover:bg-emerald-600 text-zinc-100 hover:text-white text-xs font-bold border border-white/10 hover:border-emerald-500 transition-all"
        >
          <MessageCircle className="w-3.5 h-3.5 text-emerald-400 group-hover:text-white" />
          <span>واتساب</span>
        </a>

        {/* Quick Quote */}
        <Link
          href="/طلب-عرض-سعر/"
          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-white hover:bg-zinc-200 text-[#070708] text-xs font-extrabold transition-all"
        >
          <FileText className="w-3.5 h-3.5 text-[#e11d35]" />
          <span className="hidden sm:inline">اطلب عرض سعر</span>
          <span className="sm:hidden">عرض سعر</span>
        </Link>
      </div>
    </div>
  );
}
