"use client";

import { useEffect, useState } from "react";
import {
  fetchCategories,
  fetchFeaturedServices,
  fetchServicesByCategory,
  type ApiCategory,
  type ApiService,
} from "@/lib/apiClient";

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.anilkumar1212.joharfix";

function ServiceImage({
  src,
  fallbackSrc,
  alt,
}: {
  src: string;
  fallbackSrc?: string;
  alt: string;
}) {
  const [imgSrc, setImgSrc] = useState(src || fallbackSrc || "/johar-logo.png");
  const [isLogoFallback, setIsLogoFallback] = useState(!src && !fallbackSrc);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={imgSrc}
      alt={alt}
      onError={() => {
        if (fallbackSrc && imgSrc !== fallbackSrc) {
          setImgSrc(fallbackSrc);
        } else if (imgSrc !== "/johar-logo.png") {
          setImgSrc("/johar-logo.png");
          setIsLogoFallback(true);
        }
      }}
      className={
        isLogoFallback
          ? "h-full w-full object-contain p-8 opacity-80"
          : "h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
      }
    />
  );
}

export function CatalogShowcase() {
  const [categories, setCategories] = useState<ApiCategory[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | "featured">("featured");
  const [services, setServices] = useState<ApiService[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [loadingServices, setLoadingServices] = useState(true);
  const [error, setError] = useState<string | null>(null);

  function handleSelectCategory(nextId: number | "featured") {
    if (nextId === selectedCategoryId) return;
    setSelectedCategoryId(nextId);
    setLoadingServices(true);
    setError(null);
  }

  useEffect(() => {
    let active = true;
    fetchCategories()
      .then((cats) => {
        if (!active) return;
        setCategories(cats);
      })
      .catch(() => {
        if (!active) return;
        setError("Unable to load categories right now.");
      })
      .finally(() => {
        if (active) setLoadingCategories(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    const request =
      selectedCategoryId === "featured"
        ? fetchFeaturedServices()
        : fetchServicesByCategory(selectedCategoryId);

    request
      .then((items) => {
        if (!active) return;
        setServices(items);
      })
      .catch(() => {
        if (!active) return;
        setError("Unable to load services right now.");
      })
      .finally(() => {
        if (active) setLoadingServices(false);
      });

    return () => {
      active = false;
    };
  }, [selectedCategoryId]);

  return (
    <div className="mt-10 space-y-8">
      {/* Category Selector Pills */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => handleSelectCategory("featured")}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
            selectedCategoryId === "featured"
              ? "bg-[#0F3E8C] text-white shadow-md shadow-[#0F3E8C]/20"
              : "border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:border-[#0F3E8C]/40"
          }`}
        >
          Featured Services
        </button>

        {loadingCategories
          ? Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="h-9 w-28 animate-pulse rounded-full bg-[#EAF1FB]"
              />
            ))
          : categories.map((cat) => {
              const active = selectedCategoryId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                    active
                      ? "bg-[#0F3E8C] text-white shadow-md shadow-[#0F3E8C]/20"
                      : "border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:border-[#0F3E8C]/40"
                  }`}
                >
                  {cat.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="h-5 w-5 rounded-full object-cover"
                    />
                  )}
                  <span>{cat.name}</span>
                </button>
              );
            })}
      </div>

      {/* Error State */}
      {error && (
        <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 text-center sm:flex-row sm:text-left">
          <p className="text-sm font-semibold text-[#64748B]">{error}</p>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-[#FF6B00] px-4 py-2 text-xs font-bold text-white hover:bg-[#E05A00] transition-colors"
          >
            Open JoharFix App
          </a>
        </div>
      )}

      {/* Services Grid */}
      {loadingServices ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="h-72 animate-pulse rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC]"
            />
          ))}
        </div>
      ) : services.length === 0 ? (
        <div className="rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-10 text-center">
          <p className="text-sm font-bold text-[#0F172A]">
            No services listed in this category yet.
          </p>
          <p className="mt-1 text-xs text-[#64748B]">
            Explore all live categories directly in the JoharFix Android app.
          </p>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex rounded-xl bg-[#FF6B00] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#E05A00] transition-colors"
          >
            Download on Google Play
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((svc) => (
            <article
              key={svc.id}
              className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white transition-all hover:-translate-y-0.5 hover:border-[#0F3E8C]/40 hover:shadow-lg hover:shadow-[#0F3E8C]/5"
            >
              <div>
                <div className="relative h-44 w-full overflow-hidden bg-[#EAF1FB]">
                  <ServiceImage
                    key={`${svc.id}-${svc.image}`}
                    src={svc.image}
                    fallbackSrc={
                      svc.category?.image ||
                      categories.find((c) => c.id === svc.category_id)?.image
                    }
                    alt={svc.name}
                  />
                  <div className="absolute left-3 top-3 flex items-center gap-1.5">
                    {svc.is_bestseller && (
                      <span className="rounded-full bg-[#FF6B00] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                        Bestseller
                      </span>
                    )}
                    {svc.duration && (
                      <span className="rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-bold text-[#0F172A]">
                        {svc.duration}
                      </span>
                    )}
                  </div>
                  <span className="absolute right-3 top-3 rounded-full bg-[#082559]/90 px-2.5 py-0.5 font-mono text-[11px] font-bold text-white">
                    {Number(svc.rating || 5).toFixed(1)} ★
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-extrabold text-[#0F172A] group-hover:text-[#0F3E8C] transition-colors">
                    {svc.name}
                  </h3>
                  {svc.description && (
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#64748B]">
                      {svc.description}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#E2E8F0] px-6 py-4">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-lg font-extrabold text-[#0F172A]">
                    ₹{Number(svc.base_price).toLocaleString("en-IN")}
                  </span>
                  {svc.original_price !== null &&
                    Number(svc.original_price) > Number(svc.base_price) && (
                      <span className="font-mono text-xs text-[#64748B] line-through">
                        ₹{Number(svc.original_price).toLocaleString("en-IN")}
                      </span>
                    )}
                </div>
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-[#FF6B00] px-4 py-2 text-xs font-bold text-white hover:bg-[#E05A00] transition-colors"
                >
                  Book in App &rarr;
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
