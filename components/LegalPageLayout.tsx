import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

const LEGAL_LINKS = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
  { href: "/refund-policy", label: "Refund Policy" },
  { href: "/cancellation-policy", label: "Cancellation Policy" },
  { href: "/delete-account", label: "Delete Account" },
];

export function LegalPageLayout({
  title,
  activeHref,
  children,
}: {
  title: string;
  activeHref: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F172A] antialiased">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/johar-logo.png"
              alt="JoharFix"
              width={140}
              height={42}
              className="h-9 w-auto object-contain"
              priority
            />
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 text-xs font-bold text-[#0F3E8C] hover:border-[#0F3E8C]/40 transition-colors"
          >
            &larr; Back to Home
          </Link>
        </div>
      </header>

      {/* Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F3E8C] to-[#082559] py-14 text-center text-white">
        <div className="mx-auto max-w-4xl px-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#FF6B00]">
            LEGAL &amp; POLICIES
          </span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
          <p className="mt-2 text-xs text-blue-100/80">Last updated: August 2026</p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {LEGAL_LINKS.map((item) => {
              const active = item.href === activeHref;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                    active
                      ? "bg-[#FF6B00] text-white"
                      : "bg-white/10 text-blue-100 hover:bg-white/20"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Content */}
      <main className="flex-1 bg-white py-14">
        <div className="mx-auto max-w-4xl px-4 text-sm leading-relaxed text-slate-700 sm:text-base">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#082559] py-8 text-xs text-blue-100/75">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <p>&copy; 2026 JoharFix Solutions Pvt. Ltd. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            {LEGAL_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-[#FF6B00] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
