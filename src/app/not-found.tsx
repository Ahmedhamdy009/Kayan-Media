import Link from "next/link";
import { ArrowLeft, Phone, Home } from "lucide-react";
import { KAYAN_BRAND } from "@/data/kayan-data";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] bg-editorial-dark bg-[#070708] text-white flex items-center justify-center px-4 py-20">
      <div className="max-w-xl text-center space-y-6">
        <div className="text-7xl sm:text-8xl font-black text-[#e11d35] font-mono">404</div>
        <h1 className="text-3xl sm:text-4xl font-extrabold">عذراً، هذه الصفحة غير متوفرة</h1>
        <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
          ربما تم نقل الرابط أو كتابته بشكل غير صحيح. يمكنك العودة إلى الرئيسية أو التواصل معنا
          مباشرةً لمساعدتك.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#e11d35] hover:bg-[#be1227] text-white text-sm font-bold transition-colors"
          >
            <Home className="w-4 h-4" />
            العودة للرئيسية
          </Link>
          <a
            href={`tel:${KAYAN_BRAND.phone}`}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-bold transition-colors"
          >
            <Phone className="w-4 h-4 text-[#e11d35]" />
            اتصل بنا الآن
          </a>
          <Link
            href="/خدماتنا/"
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-white/30 bg-white/[0.08] hover:bg-white hover:text-[#070708] text-white text-sm font-bold transition-colors"
          >
            تصفح خدماتنا
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
