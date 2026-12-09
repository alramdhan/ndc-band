import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
} from '../data/bandData';
import { filterGallery } from '../utils/bandLogic';
import { getAssetUrl } from '../utils/utils';

const GALLERY_CATEGORIES: GalleryCategory[] = ['Semua', 'Panggung', 'Cafe', 'Studio'];

function GalleryIllustration({ type }: { type: 'stage-blueprint' | 'tour-setlist' }) {
  if (type === 'stage-blueprint') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#0B111C] p-6">
        <div className="flex items-center justify-between text-[11px] font-mono text-amber-300">
          <span>SKEMA PANGGUNG 6 PERSONEL</span>
          <span>24-CH IEM</span>
        </div>
        <svg
          viewBox="0 0 320 170"
          className="my-2 h-40 w-full"
          aria-label="Diagram tata letak panggung NDC Band"
        >
          <rect
            x="16"
            y="14"
            width="288"
            height="142"
            rx="10"
            fill="none"
            stroke="rgba(245,158,11,0.35)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <rect x="128" y="24" width="64" height="30" rx="6" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.25)" />
          <text x="160" y="43" textAnchor="middle" fill="#cbd5e1" fontSize="9" fontFamily="monospace">
            DRUM HYBRID
          </text>
          <circle cx="72" cy="96" r="18" fill="rgba(245,158,11,0.12)" stroke="#fbbf24" strokeWidth="1.2" />
          <text x="72" y="99" textAnchor="middle" fill="#fde68a" fontSize="8" fontFamily="monospace">
            GITAR
          </text>
          <circle cx="160" cy="108" r="20" fill="rgba(245,158,11,0.18)" stroke="#fbbf24" strokeWidth="1.5" />
          <text x="160" y="111" textAnchor="middle" fill="#fef3c7" fontSize="8" fontFamily="monospace">
            VOKAL
          </text>
          <circle cx="248" cy="96" r="18" fill="rgba(245,158,11,0.12)" stroke="#fbbf24" strokeWidth="1.2" />
          <text x="248" y="99" textAnchor="middle" fill="#fde68a" fontSize="8" fontFamily="monospace">
            BASS
          </text>
        </svg>
        <p className="font-mono text-[11px] text-slate-400">
          Resolusi Teknis · Format Festival &amp; Konser
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#0E131D] p-6">
      <div className="flex items-center justify-between text-[11px] font-mono text-amber-300">
        <span>ARSIP SETLIST RESMI</span>
        <span>DURASI 60 MIN</span>
      </div>
      <ol className="my-3 space-y-2 font-mono text-xs text-slate-200 tabular-nums">
        <li className="flex justify-between border-b border-white/10 pb-1">
          <span>01. Intro Cahaya Pinus</span>
          <span className="text-slate-400">03:45</span>
        </li>
        <li className="flex justify-between border-b border-white/10 pb-1">
          <span>02. Senja di Hutan Pinus</span>
          <span className="text-slate-400">04:18</span>
        </li>
        <li className="flex justify-between border-b border-white/10 pb-1">
          <span>03. Frekuensi Tengah Malam</span>
          <span className="text-slate-400">04:02</span>
        </li>
        <li className="flex justify-between">
          <span>04. Langkah Menuju Panggung</span>
          <span className="text-slate-400">04:30</span>
        </li>
      </ol>
      <p className="font-mono text-[11px] text-slate-400">
        Susunan Lagu Utama Tur Desember 2026
      </p>
    </div>
  );
}

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('Semua');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleItems = filterGallery(GALLERY_ITEMS, selectedCategory);

  useEffect(() => {
    if (!lightboxItem) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      } else if (e.key === 'ArrowRight') {
        const idx = visibleItems.findIndex((i) => i.id === lightboxItem.id);
        if (idx >= 0) setLightboxItem(visibleItems[(idx + 1) % visibleItems.length]);
      } else if (e.key === 'ArrowLeft') {
        const idx = visibleItems.findIndex((i) => i.id === lightboxItem.id);
        if (idx >= 0) {
          setLightboxItem(
            visibleItems[(idx - 1 + visibleItems.length) % visibleItems.length]
          );
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxItem, visibleItems]);

  const navigateLightbox = (direction: 1 | -1) => {
    if (!lightboxItem) return;
    const idx = visibleItems.findIndex((i) => i.id === lightboxItem.id);
    if (idx < 0) return;
    const nextIdx = (idx + direction + visibleItems.length) % visibleItems.length;
    setLightboxItem(visibleItems[nextIdx]);
  };

  return (
    <section id="galeri" className="border-t border-white/10 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-amber-300">03. Dokumentasi Visual</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50">
              Galeri Foto Panggung &amp; Studio
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-300">
              Rekam jejak visual dari panggung festival terbuka, sesi akustik cafe, hingga proses
              produksi rekaman di studio.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori galeri foto"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-white/10 bg-[#0E1420] p-1 self-start"
          >
            {GALLERY_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedCategory === category
                    ? 'bg-amber-400 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Bento Gallery Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item, idx) => {
            const isWide = item.aspect === 'wide';
            const imgBroken = failedImages[item.id];

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className={`group overflow-hidden rounded-2xl border border-white/10 bg-[#0D121D] ${
                  isWide ? 'md:col-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  aria-label={`Lihat foto ${item.title} ukuran penuh`}
                  className="relative block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  <div className={`${isWide ? 'aspect-video' : 'aspect-[4/3]'} w-full overflow-hidden bg-slate-900`}>
                    {item.imageSrc && !imgBroken ? (
                      <img
                        src={getAssetUrl(item.imageSrc)}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : item.illustrationType ? (
                      <GalleryIllustration type={item.illustrationType} />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-slate-900 p-6 text-center text-sm text-slate-300">
                        {item.title}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-4 border-t border-white/10 p-5">
                    <div className="min-w-0">
                      <h3 className="truncate font-display text-base font-semibold text-slate-50">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-400">
                        {item.category} <span aria-hidden="true">·</span> {item.location}{' '}
                        <span aria-hidden="true">·</span> {item.dateLabel}
                      </p>
                    </div>
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-slate-900 text-slate-300 transition-colors group-hover:border-amber-400/50 group-hover:text-amber-300">
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Viewer */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
        >
          <div className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#0A0E17]">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div>
                <h3 id="lightbox-title" className="font-display text-lg font-semibold text-slate-50">
                  {lightboxItem.title}
                </h3>
                <p className="text-xs text-slate-400">
                  {lightboxItem.location} <span aria-hidden="true">·</span> {lightboxItem.dateLabel}{' '}
                  <span aria-hidden="true">·</span> Foto oleh {lightboxItem.photographer}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Tutup tampilan foto penuh"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-amber-400/50 hover:text-white"
              >
                <X className="h-4 w-4" />
                Tutup
              </button>
            </div>

            <div className="aspect-video w-full bg-black">
              {lightboxItem.imageSrc && !failedImages[lightboxItem.id] ? (
                <img
                  src={lightboxItem.imageSrc}
                  alt={lightboxItem.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                />
              ) : lightboxItem.illustrationType ? (
                <GalleryIllustration type={lightboxItem.illustrationType} />
              ) : null}
            </div>

            <div className="flex flex-col gap-4 border-t border-white/10 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-relaxed text-slate-300">{lightboxItem.description}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => navigateLightbox(-1)}
                  aria-label="Foto sebelumnya"
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/15 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-amber-400/50"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Sebelumnya
                </button>
                <button
                  type="button"
                  onClick={() => navigateLightbox(1)}
                  aria-label="Foto berikutnya"
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/15 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-amber-400/50"
                >
                  Berikutnya
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
