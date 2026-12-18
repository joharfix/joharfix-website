import Image from "next/image";
import Link from "next/link";
import { CatalogShowcase } from "@/components/CatalogShowcase";

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.anilkumar1212.joharfix";

const PARTNER_PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.joharfix.partner";

const MARQUEE_ITEMS = [
  "AC Foam-Jet Servicing",
  "Laptop & MacBook Repair",
  "Certified Electricians",
  "Plumbing & Leak Detection",
  "Deep Home Sanitization",
  "Men's & Women's Salon",
  "RO Water Purifier Care",
  "Inverter & UPS Setup",
  "Refrigerator & Washing Machine",
];


const COMPARISON_ROWS = [
  {
    feature: "Technician Identity & Background",
    local: "Unverified walk-in contacts",
    joharfix: "Aadhaar, PAN & Bank KYC Verified",
  },
  {
    feature: "Pricing & Spare Parts",
    local: "Arbitrary quotes after arrival",
    joharfix: "Fixed App Rate Card + Bill Approval",
  },
  {
    feature: "Job Start & Billing Control",
    local: "No tracking or time proof",
    joharfix: "Dual 4-Digit Start & End OTP Guard",
  },
  {
    feature: "Post-Service Protection",
    local: "No accountability if issue returns",
    joharfix: "30-Day Free Rework Labor Warranty",
  },
  {
    feature: "Invoices & Payments",
    local: "Cash-only, no tax receipt",
    joharfix: "UPI, Cards, Cash + Instant GST Invoice",
  },
];

const WORKFLOW_STEPS = [
  {
    num: "01",
    title: "Select Service & Slot",
    desc: "Pick from 60+ standardized home & tech services on the JoharFix app and lock a 2-hour arrival window.",
  },
  {
    num: "02",
    title: "Live Partner Dispatch",
    desc: "Our geofenced engine assigns the nearest KYC-verified specialist and shares live GPS tracking.",
  },
  {
    num: "03",
    title: "Verify with Start OTP",
    desc: "Share your 4-digit Start OTP when the technician arrives. Extra parts require your digital approval.",
  },
  {
    num: "04",
    title: "Close, Pay & Warranty",
    desc: "Inspect the completed checklist, share End OTP, pay safely, and unlock 30-day warranty coverage.",
  },
];

const SAFETY_STANDARDS = [
  {
    code: "01 / IDENTITY",
    title: "3-Tier Partner KYC Verification",
    desc: "Every technician completes Aadhaar verification, PAN validation, live selfie match, and verified bank account linking before going online.",
  },
  {
    code: "02 / PROTECTION",
    title: "Start & End OTP Protocol",
    desc: "Work timers and billing cannot start or close without your unique 4-digit Start and End OTPs—eliminating unauthorized charges.",
  },
  {
    code: "03 / TRANSPARENCY",
    title: "Pre-Approved Outside Bills",
    desc: "If a job needs replacement parts, the partner uploads the physical shop bill inside the app for itemized GST calculation.",
  },
  {
    code: "04 / PRIVACY",
    title: "Live GPS & SOS Safety Net",
    desc: "Track your partner en route in real time, communicate without exposing personal numbers, and reach Ranchi HQ support anytime.",
  },
];

const RANCHI_ZONES = [
  "Lalpur",
  "Kanke Road",
  "Doranda",
  "Hinoo",
  "Bariatu",
  "Harmu",
  "Morabadi",
  "Argora",
  "Ratu Road",
  "Namkum",
];

const JAMSHEDPUR_ZONES = [
  "Bistupur",
  "Sakchi",
  "Kadma",
  "Sonari",
  "Telco",
  "Mango",
  "Adityapur",
  "Golmuri",
];

