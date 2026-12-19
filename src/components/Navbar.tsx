"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, MessageCircle, ChevronDown, Menu, X, ArrowLeft } from "lucide-react";
import { KAYAN_BRAND, KAYAN_SERVICES, MAIN_NAV } from "@/data/kayan-data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0a0a0b]/95 backdrop-blur-md border-b border-white/10 shadow-2xl shadow-black/30"
          : "bg-[#0a0a0b]/75 backdrop-blur-sm border-b border-white/5"
      }`}
    >
      {/* Top thin utility strip */}
      <div className="hidden lg:block border-b border-white/5 bg-black/40">
        <div className="max-w-7xl mx-auto px-6 h-9 flex items-center justify-between text-xs text-zinc-400">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#e11d35] animate-pulse" />
              شريكك الرقمي في مصر والسعودية منذ 2008
            </span>
            <span className="text-white/15">|</span>
            <span>فروعنا: مدينة نصر • المعادي</span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={`mailto:${KAYAN_BRAND.emailPrimary}`}
              className="hover:text-white transition-colors"
            >
              {KAYAN_BRAND.emailPrimary}
            </a>
            <a
              href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
                "مرحباً كيان ميديا، أرغب في الاستفسار عن خدماتكم."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              واتساب سريع
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 shrink-0 group">
          <div className="relative h-11 flex items-center">
            <img
              src={KAYAN_BRAND.logoUrl}
              alt={KAYAN_BRAND.name}
              className="h-10 w-auto object-contain brightness-0 invert transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="hidden sm:flex flex-col leading-none border-r border-white/15 pr-3">
            <span className="text-white font-bold text-base tracking-tight">كيان ميديا</span>
            <span className="text-[10px] text-zinc-400 uppercase tracking-[0.2em] mt-0.5">
              Digital Agency
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {MAIN_NAV.map((item) =>
            item.hasMega ? (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => setMegaOpen(true)}
                onMouseLeave={() => setMegaOpen(false)}
              >
                <Link
                  href={item.href}
                  className="px-3.5 py-2 text-sm font-medium text-zinc-200 hover:text-white flex items-center gap-1.5 rounded-lg hover:bg-white/5 transition-colors"
                >
                  {item.label}
                  <ChevronDown
                    className={`w-4 h-4 text-[#e11d35] transition-transform duration-200 ${
                      megaOpen ? "rotate-180" : ""
                    }`}
                  />
                </Link>

                {megaOpen && (
                  <div className="absolute top-full right-1/2 translate-x-1/2 pt-3 w-[760px]">
                    <div className="bg-[#111114] border border-white/10 rounded-2xl shadow-2xl shadow-black/60 p-5">
                      <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                        <div>
                          <p className="text-white font-bold text-sm">خدمات كيان ميديا المتكاملة</p>
                          <p className="text-zinc-400 text-xs mt-0.5">
                            حلول رقمية وهندسية متكاملة للنمو في مصر والخليج
                          </p>
                        </div>
                        <Link
                          href="/خدماتنا/"
                          onClick={() => setMegaOpen(false)}
                          className="text-xs font-semibold text-[#e11d35] hover:text-white flex items-center gap-1 transition-colors"
                        >
                          كل الخدمات
                          <ArrowLeft className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {KAYAN_SERVICES.map((srv) => (
                          <Link
                            key={srv.id}
                            href={srv.href}
                            onClick={() => setMegaOpen(false)}
                            className="group p-3 rounded-xl hover:bg-white/[0.05] border border-transparent hover:border-white/10 transition-all flex items-start justify-between gap-3"
                          >
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-white font-semibold text-sm group-hover:text-[#e11d35] transition-colors">
                                  {srv.title}
                                </span>
                                {srv.badge && (
                                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#e11d35]/15 text-[#ff6b7d] font-medium">
                                    {srv.badge}
                                  </span>
                                )}
                              </div>
                              <p className="text-zinc-400 text-xs leading-relaxed mt-1 line-clamp-2">
                                {srv.shortDesc}
                              </p>
                            </div>
                            <ArrowLeft className="w-4 h-4 text-zinc-600 group-hover:text-[#e11d35] group-hover:-translate-x-1 transition-all shrink-0 mt-1" />
                          </Link>
                        ))}
                      </div>
                      <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                        <span className="text-xs text-zinc-400">
                          غير متأكد من الخدمة الأنسب لمشروعك؟
                        </span>
                        <a
                          href={`tel:${KAYAN_BRAND.phone}`}
                          className="text-xs font-bold text-white bg-[#e11d35] hover:bg-[#be1227] px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          تحدث مع خبير الآن
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="px-3.5 py-2 text-sm font-medium text-zinc-200 hover:text-white rounded-lg hover:bg-white/5 transition-colors whitespace-nowrap"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={`tel:${KAYAN_BRAND.phone}`}
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-white/15 text-white hover:border-[#e11d35] hover:bg-[#e11d35]/10 text-sm font-semibold transition-all"
          >
            <Phone className="w-4 h-4 text-[#e11d35]" />
            <span dir="ltr">{KAYAN_BRAND.phone}</span>
          </a>

          <Link
            href="/طلب-عرض-سعر/"
            className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-[#e11d35] hover:bg-[#be1227] text-white text-sm font-bold shadow-lg shadow-[#e11d35]/25 transition-all hover:-translate-y-0.5"
          >
            <span>اطلب عرض سعر</span>
            <ArrowLeft className="w-4 h-4 hidden sm:inline" />
          </Link>

          <button
            type="button"
            aria-label="فتح القائمة"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2.5 rounded-xl border border-white/15 text-white hover:bg-white/10 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0a0a0b] border-t border-white/10 max-h-[calc(100vh-5rem)] overflow-y-auto">
          <div className="px-4 py-5 space-y-2">
            {MAIN_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 rounded-xl text-white font-semibold hover:bg-white/5 border border-transparent hover:border-white/10 transition-colors"
              >
                {item.label}
              </Link>
            ))}

            <div className="pt-3 mt-3 border-t border-white/10">
              <p className="text-xs font-bold text-zinc-400 px-4 mb-2">أبرز الخدمات</p>
              <div className="grid grid-cols-1 gap-1">
                {KAYAN_SERVICES.map((srv) => (
                  <Link
                    key={srv.id}
                    href={srv.href}
                    onClick={() => setMobileOpen(false)}
                    className="px-4 py-2.5 rounded-lg text-sm text-zinc-300 hover:text-white hover:bg-white/5 flex items-center justify-between"
                  >
                    <span>{srv.title}</span>
                    <ArrowLeft className="w-3.5 h-3.5 text-[#e11d35]" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-white/10 grid grid-cols-2 gap-2.5">
              <a
                href={`tel:${KAYAN_BRAND.phone}`}
                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/10 text-white font-bold text-sm"
              >
                <Phone className="w-4 h-4 text-[#e11d35]" />
                اتصل الآن
              </a>
              <a
                href={`https://wa.me/${KAYAN_BRAND.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-600 text-white font-bold text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                واتساب
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
