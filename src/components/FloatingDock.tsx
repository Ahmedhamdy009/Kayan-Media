"use client";

import { Phone, MessageCircle, FileText } from "lucide-react";
import Link from "next/link";
import { KAYAN_BRAND } from "@/data/kayan-data";

export default function FloatingDock() {
  return (
    <div className="fixed bottom-4 left-4 right-4 sm:right-auto sm:left-6 sm:bottom-6 z-40 flex justify-center sm:justify-start pointer-events-none">
      <div className="pointer-events-auto flex items-center gap-1.5 p-1.5 rounded-2xl bg-[#0a0a0b]/95 backdrop-blur-md border border-white/15 shadow-2xl shadow-black/50">
        <a
          href={`tel:${KAYAN_BRAND.phone}`}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#e11d35] hover:bg-[#be1227] text-white text-xs sm:text-sm font-bold transition-all"
        >
          <Phone className="w-4 h-4" />
          <span>اتصل الآن</span>
        </a>
        <a
          href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
            "مرحباً كيان ميديا، أرغب في الاستفسار عن تصميم موقع أو خدمة لمشروعي."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-all"
        >
          <MessageCircle className="w-4 h-4" />
          <span>واتساب</span>
        </a>
        <Link
          href="/طلب-عرض-سعر/"
          className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold transition-all"
        >
          <FileText className="w-4 h-4 text-[#e11d35]" />
          <span className="hidden sm:inline">اطلب عرض سعر</span>
          <span className="sm:hidden">عرض سعر</span>
        </Link>
      </div>
    </div>
  );
}
