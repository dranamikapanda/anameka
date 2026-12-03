"use client";
import Link from "next/link";
import { MessageCircle, Sparkles, ArrowRight, GraduationCap, Compass } from "lucide-react";
import { waLink } from "@/lib/env";
import { track } from "@/lib/analytics";

/** Modern Luxury Hero showcasing both Dr. Anameka S Panda & VSGI (Vedanta Siksha Gurukul International) */
export function HeroText({ headline, sub }: { headline: string; sub: string }) {
  const lines = headline.split(/(?<=\.)\s+/);

  return (
    <div className="w-full max-w-full overflow-hidden">
      {/* Dual-Brand Luxury Badge */}
      <div
        style={{ animationDelay: "100ms" }}
        className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-gold/45 bg-gold/15 px-3 py-1.5 sm:px-4 sm:py-1.5 text-[11px] sm:text-xs font-semibold tracking-wide text-gold-light backdrop-blur-md animate-[rise_.8s_cubic-bezier(.2,.7,.2,1)_both] mb-4 sm:mb-5 max-w-full"
      >
        <Sparkles className="h-3.5 w-3.5 shrink-0 text-gold-light animate-pulse" />
        <span className="truncate">
          Dr. Anameka S Panda • VSGI (Vedanta Siksha Gurukul International)
        </span>
      </div>

      {/* Main Title */}
      <h1 className="text-ivory font-display tracking-tight text-[1.85rem] xs:text-3xl sm:text-4xl md:text-5xl lg:text-[3.2rem] xl:text-[3.65rem] leading-[1.12] break-words">
        {lines.map((l, i) => (
          <span
            key={l}
            style={{ animationDelay: `${i * 120 + 150}ms` }}
            className={`block animate-[settle_1.1s_cubic-bezier(.2,.7,.2,1)_both] ${
              i === 1 ? "text-gold-gradient font-normal italic py-0.5" : ""
            }`}
          >
            {l}
          </span>
        ))}
      </h1>

      {/* Subheading */}
      <p
        style={{ animationDelay: "420ms" }}
        className="mt-4 sm:mt-5 max-w-xl animate-[rise_.9s_cubic-bezier(.2,.7,.2,1)_both] text-sm sm:text-base lg:text-[1.05rem] leading-relaxed text-ivory/85 font-normal"
      >
        {sub}
      </p>

      {/* Dual Identity Showcase Cards (Personal Practice + VSGI Academy) */}
      <div
        style={{ animationDelay: "520ms" }}
        className="mt-5 grid gap-3 sm:grid-cols-2 max-w-xl animate-[rise_.9s_cubic-bezier(.2,.7,.2,1)_both]"
      >
        <Link
          href="/services"
          className="group flex items-start gap-3 rounded-2xl border border-gold/30 bg-white/5 p-3.5 backdrop-blur-md transition-all hover:border-gold hover:bg-gold/10"
        >
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gold/15 text-gold-light">
            <Compass className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-gold-light uppercase tracking-wider">
              Dr. Anameka Consultations
            </p>
            <p className="mt-0.5 text-xs text-ivory/80 leading-snug">
              1-on-1 Astrology, Vastu, Graphology &amp; Energy Healing
            </p>
          </div>
        </Link>

        <Link
          href="/gurukul"
          className="group flex items-start gap-3 rounded-2xl border border-gold/30 bg-white/5 p-3.5 backdrop-blur-md transition-all hover:border-gold hover:bg-gold/10"
        >
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gold/15 text-gold-light">
            <GraduationCap className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-gold-light uppercase tracking-wider">
              VSGI · Vedanta Siksha Gurukul
            </p>
            <p className="mt-0.5 text-xs text-ivory/80 leading-snug">
              Vedic Sciences Academy for Teachers, Coaches &amp; Students →
            </p>
          </div>
        </Link>
      </div>

      {/* Action Buttons */}
      <div
        style={{ animationDelay: "620ms" }}
        className="mt-6 sm:mt-7 flex animate-[rise_.9s_cubic-bezier(.2,.7,.2,1)_both] flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-3.5"
      >
        <Link href="/book-consultation" className="btn-gold group justify-center text-center shadow-md">
          <span>Book a consultation</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>

        {/* WhatsApp Instant CTA */}
        <a
          href={waLink("Namaste Dr. Anameka, I visited anamekavsgi.com and would like to inquire about a consultation or VSGI courses.")}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("whatsapp_click", { location: "hero" })}
          className="btn-whatsapp group justify-center text-center shadow-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
          </span>
          <MessageCircle className="h-4 w-4 fill-current" />
          <span>Chat on WhatsApp</span>
        </a>

        <Link
          href="/gurukul"
          className="inline-flex items-center justify-center gap-1.5 py-2 px-3 text-xs sm:text-sm font-medium text-gold-light/95 hover:text-ivory transition-colors text-center"
        >
          <span>Explore Gurukul</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
