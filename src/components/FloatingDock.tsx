"use client";

import { Phone, FileText } from "lucide-react";
import Link from "next/link";
import { KAYAN_BRAND } from "@/data/kayan-data";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export default function FloatingDock() {
  return (
    <>
      {/* Single clean desktop floating WhatsApp button (Phone is permanently pinned in header) */}
      <div className="hidden lg:flex fixed left-5 bottom-6 z-40">
        <a
          href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
            "مرحباً كيان ميديا، أرغب في الاستفسار عن تصميم موقع أو خدمة لمشروعي."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="تواصل معنا عبر واتساب"
          title="تواصل معنا عبر واتساب"
          className="w-14 h-14 rounded-full bg-[#007a52] hover:bg-[#006342] text-white shadow-[0_12px_30px_-6px_rgba(0,122,82,0.65)] border border-white/15 flex items-center justify-center transition-all hover:scale-105"
        >
          <WhatsAppIcon className="w-6 h-6" />
        </a>
      </div>

      {/* Mobile full-width fixed bottom bar with iOS safe-area & AA contrast */}
      <div
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#070708]/95 backdrop-blur-xl border-t border-white/15 px-3 pt-2 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]"
        style={{ paddingBottom: "calc(8px + env(safe-area-inset-bottom, 0px))" }}
      >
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
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] py-2.5 px-2 rounded-xl bg-[#007a52] text-white text-xs font-extrabold whitespace-nowrap"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
            واتساب
          </a>
        </div>
      </div>
    </>
  );
}