const TESTIMONIALS = [
  {
    quote:
      "Booked a split AC foam-jet service in Lalpur at 10 AM and the technician arrived in 35 minutes. Clean jacket wash, zero mess, exact app rate.",
    name: "Ankit Verma",
    location: "Lalpur, Ranchi",
    tag: "AC Servicing",
  },
  {
    quote:
      "My laptop hinge and NVMe SSD upgrade were completed right at home in 45 minutes. The Start/End OTP and instant GST bill felt super professional.",
    name: "Priya Kumari",
    location: "Bistupur, Jamshedpur",
    tag: "Laptop Repair",
  },
  {
    quote:
      "Johar Plus already saved us over ₹1,200 across AC, plumbing, and home cleaning bookings. Best local service app in Jharkhand.",
    name: "Rakesh Mahato",
    location: "Kanke Road, Ranchi",
    tag: "Johar Plus Member",
  },
];

const FAQS = [
  {
    q: "How do I book a technician on JoharFix?",
    a: "Download the JoharFix app from Google Play, select your city locality in Ranchi or Jamshedpur, choose your service, and confirm a convenient time slot in under 30 seconds.",
  },
  {
    q: "How fast can a technician arrive at my doorstep?",
    a: "For urgent electrical, plumbing, and AC issues, our nearest available KYC-verified partner typically arrives within 30 to 60 minutes, or right inside your selected 2-hour slot.",
  },
  {
    q: "Are there any hidden charges beyond the listed rate?",
    a: "Never. Base service prices are shown upfront before you confirm. If any spare part is needed, the partner uploads the itemized bill for your approval before adding it.",
  },
  {
    q: "What does the 30-day service warranty cover?",
    a: "If the exact issue we fixed recurs within 30 days of job completion, open your booking in the JoharFix app or call support and we will send a verified technician at zero labor cost.",
  },
  {
    q: "How can technicians join as a JoharFix Partner?",
    a: "Skilled professionals in AC repair, appliances, laptop/mobile repair, electrical, plumbing, cleaning, or salon care can register via the JoharFix Partner app with Aadhaar, PAN, and bank KYC.",
  },
];

