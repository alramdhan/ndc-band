import { motion } from 'motion/react';
import { CalendarDays, FileDown, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import HERO_BANNER_IMAGE from '../assets/images/Hero_banner_j3h588j3h588j3h5_23eed46a.jpeg';
import { BAND_METRICS } from '../data/bandData';
import type { ActivePage } from './Navbar';

interface HeroSectionProps {
  onNavigatePage: (page: ActivePage, sectionId?: string) => void;
  onDownloadPdf: () => void;
}

export function HeroSection({ onNavigatePage, onDownloadPdf }: HeroSectionProps) {
  const [bannerError, setBannerError] = useState(false);

  return (
    <section
      id="top"
      className="relative flex min-h-[680px] w-full flex-col justify-end overflow-hidden border-b border-white/10 lg:min-h-[calc(100svh)]"
    >
      {/* Fullscreen Background Banner Image */}
      <div className="absolute inset-0 bg-[#07090E]">
        {!bannerError ? (
          <img
            src={HERO_BANNER_IMAGE}
            alt="Banner Resmi NDC Band bersama enam personel di panggung hutan pinus"
            referrerPolicy="no-referrer"
            onError={() => setBannerError(true)}
            className="h-full w-full object-cover object-[center_55%]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-amber-950/40 p-8 text-center">
            <p className="font-display text-3xl font-bold text-amber-300">NDC BAND</p>
            <p className="mt-2 text-sm text-slate-300">Banner Resmi Tur Cahaya Pinus 2026</p>
          </div>
        )}

        {/* Transparent Gradient Scrim & Depth Shadow for Readable Overlaid Copy */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07090E] via-[#07090E]/45 via-45% to-[#07090E]/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#07090E]/65 via-[#07090E]/35 to-transparent"
        />
      </div>

      {/* Overlaid Hero Information & Actions */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-56 pb-8 sm:pt-64 lg:pt-72 lg:pb-10">
        {/* <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="grid gap-6 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-amber-300 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
              Kolektif Musik Indie-Pop · Akustik &amp; Elektronik Modern
            </p>
            <h1 className="mt-2 font-display text-[clamp(2rem,3.8vw,3.4rem)] font-bold leading-[1.08] tracking-tight text-slate-50 drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]">
              Harmoni Akustik Hangat dalam Balutan Tata Suara Futuristik
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-base">
              NDC Band menghadirkan pengalaman pertunjukan langsung untuk festival, panggung konser,
              hingga sesi akustik intim di cafe dan ruang kreatif seluruh Indonesia.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
            <button
              type="button"
              onClick={() => onNavigatePage('home', 'kontak')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-xs font-semibold text-slate-950 shadow-lg shadow-black/40 transition-all duration-150 hover:bg-amber-300 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 sm:text-sm"
            >
              <CalendarDays className="h-4 w-4" />
              Undang Manggung
            </button>

            <button
              type="button"
              onClick={onDownloadPdf}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/20 bg-[#0B101B]/85 px-4 py-3 text-xs font-medium text-slate-100 shadow-lg shadow-black/40 backdrop-blur-md transition-colors hover:border-amber-400/60 hover:text-amber-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 sm:text-sm"
            >
              <FileDown className="h-4 w-4 text-amber-300" />
              Unduh Profil PDF
            </button>

            <button
              type="button"
              onClick={() => onNavigatePage('merchandise')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/20 bg-[#0B101B]/75 px-4 py-3 text-xs font-medium text-slate-100 shadow-lg shadow-black/40 backdrop-blur-md transition-colors hover:border-white/40 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 sm:text-sm"
            >
              <ShoppingBag className="h-4 w-4" />
              Merchandise Resmi
            </button>
          </div>
        </motion.div> */}

        {/* Full-Width 4-Column Quantitative Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 grid grid-cols-2 gap-4 border-t border-white/15 pt-5 lg:grid-cols-4"
        >
          {BAND_METRICS.map((metric) => (
            <div key={metric.label} className="px-1">
              <p className="text-xs text-slate-300 drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]">
                {metric.label}
              </p>
              <p className="mt-1 font-display text-lg font-semibold text-slate-50 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] tabular-nums sm:text-xl">
                {metric.value}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
