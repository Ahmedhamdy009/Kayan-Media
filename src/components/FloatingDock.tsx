"use client";

import { Phone, MessageCircle, FileText } from "lucide-react";
import Link from "next/link";
import { KAYAN_BRAND } from "@/data/kayan-data";

// Mobile-only compact action bar: desktop already displays Call + Quote + WhatsApp in the sticky Header
export default function FloatingDock() {
  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#070708]/95 backdrop-blur-xl border-t border-white/15 px-3 py-2 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
      <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
        <Link
          href="/طلب-عرض-سعر/"
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] py-2.5 px-2 rounded-xl bg-[#e11d35] text-white text-xs font-extrabold whitespace-nowrap"
        >
          <FileText className="w-3.5 h-3.5 shrink-0" />
          عرض سعر
        </Link>
        <a
          href={`tel:${KAYAN_BRAND.phone}`}
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] py-2.5 px-2 rounded-xl bg-white text-[#070708] text-xs font-extrabold whitespace-nowrap"
        >
          <Phone className="w-3.5 h-3.5 text-[#e11d35] shrink-0" />
          اتصل الآن
        </a>
        <a
          href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
            "مرحباً كيان ميديا، أرغب في الاستفسار عن تصميم موقع أو خدمة لمشروعي."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] py-2.5 px-2 rounded-xl bg-emerald-600 text-white text-xs font-extrabold whitespace-nowrap"
        >
          <MessageCircle className="w-3.5 h-3.5 shrink-0" />
          واتساب
        </a>
      </div>
    </div>
  );
}
