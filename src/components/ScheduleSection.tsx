import { motion } from 'motion/react';
import { Calendar, CheckCircle2, MapPin, Search, Ticket, X } from 'lucide-react';
import { useState } from 'react';
import { GIG_SCHEDULE, type GigCategory, type GigItem } from '../data/bandData';
import { filterGigs, formatRupiah } from '../utils/bandLogic';

const GIG_CATEGORIES: GigCategory[] = ['Semua', 'Festival', 'Cafe & Lounge', 'Konser'];

export function ScheduleSection() {
  const [selectedCategory, setSelectedCategory] = useState<GigCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeGig, setActiveGig] = useState<GigItem | null>(null);
  const [reservedIds, setReservedIds] = useState<string[]>([]);

  const filteredGigs = filterGigs(GIG_SCHEDULE, selectedCategory, searchQuery);

  const handleReserveToggle = (gigId: string) => {
    setReservedIds((prev) =>
      prev.includes(gigId) ? prev.filter((id) => id !== gigId) : [...prev, gigId]
    );
  };

  return (
    <section id="jadwal" className="border-t border-white/10 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium text-amber-300">02. Jadwal Pertunjukan</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50">
              Jadwal Manggung &amp; Tur Terdekat
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-300">
              Pantau jadwal panggung festival, konser tunggal, hingga sesi akustik akhir pekan di
              berbagai kota.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <label htmlFor="gig-search" className="sr-only">
                Cari kota atau venue
              </label>
              <input
                id="gig-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari kota atau venue..."
                className="w-full sm:w-56 rounded-lg border border-white/10 bg-[#0E1420] py-2 pl-9 pr-3 text-xs text-slate-100 placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div
              role="tablist"
              aria-label="Filter kategori jadwal manggung"
              className="flex flex-wrap items-center gap-1 rounded-lg border border-white/10 bg-[#0E1420] p-1"
            >
              {GIG_CATEGORIES.map((category) => (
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
        </div>

        {/* Schedule Rows */}
        <div className="mt-8 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#0B101A]">
          {filteredGigs.length === 0 ? (
            <div className="p-10 text-center">
              <p className="text-sm font-medium text-slate-200">
                Belum ada jadwal manggung yang sesuai dengan pencarian Anda.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('Semua');
                  setSearchQuery('');
                }}
                className="mt-3 cursor-pointer text-xs font-semibold text-amber-300 hover:text-amber-200"
              >
                Tampilkan Semua Jadwal
              </button>
            </div>
          ) : (
            filteredGigs.map((gig, idx) => {
              const isReserved = reservedIds.includes(gig.id);
              const isSoldOut = gig.ticketStatus === 'Terjual Habis';

              return (
                <motion.div
                  key={gig.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="grid gap-4 p-5 transition-colors hover:bg-white/[0.025] md:grid-cols-12 md:items-center"
                >
                  {/* Date & Time */}
                  <div className="md:col-span-3">
                    <p className="font-mono text-sm font-semibold text-amber-300 tabular-nums">
                      {gig.dateLabel}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-slate-400 tabular-nums">
                      {gig.timeLabel} <span aria-hidden="true">·</span> {gig.category}
                    </p>
                  </div>

                  {/* Title & Venue */}
                  <div className="md:col-span-5">
                    <h3 className="font-display text-base font-semibold text-slate-50">
                      {gig.title}
                    </h3>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-300">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <span>
                        {gig.venue}, {gig.city}
                      </span>
                    </p>
                  </div>

                  {/* Ticket Status & Price */}
                  <div className="md:col-span-2">
                    <p
                      className={`text-xs font-medium ${
                        isSoldOut
                          ? 'text-slate-400'
                          : gig.ticketStatus === 'Hampir Habis'
                          ? 'text-amber-300'
                          : 'text-emerald-300'
                      }`}
                    >
                      {gig.ticketStatus}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-slate-300 tabular-nums">
                      {formatRupiah(gig.priceIdr)}
                    </p>
                  </div>

                  {/* Action */}
                  <div className="flex items-center md:col-span-2 md:justify-end">
                    <button
                      type="button"
                      onClick={() => setActiveGig(gig)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-100 transition-colors hover:border-amber-400/60 hover:text-amber-200 whitespace-nowrap shrink-0"
                    >
                      <Ticket className="h-3.5 w-3.5 text-amber-300" />
                      {isReserved ? 'Tersimpan' : 'Detail Acara'}
                    </button>
                  </div>
                </motion.div>
              );
            })
          )}
        </div>
      </div>

      {/* Gig Detail & RSVP Modal */}
      {activeGig && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gig-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#0E1420] p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-amber-300">
                  {activeGig.category} <span aria-hidden="true">·</span> {activeGig.city}
                </p>
                <h3
                  id="gig-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-slate-50"
                >
                  {activeGig.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveGig(null)}
                aria-label="Tutup detail acara"
                className="cursor-pointer rounded-lg border border-white/10 p-2 text-slate-300 hover:border-white/25 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-3 border-t border-b border-white/10 py-4 text-sm text-slate-300">
              <div className="flex items-center gap-2.5">
                <Calendar className="h-4 w-4 text-amber-300" />
                <span className="font-mono tabular-nums">
                  {activeGig.dateLabel} — {activeGig.timeLabel}
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                <span>
                  {activeGig.venue} — {activeGig.address}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-slate-400">{activeGig.setlistNote}</p>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs text-slate-400">Tiket &amp; Status</p>
                <p className="font-mono text-base font-semibold text-slate-50 tabular-nums">
                  {formatRupiah(activeGig.priceIdr)} · {activeGig.ticketStatus}
                </p>
              </div>

              {activeGig.ticketStatus !== 'Terjual Habis' ? (
                <button
                  type="button"
                  onClick={() => handleReserveToggle(activeGig.id)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    reservedIds.includes(activeGig.id)
                      ? 'border border-emerald-400/40 bg-emerald-400/15 text-emerald-200'
                      : 'bg-amber-400 text-slate-950 hover:bg-amber-300'
                  }`}
                >
                  {reservedIds.includes(activeGig.id) ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" />
                      Pengingat &amp; RSVP Tercatat
                    </>
                  ) : (
                    'Catat Minat Hadir'
                  )}
                </button>
              ) : (
                <span className="text-xs font-medium text-slate-400">
                  Tiket sudah terjual habis
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
