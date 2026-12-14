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
      className="relative flex w-full flex-col justify-end overflow-hidden border-b border-white/10 bg-[#07090E] md:min-h-[620px] lg:min-h-[100svh]"
    >
      {/* Responsive Banner: uncropped 16:9 on mobile so all members are visible; fullscreen background on tablet & laptop */}
      <div className="relative w-full pt-16 md:pt-0 md:absolute md:inset-0">
        <div className="relative aspect-video w-full overflow-hidden md:aspect-auto md:h-full md:w-full">
          {!bannerError ? (
            <img
              src={HERO_BANNER_IMAGE}
              alt="Banner Resmi NDC Band bersama enam personel di panggung hutan pinus"
              referrerPolicy="no-referrer"
              onError={() => setBannerError(true)}
              className="h-full w-full object-cover object-center md:object-[center_22%]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-amber-950/40 p-8 text-center">
              <p className="font-display text-3xl font-bold text-amber-300">NDC BAND</p>
              <p className="mt-2 text-sm text-slate-300">Banner Resmi Tur Cahaya Pinus 2026</p>
            </div>
          )}

          {/* Mobile edge blend + Tablet/Laptop Fullscreen Transparent Gradient Scrim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07090E] via-transparent to-[#07090E]/35 md:via-[#07090E]/55 md:via-30% md:to-[#07090E]/15"
          />
        </div>
      </div>

      {/* Hero Actions & Metrics (Below banner on mobile, bottom-anchored over gradient on tablet/laptop) */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-5 pb-10 md:pt-72 lg:pt-80 lg:pb-10">
        <h1 className="sr-only">NDC BAND — Profil Resmi Band Musik</h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-center gap-3 md:justify-start"
        >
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
        </motion.div>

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