function GooglePlayButton({ variant = "light" }: { variant?: "light" | "dark" }) {
  const isLight = variant === "light";
  return (
    <a
      href={PLAY_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-3.5 rounded-2xl px-5 py-3.5 transition-all hover:-translate-y-0.5 ${
        isLight
          ? "bg-white text-[#0F172A] shadow-lg shadow-black/20 hover:bg-[#EAF1FB]"
          : "bg-[#0F172A] text-white shadow-lg shadow-[#0F172A]/15 hover:bg-[#082559]"
      }`}
    >
      <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" aria-hidden="true">
        <path
          fill="#34A853"
          d="M3.6 2.3A1.5 1.5 0 0 0 3 3.5v17c0 .5.2.9.6 1.2l9.5-9.7L3.6 2.3Z"
        />
        <path
          fill="#4285F4"
          d="m16.7 8.4-3.6 3.6 3.6 3.6 3.9-2.2c.9-.5.9-2.3 0-2.8l-3.9-2.2Z"
        />
        <path
          fill="#FBBC04"
          d="M13.1 12 3.6 21.7c.4.3 1 .3 1.7-.1l11.4-6.4L13.1 12Z"
        />
        <path
          fill="#EA4335"
          d="M16.7 8.4 5.3 2C4.6 1.6 4 1.7 3.6 2.3L13.1 12l3.6-3.6Z"
        />
      </svg>
      <div className="text-left leading-tight">
        <span
          className={`block text-[10px] font-bold uppercase tracking-widest ${
            isLight ? "text-[#64748B]" : "text-slate-300"
          }`}
        >
          Get it on
        </span>
        <span className="block text-base font-extrabold tracking-tight">Google Play</span>
      </div>
    </a>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F172A] antialiased">
      {/* 1. Floating Glass Top Navigation */}
      <header className="sticky top-0 z-50 border-b border-[#E2E8F0]/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-3">
            <Image
              src="/johar-logo.png"
              alt="JoharFix"
              width={140}
              height={42}
              className="h-9 w-auto object-contain"
              priority
            />
          </a>

          <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold text-[#64748B]">
            <a href="#services" className="hover:text-[#0F3E8C] transition-colors">
              Services
            </a>
            <a href="#pricing-promise" className="hover:text-[#0F3E8C] transition-colors">
              Why JoharFix
            </a>
            <a href="#how-it-works" className="hover:text-[#0F3E8C] transition-colors">
              How It Works
            </a>
            <a href="#coverage" className="hover:text-[#0F3E8C] transition-colors">
              Cities
            </a>
            <a href="#download-app" className="hover:text-[#0F3E8C] transition-colors">
              App
            </a>
            <a href="#faq" className="hover:text-[#0F3E8C] transition-colors">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="tel:+917004585468"
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 text-xs font-bold text-[#0F172A] hover:border-[#0F3E8C]/40 transition-colors"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              +91 70045 85468
            </a>
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#FF6B00] px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md shadow-[#FF6B00]/25 hover:bg-[#E05A00] transition-all"
            >
              Get the App
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* 2. Light Atmospheric Hero Matching Reference UI */}
        <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-gradient-to-br from-[#F7FAFF] via-[#EAF2FF] to-[#C8DFFF] text-[#082559] lg:min-h-[calc(100vh-4rem)] lg:flex lg:items-center">
          {/* Soft sweeping sky-blue background curves matching reference */}
          <div className="pointer-events-none absolute -top-28 right-[14%] h-[36rem] w-[36rem] rounded-full bg-white/65 blur-2xl" />
          <div className="pointer-events-none absolute -top-10 -right-24 h-[38rem] w-[38rem] rounded-full bg-[#60A5FA]/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 right-[-6%] h-[28rem] w-[42rem] rounded-[100%] bg-gradient-to-tr from-[#CFE2FF]/80 via-[#DCEBFF]/70 to-transparent" />

          <div className="relative mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-6">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              {/* Left Column */}
              <div className="lg:col-span-6 relative z-30 space-y-4">
                {/* Top Location Pill */}
                <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE6F7] bg-white/95 px-4 py-2 text-xs font-bold text-[#0F172A] shadow-sm">
                  <svg viewBox="0 0 20 20" fill="#FF6B00" className="h-4 w-4 shrink-0">
                    <path
                      fillRule="evenodd"
                      d="M9.69 18.933l.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 00.281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 103 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 002.273 1.765 11.842 11.842 0 00.976.544l.062.029.018.008.006.003zM10 11.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Ranchi &amp; Jamshedpur</span>
                  <span className="text-[#94A3B8]">&bull;</span>
                  <span>30–60 min doorstep arrival</span>
                  <span className="text-[#FF6B00]" aria-hidden="true">
                    &#9889;
                  </span>
                </div>

                {/* Headline with Orange Swoop Underline under Verified (strictly 2 lines on desktop) */}
                <h1 className="text-3xl font-extrabold tracking-tight text-[#082559] sm:text-5xl lg:text-[3.1rem] xl:text-[3.35rem] lg:leading-[1.1]">
                  <span className="block lg:whitespace-nowrap">Home &amp; Tech Experts,</span>
                  <span className="block lg:whitespace-nowrap">
                    <span className="relative inline-block text-[#FF6B00]">
                      Verified
                      <svg
                        viewBox="0 0 220 18"
                        fill="none"
                        className="absolute -bottom-1.5 left-0 w-full"
                        aria-hidden="true"
                      >
                        <path
                          d="M3 13C62 4 148 3 217 10"
                          stroke="#FF6B00"
                          strokeWidth="4.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>{" "}
                    &amp; At Your Door.
                  </span>
                </h1>

                <p className="max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg">
                  AC servicing, laptop &amp; mobile repair, certified electricians, plumbers, deep
                  cleaning, and salon care &mdash; all inside one fast Android app with{" "}
                  <span className="font-bold text-[#0F172A]">100% KYC-verified pros</span>, fixed
                  rate cards, and a 30-day warranty.
                </p>

                {/* 4 Feature Mini-Cards */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded-2xl border border-white bg-white/85 p-3.5 text-center shadow-sm backdrop-blur-sm">
                    <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-[#EAF1FB] text-[#0F3E8C]">
                      <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
                        <path
                          fillRule="evenodd"
                          d="M9.661 2.237a.531.531 0 01.678 0 11.947 11.947 0 007.078 2.749.5.5 0 01.479.425c.069.52.104 1.05.104 1.59 0 5.162-3.26 9.563-7.834 11.256a.48.48 0 01-.332 0C5.26 16.564 2 12.163 2 7c0-.538.035-1.069.104-1.589a.5.5 0 01.48-.425 11.947 11.947 0 007.077-2.75zm4.196 5.954a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <p className="mt-2 text-xs font-extrabold text-[#0F172A]">100%</p>
                    <p className="text-[11px] font-medium text-[#64748B]">Verified Pros</p>
                  </div>

                  <div className="rounded-2xl border border-white bg-white/85 p-3.5 text-center shadow-sm backdrop-blur-sm">
                    <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF4EB] text-[#FF6B00]">
                      <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
                        <path d="M11.983 1.907a.75.75 0 00-1.292-.657l-8.5 9.5A.75.75 0 002.75 12h6.572l-1.305 6.093a.75.75 0 001.292.657l8.5-9.5A.75.75 0 0017.25 8h-6.572l1.305-6.093z" />
                      </svg>
                    </div>
                    <p className="mt-2 text-xs font-extrabold text-[#0F172A]">Fast Service</p>
                    <p className="text-[11px] font-medium text-[#64748B]">in 30–60 Min</p>
                  </div>

                  <div className="rounded-2xl border border-white bg-white/85 p-3.5 text-center shadow-sm backdrop-blur-sm">
                    <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 font-mono text-base font-extrabold text-emerald-600">
                      ₹
                    </div>
                    <p className="mt-2 text-xs font-extrabold text-[#0F172A]">Fixed Price</p>
                    <p className="text-[11px] font-medium text-[#64748B]">No Hidden Cost</p>
                  </div>

                  <div className="rounded-2xl border border-white bg-white/85 p-3.5 text-center shadow-sm backdrop-blur-sm">
                    <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                      <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <p className="mt-2 text-xs font-extrabold text-[#0F172A]">30-Day</p>
                    <p className="text-[11px] font-medium text-[#64748B]">Warranty</p>
                  </div>
                </div>

                {/* CTA Buttons Row */}
                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <a
                    href={PLAY_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#FF7B1C] to-[#FF6B00] px-6 py-3 text-white shadow-lg shadow-[#FF6B00]/30 hover:from-[#FF6B00] hover:to-[#E05A00] transition-all hover:-translate-y-0.5"
                  >
                    <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
                      <path
                        fill="#FFFFFF"
                        d="M3.6 2.3A1.5 1.5 0 0 0 3 3.5v17c0 .5.2.9.6 1.2l9.5-9.7L3.6 2.3Z"
                      />
                      <path
                        fill="#FFE2C7"
                        d="m16.7 8.4-3.6 3.6 3.6 3.6 3.9-2.2c.9-.5.9-2.3 0-2.8l-3.9-2.2Z"
                      />
                      <path
                        fill="#FFD1A6"
                        d="M13.1 12 3.6 21.7c.4.3 1 .3 1.7-.1l11.4-6.4L13.1 12Z"
                      />
                      <path
                        fill="#FFF3E8"
                        d="M16.7 8.4 5.3 2C4.6 1.6 4 1.7 3.6 2.3L13.1 12l3.6-3.6Z"
                      />
                    </svg>
                    <span className="text-left leading-tight">
                      <span className="block text-[10px] font-semibold text-orange-100">
                        Get It on
                      </span>
                      <span className="block text-sm font-extrabold">Google Play</span>
                    </span>
                    <span className="ml-1 text-sm font-bold" aria-hidden="true">
                      &rarr;
                    </span>
                  </a>

                  <a
                    href="#services"
                    className="inline-flex items-center gap-2 rounded-full border border-[#DCE6F7] bg-white px-6 py-3.5 text-sm font-bold text-[#0F172A] shadow-sm hover:border-[#0F3E8C]/40 hover:text-[#0F3E8C] transition-colors"
                  >
                    Explore 60+ Services
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>

                {/* Bottom Floating Stats Pill Bar */}
                <div className="mt-2 inline-flex flex-wrap items-center gap-6 rounded-2xl border border-white bg-white/90 px-6 py-3.5 shadow-md backdrop-blur-md">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EAF1FB] text-[#0F3E8C]">
                      <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                        <path d="M10 8a3 3 0 100-6 3 3 0 000 6zM3.465 14.493a1.23 1.23 0 00.41 1.412A9.957 9.957 0 0010 18c2.31 0 4.438-.784 6.131-2.1.43-.333.604-.903.408-1.41a7.002 7.002 0 00-13.074.003z" />
                      </svg>
                    </span>
                    <div>
                      <p className="font-mono text-sm font-extrabold text-[#0F172A]">10,000+</p>
                      <p className="text-[11px] font-medium text-[#64748B]">Jobs Completed</p>
                    </div>
                  </div>

                  <div className="h-7 w-px bg-[#E2E8F0] hidden sm:block" />

                  <div className="flex items-center gap-2.5">
                    <span className="text-lg text-[#FF6B00]">&#9733;</span>
                    <div>
                      <p className="font-mono text-sm font-extrabold text-[#0F172A]">
                        4.9 <span className="text-xs text-[#FF6B00]">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                      </p>
                      <p className="text-[11px] font-medium text-[#64748B]">App Rating</p>
                    </div>
                  </div>

                  <div className="h-7 w-px bg-[#E2E8F0] hidden sm:block" />

                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EAF1FB] text-[#0F3E8C]">
                      <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                        <path
                          fillRule="evenodd"
                          d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                    <div>
                      <p className="font-mono text-sm font-extrabold text-[#0F172A]">30 Days</p>
                      <p className="text-[11px] font-medium text-[#64748B]">Service Warranty</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Toolbox behind Transparent Phone Cutout (/home/hero-phone.png) */}
              <div className="lg:col-span-6 relative z-10 flex items-end justify-center lg:justify-end h-[420px] sm:h-[490px] lg:h-[540px] xl:h-[580px]">
                {/* Soft Blue Circle Behind Phone/Toolbox */}
                <div className="pointer-events-none absolute right-4 top-4 h-[25rem] w-[25rem] rounded-full bg-[#93C5FD]/35 hidden sm:block" />

                <div className="relative z-10 hidden sm:block w-48 lg:w-56 shrink-0 -mr-20 lg:-mr-24 mb-2">
                  <Image
                    src="/hero-toolbox.png"
                    alt="JoharFix Technician Toolbox"
                    width={300}
                    height={300}
                    className="h-auto w-full object-contain mix-blend-multiply drop-shadow-[0_18px_28px_rgba(8,37,89,0.28)]"
                    priority
                  />
                </div>
                <Image
                  src="/home/hero-phone-v2.png"
                  alt="JoharFix Mobile App Preview"
                  width={760}
                  height={1120}
                  className="relative z-20 h-full w-auto max-w-none object-contain drop-shadow-[0_28px_56px_rgba(8,37,89,0.3)] lg:-mr-4"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* 3. Live Service Ticker Strip */}
        <section className="overflow-hidden border-b border-[#E2E8F0] bg-[#EAF1FB] py-3.5">
          <div className="animate-marquee items-center gap-8 text-xs font-extrabold uppercase tracking-wider text-[#0F3E8C]">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
                <span>{item}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B00]" />
              </span>
            ))}
          </div>
        </section>

        {/* 4. Asymmetric Bento Grid — Services Catalog */}
        <section id="services" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-widest text-[#FF6B00]">
                60+ Standardized Services
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                Built for Every Repair, Upgrade &amp; Home Care Need
              </h2>
            </div>
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-full bg-[#0F3E8C] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#082559] transition-colors"
            >
              Browse All in App &rarr;
            </a>
          </div>

          <CatalogShowcase />
        </section>

        {/* 5. JoharFix vs Traditional Local Mechanic Comparison */}
        <section id="pricing-promise" className="border-y border-[#E2E8F0] bg-[#F8FAFC] py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-widest text-[#FF6B00]">
                The JoharFix Difference
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                Why Families Switch From Unverified Local Calls
              </h2>
            </div>

            <div className="mt-12 overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-sm">
              <div className="grid grid-cols-12 border-b border-[#E2E8F0] bg-[#082559] px-6 py-4 text-xs font-extrabold uppercase tracking-wider text-white">
                <div className="col-span-4">Standard</div>
                <div className="col-span-4 text-blue-200">Unverified Local</div>
                <div className="col-span-4 text-[#FF6B00]">JoharFix App</div>
              </div>
              <div className="divide-y divide-[#E2E8F0]">
                {COMPARISON_ROWS.map((row) => (
                  <div
                    key={row.feature}
                    className="grid grid-cols-1 gap-2 px-6 py-4 text-sm sm:grid-cols-12 sm:items-center"
                  >
                    <div className="sm:col-span-4 font-bold text-[#0F172A]">{row.feature}</div>
                    <div className="sm:col-span-4 text-xs sm:text-sm text-[#64748B]">
                      {row.local}
                    </div>
                    <div className="sm:col-span-4 flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0F3E8C]">
                      <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#FF6B00]" />
                      {row.joharfix}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. 4-Step Connected Timeline */}
        <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#FF6B00]">
              How It Works
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              From Tap to Fixed in Four Clear Steps
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((step) => (
              <div key={step.num} className="relative border-t-2 border-[#0F3E8C] pt-6">
                <span className="font-mono text-3xl font-extrabold text-[#0F3E8C]/25">
                  {step.num}
                </span>
                <h3 className="mt-2 text-lg font-extrabold text-[#0F172A]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 7. Safety & KYC Architecture Split */}
        <section id="why-joharfix" className="bg-[#082559] py-20 text-white">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-extrabold uppercase tracking-widest text-[#FF6B00]">
                Safety &amp; Verification
              </p>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Engineered for Complete Household Peace of Mind
              </h2>
              <p className="text-sm leading-relaxed text-blue-100/80 sm:text-base">
                Inviting a technician into your home or handing over your laptop requires trust.
                JoharFix enforces strict identity, OTP, and billing guardrails on every visit.
              </p>
              <div className="pt-2">
                <GooglePlayButton variant="light" />
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {SAFETY_STANDARDS.map((item) => (
                <div
                  key={item.code}
                  className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-xs"
                >
                  <p className="font-mono text-[11px] font-bold tracking-widest text-[#FF6B00]">
                    {item.code}
                  </p>
                  <h3 className="mt-3 text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-blue-100/75">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Johar Plus & Partner Program Split */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Johar Plus */}
            <div className="rounded-3xl bg-gradient-to-br from-[#FF6B00] to-[#E05A00] p-8 sm:p-10 text-white shadow-xl shadow-[#FF6B00]/15 flex flex-col justify-between">
              <div>
                <span className="inline-flex rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-wider">
                  Johar Plus Membership
                </span>
                <h3 className="mt-5 text-3xl font-extrabold">
                  Flat 10% Off Every Single Booking
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-orange-50">
                  Unlock member-only pricing, priority morning slots, and zero peak-hour surcharges
                  across all 60+ services in the JoharFix app.
                </p>
              </div>
              <div className="mt-8 flex items-center justify-between border-t border-white/20 pt-6">
                <span className="text-xs font-bold text-orange-100">
                  Activate inside the Android App
                </span>
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-white px-5 py-2.5 text-xs font-extrabold text-[#0F3E8C] hover:bg-[#EAF1FB] transition-colors"
                >
                  Unlock in App
                </a>
              </div>
            </div>

            {/* Partner Program */}
            <div className="rounded-3xl border border-[#E2E8F0] bg-[#EAF1FB] p-8 sm:p-10 text-[#0F172A] flex flex-col justify-between">
              <div>
                <span className="inline-flex rounded-full bg-[#0F3E8C] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                  JoharFix Partner Network
                </span>
                <h3 className="mt-5 text-3xl font-extrabold text-[#0F172A]">
                  Are You a Skilled Technician?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                  Join Ranchi &amp; Jamshedpur&apos;s fastest-growing service workforce. Get steady
                  daily bookings, transparent commissions, and fast wallet bank payouts.
                </p>
              </div>
              <div className="mt-8 flex items-center justify-between border-t border-[#0F3E8C]/15 pt-6">
                <span className="text-xs font-bold text-[#0F3E8C]">
                  Available on Google Play
                </span>
                <a
                  href={PARTNER_PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-[#0F3E8C] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#082559] transition-colors"
                >
                  Download Partner App
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 9. Ranchi & Jamshedpur Coverage */}
        <section id="coverage" className="border-y border-[#E2E8F0] bg-[#F8FAFC] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-widest text-[#0F3E8C]">
                Active Service Zones
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                Serving Homes &amp; Offices Across Ranchi &amp; Jamshedpur
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-[#E2E8F0] bg-white p-7">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-extrabold text-[#0F172A]">Ranchi</h3>
                  <span className="rounded-full bg-[#EAF1FB] px-3 py-1 text-xs font-bold text-[#0F3E8C]">
                    HQ &bull; 30–60 Min SLA
                  </span>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {RANCHI_ZONES.map((z) => (
                    <span
                      key={z}
                      className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#0F172A]"
                    >
                      {z}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-[#E2E8F0] bg-white p-7">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-extrabold text-[#0F172A]">Jamshedpur</h3>
                  <span className="rounded-full bg-[#FFF4EB] px-3 py-1 text-xs font-bold text-[#FF6B00]">
                    Active &bull; 30–60 Min SLA
                  </span>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {JAMSHEDPUR_ZONES.map((z) => (
                    <span
                      key={z}
                      className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#0F172A]"
                    >
                      {z}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 10. Dedicated Google Play Download Showcase */}
        <section id="download-app" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F3E8C] via-[#082559] to-[#082559] p-8 sm:p-14 text-white shadow-2xl shadow-[#082559]/20">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
                  Download the JoharFix App
                </span>
                <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
                  Your Home &amp; Tech Experts, One Tap Away.
                </h2>
                <p className="max-w-xl text-sm sm:text-base leading-relaxed text-blue-100/85">
                  Install the official JoharFix Android app from Google Play to browse fixed rate
                  cards, schedule visits, track technicians live, and get instant GST invoices.
                </p>
                <div className="flex flex-wrap items-center gap-5 pt-2">
                  <GooglePlayButton variant="light" />
                  <a
                    href={PARTNER_PLAY_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-5 py-4 text-xs sm:text-sm font-bold text-white hover:bg-white/20 transition-colors"
                  >
                    Partner App on Play Store &rarr;
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                {[
                  { label: "Booking Time", value: "30 Sec" },
                  { label: "Avg. Arrival", value: "45 Min" },
                  { label: "Member Savings", value: "10% Off" },
                  { label: "Service Warranty", value: "30 Days" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-xs"
                  >
                    <p className="font-mono text-2xl font-extrabold text-[#FF6B00]">{stat.value}</p>
                    <p className="mt-1 text-xs font-semibold text-blue-100">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 11. Testimonials & FAQ */}
        <section id="faq" className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-widest text-[#FF6B00]">
                Verified Reviews
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                Trusted by Households Across Jharkhand
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {TESTIMONIALS.map((t) => (
                <blockquote
                  key={t.name}
                  className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-7"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-[#FF6B00]">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                      <span className="rounded-full bg-[#EAF1FB] px-2.5 py-0.5 text-[11px] font-bold text-[#0F3E8C]">
                        {t.tag}
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-[#0F172A]">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                  <footer className="mt-6 border-t border-[#E2E8F0] pt-4">
                    <p className="text-sm font-bold text-[#0F172A]">{t.name}</p>
                    <p className="text-xs text-[#64748B]">{t.location}</p>
                  </footer>
                </blockquote>
              ))}
            </div>

            <div className="mx-auto mt-20 max-w-3xl">
              <h3 className="text-center text-2xl font-extrabold tracking-tight text-[#0F172A]">
                Frequently Asked Questions
              </h3>
              <div className="mt-8 space-y-3">
                {FAQS.map((item) => (
                  <details
                    key={item.q}
                    className="group rounded-2xl border border-[#E2E8F0] bg-white px-6 py-4 open:border-[#0F3E8C]/40 transition-colors"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-[#0F172A]">
                      <span>{item.q}</span>
                      <span className="text-xl font-normal text-[#FF6B00] transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-[#64748B]">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#082559] text-blue-100/80">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5 space-y-4">
              <Image
                src="/johar-logo.png"
                alt="JoharFix"
                width={140}
                height={42}
                className="h-9 w-auto object-contain brightness-0 invert"
              />
              <p className="max-w-sm text-sm leading-relaxed text-blue-100/75">
                Ranchi &amp; Jamshedpur&apos;s trusted doorstep home &amp; tech service platform.
                Certified AC engineers, laptop technicians, electricians, plumbers, cleaners, and
                salon professionals.
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">Explore</h4>
              <ul className="space-y-2 text-sm text-blue-100/75">
                <li>
                  <a href="#services" className="hover:text-[#FF6B00] transition-colors">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#pricing-promise" className="hover:text-[#FF6B00] transition-colors">
                    Why JoharFix
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="hover:text-[#FF6B00] transition-colors">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#coverage" className="hover:text-[#FF6B00] transition-colors">
                    Service Zones
                  </a>
                </li>
                <li>
                  <a
                    href={PARTNER_PLAY_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FF6B00] transition-colors"
                  >
                    Partner App
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                Support &amp; App
              </h4>
              <ul className="space-y-2 text-sm text-blue-100/75">
                <li>
                  <a href="tel:+917004585468" className="hover:text-white transition-colors">
                    Phone: +91 70045 85468
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:support@joharfix.com"
                    className="hover:text-white transition-colors"
                  >
                    Email: support@joharfix.com
                  </a>
                </li>
                <li>HQ: Ranchi, Jharkhand</li>
              </ul>
              <div className="pt-2">
                <GooglePlayButton variant="light" />
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-8 text-xs text-blue-100/60 sm:flex-row">
            <p>&copy; 2026 JoharFix Solutions Pvt. Ltd. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-5">
              <Link href="/privacy-policy" className="hover:text-[#FF6B00] transition-colors">
                Privacy Policy
              </Link>
              <Link
                href="/terms-and-conditions"
                className="hover:text-[#FF6B00] transition-colors"
              >
                Terms &amp; Conditions
              </Link>
              <Link href="/refund-policy" className="hover:text-[#FF6B00] transition-colors">
                Refund Policy
              </Link>
              <Link
                href="/cancellation-policy"
                className="hover:text-[#FF6B00] transition-colors"
              >
                Cancellation Policy
              </Link>
              <Link href="/delete-account" className="hover:text-[#FF6B00] transition-colors">
                Delete Account
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
