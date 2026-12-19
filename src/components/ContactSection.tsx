"use client";

import { useState, FormEvent } from "react";
import { Phone, Mail, MapPin, MessageCircle, Send, CheckCircle2, Clock } from "lucide-react";
import { KAYAN_BRAND } from "@/data/kayan-data";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("تصميم موقع إلكتروني");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const whatsappDirectUrl = `https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
    `مرحباً كيان ميديا،\nالاسم: ${name}\nالهاتف: ${phone}\nالخدمة: ${service}\nالرسالة: ${message || "أرغب في التواصل للاستشارة وعرض السعر."}`
  )}`;

  return (
    <section id="contact" className="py-20 sm:py-28 bg-arch-dark text-white relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[420px] h-[420px] bg-[#e11d35]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Info column */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-extrabold text-[#e11d35] tracking-wider mb-3">
                <span className="w-6 h-[2px] bg-[#e11d35]" />
                تواصل معنا الآن
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold leading-tight tracking-tight">
                هل لديك فكرة مشروع؟ <span className="text-[#e11d35]">لنحوّلها إلى واقع</span>
              </h2>
              <p className="text-zinc-400 mt-4 leading-relaxed">
                أرسل لنا سؤالك أو اطلب مكالمة مباشرة مع فريق الاستشارات في كيان ميديا للحصول على
                خطة وتكلفة تقريبية واضحة لمشروعك.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={`tel:${KAYAN_BRAND.phone}`}
                className="flex-1 py-3.5 px-5 rounded-xl bg-[#e11d35] hover:bg-[#be1227] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#e11d35]/25 transition-all"
              >
                <Phone className="w-4 h-4" />
                اتصل: <span dir="ltr">{KAYAN_BRAND.phone}</span>
              </a>
              <a
                href={`https://wa.me/${KAYAN_BRAND.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-2 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                واتساب مباشر
              </a>
            </div>

            <div className="space-y-4">
              {KAYAN_BRAND.branches.map((br) => (
                <div
                  key={br.title}
                  className="bg-white/[0.03] border border-white/10 rounded-2xl p-5 space-y-2"
                >
                  <h3 className="font-bold text-white text-base">{br.title}</h3>
                  <p className="text-sm text-zinc-400 flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#e11d35] shrink-0 mt-0.5" />
                    <span>{br.address}</span>
                  </p>
                  <div className="flex flex-wrap gap-4 pt-1 text-xs text-zinc-300">
                    <a
                      href={`mailto:${br.email}`}
                      className="flex items-center gap-1.5 hover:text-white"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#e11d35]" />
                      <span dir="ltr">{br.email}</span>
                    </a>
                    <span className="flex items-center gap-1.5 text-zinc-400">
                      <Clock className="w-3.5 h-3.5 text-[#e11d35]" />
                      {br.hours}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Working Message Form */}
          <div className="lg:col-span-7 bg-white text-[#0a0a0b] rounded-3xl p-6 sm:p-10 shadow-2xl">
            <h3 className="text-2xl font-extrabold mb-1">أرسل لنا رسالة</h3>
            <p className="text-sm text-zinc-500 mb-7">
              املأ النموذج التالي وسيتواصل معك مستشارنا في أقرب وقت ممكن.
            </p>

            {submitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="text-xl font-extrabold text-emerald-950">
                  تم تجهيز رسالتك بنجاح!
                </h4>
                <p className="text-sm text-emerald-900 leading-relaxed max-w-md mx-auto">
                  شكراً لتواصلك يا <strong>{name}</strong>. لتسريع الرد الفوري يمكنك إرسال تفاصيل
                  طلبك مباشرةً عبر واتساب بضغطة واحدة أو الاتصال بنا الآن.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm inline-flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    إرسال عبر واتساب فوراً
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setPhone("");
                      setMessage("");
                    }}
                    className="py-3 px-6 rounded-xl bg-zinc-200 hover:bg-zinc-300 text-zinc-800 font-bold text-sm cursor-pointer"
                  >
                    إرسال رسالة جديدة
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-[#0a0a0b] mb-2">
                      الاسم بالكامل <span className="text-[#e11d35]">*</span>
                    </label>
                    <input
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="اكتب اسمك الكريم"
                      className="w-full px-4 py-3.5 rounded-xl bg-[#f5f5f7] border border-zinc-200 focus:border-[#e11d35] focus:bg-white focus:outline-none text-sm transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-[#0a0a0b] mb-2">
                      رقم الهاتف أو واتساب <span className="text-[#e11d35]">*</span>
                    </label>
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="01xxxxxxxxx"
                      dir="ltr"
                      className="w-full px-4 py-3.5 rounded-xl bg-[#f5f5f7] border border-zinc-200 focus:border-[#e11d35] focus:bg-white focus:outline-none text-sm text-right transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#0a0a0b] mb-2">
                    الخدمة المطلوبة
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-xl bg-[#f5f5f7] border border-zinc-200 focus:border-[#e11d35] focus:bg-white focus:outline-none text-sm transition-colors"
                  >
                    <option>تصميم موقع إلكتروني</option>
                    <option>تصميم متجر إلكتروني</option>
                    <option>تحسين محركات البحث (SEO)</option>
                    <option>برمجة تطبيق موبايل</option>
                    <option>التسويق الإلكتروني والحملات الإعلانية</option>
                    <option>تصميم هوية تجارية وشعار</option>
                    <option>أنظمة ERP و CRM</option>
                    <option>استشارة عامة / سؤال</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#0a0a0b] mb-2">
                    تفاصيل مشروعك أو سؤالك
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="اكتب لنا نبذة مختصرة عن نشاطك أو ما تحتاجه..."
                    className="w-full px-4 py-3.5 rounded-xl bg-[#f5f5f7] border border-zinc-200 focus:border-[#e11d35] focus:bg-white focus:outline-none text-sm resize-none transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 px-6 rounded-xl bg-[#e11d35] hover:bg-[#be1227] text-white font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg shadow-[#e11d35]/25 transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  إرسال الطلب والحصول على رد
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
