// Crisp inline vector brand wordmarks (100% local, Retina-sharp, zero external CDN dependencies)
// Used inside InfrastructureSectionV4 and Footer on disciplined white cards.

function normalizeKey(name: string): string {
  const k = name.trim().toLowerCase();
  if (k.includes("paymob")) return "paymob";
  if (k.includes("fatoorah")) return "myfatoorah";
  if (k.includes("stripe")) return "stripe";
  if (k.includes("fawry")) return "fawry";
  if (k.startsWith("tap")) return "tap";
  if (k.includes("tabby")) return "tabby";
  if (k.includes("tamara")) return "tamara";
  if (k.includes("hyperpay")) return "hyperpay";
  return k;
}

export function PaymentLogoMark({
  name,
  size = "lg",
}: {
  name: string;
  size?: "sm" | "lg";
}) {
  const key = normalizeKey(name);
  const h = size === "lg" ? "h-7" : "h-5";
  const txt = size === "lg" ? "text-[19px]" : "text-[13px]";

  switch (key) {
    case "paymob":
      return (
        <span className={`inline-flex items-center gap-1.5 ${h}`} dir="ltr" aria-label="Paymob">
          <svg viewBox="0 0 24 24" className="h-[88%] w-auto shrink-0" aria-hidden="true">
            <rect width="24" height="24" rx="6" fill="#0080F5" />
            <path
              d="M7 16.5V8.5h4.2a3 3 0 0 1 0 6H9.4v2H7Zm2.4-4h1.6a1 1 0 0 0 0-2H9.4v2Z"
              fill="#FFFFFF"
            />
            <circle cx="17" cy="15.5" r="2" fill="#FFFFFF" />
          </svg>
          <span className={`${txt} font-black tracking-tight text-[#0A2540] leading-none`}>
            paymob
          </span>
        </span>
      );

    case "fawry":
      return (
        <span className={`inline-flex items-center gap-1.5 ${h}`} dir="ltr" aria-label="Fawry">
          <svg viewBox="0 0 28 24" className="h-[86%] w-auto shrink-0" aria-hidden="true">
            <rect width="28" height="24" rx="5" fill="#FFD200" />
            <path d="M5 17 11 7h5l-6 10H5Zm8 0 6-10h4l-6 10h-4Z" fill="#005BAC" />
          </svg>
          <span className={`${txt} font-black tracking-tight text-[#005BAC] leading-none`}>
            fawry
          </span>
        </span>
      );

    case "myfatoorah":
      return (
        <span className={`inline-flex items-center gap-1.5 ${h}`} dir="ltr" aria-label="MyFatoorah">
          <svg viewBox="0 0 24 24" className="h-[86%] w-auto shrink-0" aria-hidden="true">
            <rect width="24" height="24" rx="6" fill="#0077B6" />
            <path
              d="M6.5 7.5h11v2h-8.5v2.2h6.8v2H9v3.8H6.5v-10Z"
              fill="#FFFFFF"
            />
            <circle cx="16.5" cy="16.5" r="2.2" fill="#48CAE4" />
          </svg>
          <span className={`${size === "lg" ? "text-[17px]" : "text-[12px]"} font-black tracking-tight leading-none`}>
            <span className="text-[#0D2F4F]">My</span>
            <span className="text-[#0077B6]">Fatoorah</span>
          </span>
        </span>
      );

    case "stripe":
      return (
        <span className={`inline-flex items-center ${h}`} dir="ltr" aria-label="Stripe">
          <span
            className={`${size === "lg" ? "text-[24px]" : "text-[16px]"} font-black tracking-[-0.06em] text-[#635BFF] leading-none`}
          >
            stripe
          </span>
        </span>
      );

    case "tap":
      return (
        <span className={`inline-flex items-center gap-1.5 ${h}`} dir="ltr" aria-label="Tap Payments">
          <svg viewBox="0 0 24 24" className="h-[86%] w-auto shrink-0" aria-hidden="true">
            <circle cx="12" cy="12" r="11" fill="#070708" />
            <circle cx="12" cy="12" r="5" fill="#2ACE00" />
            <circle cx="12" cy="12" r="2.2" fill="#FFFFFF" />
          </svg>
          <span className={`${txt} font-black tracking-tight text-[#070708] leading-none`}>
            tap
          </span>
        </span>
      );

    case "tabby":
      return (
        <span
          className={`inline-flex items-center justify-center rounded-md bg-[#3BFFC0] ${
            size === "lg" ? "px-3 py-1" : "px-2 py-0.5"
          }`}
          dir="ltr"
          aria-label="Tabby"
        >
          <span
            className={`${size === "lg" ? "text-[17px]" : "text-[12px]"} font-black tracking-[-0.04em] text-[#0A0A0C] leading-none`}
          >
            tabby
          </span>
        </span>
      );

    case "tamara":
      return (
        <span className={`inline-flex items-center gap-1.5 ${h}`} dir="ltr" aria-label="Tamara">
          <svg viewBox="0 0 22 22" className="h-[78%] w-auto shrink-0" aria-hidden="true">
            <defs>
              <linearGradient id="tmr-g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F97316" />
                <stop offset="50%" stopColor="#EC4899" />
                <stop offset="100%" stopColor="#8B5CF6" />
              </linearGradient>
            </defs>
            <circle cx="11" cy="11" r="10" fill="url(#tmr-g)" />
            <circle cx="11" cy="11" r="4.2" fill="#FFFFFF" />
          </svg>
          <span className={`${txt} font-black tracking-[-0.03em] text-[#070708] leading-none`}>
            tamara
          </span>
        </span>
      );

    case "hyperpay":
      return (
        <span className={`inline-flex items-center gap-1 ${h}`} dir="ltr" aria-label="HyperPay">
          <svg viewBox="0 0 18 24" className="h-[80%] w-auto shrink-0" aria-hidden="true">
            <path d="M11 1 2 13h6l-1 10 9-12h-6l1-10Z" fill="#E31837" />
          </svg>
          <span className={`${size === "lg" ? "text-[17px]" : "text-[12px]"} font-black tracking-tight leading-none`}>
            <span className="text-[#003B71]">Hyper</span>
            <span className="text-[#E31837]">Pay</span>
          </span>
        </span>
      );

    default:
      return <span className={`${txt} font-black text-[#070708]`}>{name}</span>;
  }
}
