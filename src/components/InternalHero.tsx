import Link from "next/link";
import { ArrowLeft, ChevronLeft, Home, Phone } from "lucide-react";
import { KAYAN_BRAND } from "@/data/kayan-data";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

interface InternalHeroProps {
  title: string;
  breadcrumbLabel?: string;
  subtitle: string;
  whatsappContext?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  showCtas?: boolean;
  metaLine?: string;
}

export default function InternalHero({
  title,
  breadcrumbLabel,
  subtitle,
  whatsappContext,
  primaryCtaLabel = "اطلب مشروعك الآن",
  primaryCtaHref = "/طلب-عرض-سعر/",
  showCtas = true,
  metaLine,
}: InternalHeroProps) {
  const waText = encodeURIComponent(
    `مرحباً كيان ميديا، أستفسر بخصوص: ${whatsappContext || title}`
  );

  return (
    <section className="bg-editorial-dark bg-[#070708] text-white pt-8 pb-10 sm:pt-12 sm:pb-14 border-b border-white/10 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -top-24 left-1/4 w-[380px] h-[380px] rounded-full bg-[#e11d35]/12 blur-[120px] pointer-events-none"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Breadcrumb */}
        <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 text-xs text-zinc-300 mb-5">
          <Link href="/" className="hover:text-white inline-flex items-center gap-1 min-h-[44px] py-2 px-1">
            <Home className="w-3.5 h-3.5" />
            <span>الرئيسية</span>
          </Link>
          <ChevronLeft className="w-3.5 h-3.5 text-zinc-500" aria-hidden="true" />
          <span className="text-[#ff8a98] font-semibold">{breadcrumbLabel || title}</span>
        </nav>

        <div className="max-w-3xl space-y-4">
          <h1 className="text-3xl sm:text-5xl font-black leading-[1.25] text-white text-balance">
            {title}
          </h1>
          <p className="text-zinc-200 text-base sm:text-lg leading-relaxed max-w-2xl text-balance">
            {subtitle}
          </p>
          {metaLine && (
            <p className="text-xs font-bold text-[#ff8a98]">{metaLine}</p>
          )}

          {showCtas && (
            <div className="pt-2 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <Link
                  href={primaryCtaHref}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#e11d35] hover:bg-[#be1227] text-white text-sm font-extrabold shadow-[0_12px_30px_-10px_rgba(225,29,53,0.55)] transition-colors min-h-[48px]"
                >
                  <span>{primaryCtaLabel}</span>
                  <ArrowLeft className="w-4 h-4" />
                </Link>
                <a
                  href={`tel:${KAYAN_BRAND.phone}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/20 text-white text-sm font-bold transition-colors min-h-[48px]"
                >
                  <Phone className="w-4 h-4 text-[#ff6b7d]" />
                  <span>اتصل الآن</span>
                </a>
              </div>
              <a
                href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${waText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-emerald-300 hover:text-emerald-200 transition-colors min-h-[40px] py-1"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>تواصل مباشر عبر واتساب</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
