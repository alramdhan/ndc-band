import { motion } from 'motion/react';
import { CheckCircle2, FileDown, Mail, Send } from 'lucide-react';
import { useState } from 'react';
import {
  type BookingFormInput,
  type ValidationErrors,
  validateBookingForm,
} from '../utils/bandLogic';

interface BookingContactSectionProps {
  onDownloadPdf: () => void;
}

interface SubmittedInquiry extends BookingFormInput {
  refCode: string;
  submittedAt: string;
}

export function BookingContactSection({ onDownloadPdf }: BookingContactSectionProps) {
  const [form, setForm] = useState<BookingFormInput>({
    picName: '',
    contact: '',
    venueName: '',
    eventType: 'Cafe & Lounge Live',
    eventDate: '',
    cityAndNotes: '',
  });
  const [errors, setErrors] = useState<ValidationErrors<BookingFormInput>>({});
  const [submittedList, setSubmittedList] = useState<SubmittedInquiry[]>([]);
  const [latestSubmission, setLatestSubmission] = useState<SubmittedInquiry | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateBookingForm(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const entry: SubmittedInquiry = {
      ...form,
      refCode: `BK-${String(Math.floor(10000 + Math.random() * 90000))}`,
      submittedAt: new Date().toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    setLatestSubmission(entry);
    setSubmittedList((prev) => [entry, ...prev]);
    setForm({
      picName: '',
      contact: '',
      venueName: '',
      eventType: 'Cafe & Lounge Live',
      eventDate: '',
      cityAndNotes: '',
    });
  };

  return (
    <section id="kontak" className="border-t border-white/10 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Column: Collaboration Info + PDF Download */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-medium text-amber-300">05. Kerjasama &amp; Booking</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50">
              Undang NDC Band untuk Acara atau Cafe Anda
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Kami terbuka untuk kolaborasi penampilan musik di cafe, lounge, festival musik, acara
              kampus, peluncuran produk, maupun pesta privat dengan pilihan format Full Band (6
              personel) atau Akustik Kuartet.
            </p>

            <div className="mt-6 space-y-3 border-t border-white/10 pt-6 text-xs text-slate-300">
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-amber-300" />
                <span>booking@ndcband.id · WhatsApp Manajemen: +62 812-9000-2026</span>
              </div>
              <p className="text-slate-400">
                Estimasi respons jadwal &amp; penawaran maksimal 1x24 jam kerja.
              </p>
            </div>

            <div className="mt-6 rounded-xl border border-white/10 bg-[#0D121D] p-5">
              <p className="text-xs font-semibold text-slate-100">
                Butuh Dokumen Profil &amp; Technical Rider Band?
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Unduh berkas PDF resmi untuk keperluan pengajuan proposal ke pihak venue atau
                sponsor acara.
              </p>
              <button
                type="button"
                onClick={onDownloadPdf}
                className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-amber-400/40 bg-amber-400/10 px-4 py-2 text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-400 hover:text-slate-950"
              >
                <FileDown className="h-4 w-4" />
                Unduh File PDF Band (EPK 2026)
              </button>
            </div>
          </motion.div>

          {/* Right Column: Booking Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="rounded-2xl border border-white/10 bg-[#0B101A] p-6 lg:col-span-7 lg:p-8"
          >
            {latestSubmission ? (
              <div className="rounded-xl border border-emerald-400/35 bg-emerald-400/10 p-6">
                <div className="flex items-center gap-2 text-emerald-300">
                  <CheckCircle2 className="h-5 w-5" />
                  <h3 className="font-display text-lg font-bold">
                    Permintaan Kerjasama Terkirim ({latestSubmission.refCode})
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">
                  Terima kasih, <span className="font-semibold">{latestSubmission.picName}</span>.
                  Undangan manggung untuk{' '}
                  <span className="font-semibold">{latestSubmission.venueName}</span> pada tanggal{' '}
                  <span className="font-mono">{latestSubmission.eventDate}</span> sudah kami catat
                  pada pukul {latestSubmission.submittedAt} WIB.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setLatestSubmission(null)}
                    className="cursor-pointer rounded-lg bg-amber-400 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-amber-300"
                  >
                    Kirim Permintaan Lainnya
                  </button>
                  <button
                    type="button"
                    onClick={onDownloadPdf}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-slate-900 px-4 py-2 text-xs font-medium text-slate-200 hover:border-amber-400/50"
                  >
                    <FileDown className="h-3.5 w-3.5 text-amber-300" />
                    Unduh Profil PDF Band
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="bk-pic" className="block text-xs font-medium text-slate-200">
                      Nama PIC / Penyelenggara
                    </label>
                    <input
                      id="bk-pic"
                      type="text"
                      value={form.picName}
                      onChange={(e) => setForm((p) => ({ ...p, picName: e.target.value }))}
                      placeholder="Contoh: Reza Mahendra"
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0E1420] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
                    />
                    {errors.picName && (
                      <p className="mt-1 text-xs text-rose-400">{errors.picName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="bk-contact" className="block text-xs font-medium text-slate-200">
                      Email atau Nomor WhatsApp
                    </label>
                    <input
                      id="bk-contact"
                      type="text"
                      value={form.contact}
                      onChange={(e) => setForm((p) => ({ ...p, contact: e.target.value }))}
                      placeholder="0812xxxx atau email@domain.com"
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0E1420] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
                    />
                    {errors.contact && (
                      <p className="mt-1 text-xs text-rose-400">{errors.contact}</p>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="bk-venue" className="block text-xs font-medium text-slate-200">
                      Nama Acara atau Cafe / Venue
                    </label>
                    <input
                      id="bk-venue"
                      type="text"
                      value={form.venueName}
                      onChange={(e) => setForm((p) => ({ ...p, venueName: e.target.value }))}
                      placeholder="Contoh: Kopi Senja Roastery / Festival Kampus"
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0E1420] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
                    />
                    {errors.venueName && (
                      <p className="mt-1 text-xs text-rose-400">{errors.venueName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="bk-type" className="block text-xs font-medium text-slate-200">
                      Jenis Kerjasama Acara
                    </label>
                    <select
                      id="bk-type"
                      value={form.eventType}
                      onChange={(e) => setForm((p) => ({ ...p, eventType: e.target.value }))}
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0E1420] px-3.5 py-2.5 text-sm text-slate-100 focus:border-amber-400 focus:outline-none"
                    >
                      <option value="Cafe & Lounge Live">Cafe &amp; Lounge Live</option>
                      <option value="Festival & Konser">Festival &amp; Konser</option>
                      <option value="Acara Korporat / Kampus">Acara Korporat / Kampus</option>
                      <option value="Pernikahan / Private Event">Pernikahan / Private Event</option>
                    </select>
                    {errors.eventType && (
                      <p className="mt-1 text-xs text-rose-400">{errors.eventType}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="bk-date" className="block text-xs font-medium text-slate-200">
                    Rencana Tanggal Manggung
                  </label>
                  <input
                    id="bk-date"
                    type="date"
                    value={form.eventDate}
                    onChange={(e) => setForm((p) => ({ ...p, eventDate: e.target.value }))}
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0E1420] px-3.5 py-2.5 text-sm text-slate-100 focus:border-amber-400 focus:outline-none"
                  />
                  {errors.eventDate && (
                    <p className="mt-1 text-xs text-rose-400">{errors.eventDate}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="bk-notes" className="block text-xs font-medium text-slate-200">
                    Kota, Estimasi Durasi &amp; Catatan Acara
                  </label>
                  <textarea
                    id="bk-notes"
                    rows={3}
                    value={form.cityAndNotes}
                    onChange={(e) => setForm((p) => ({ ...p, cityAndNotes: e.target.value }))}
                    placeholder="Tuliskan kota, perkiraan jam tampil, kapasitas venue, atau kebutuhan sound system..."
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0E1420] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
                  />
                  {errors.cityAndNotes && (
                    <p className="mt-1 text-xs text-rose-400">{errors.cityAndNotes}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-slate-400">
                    Tim manajemen akan mengonfirmasi ketersediaan tanggal.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-300 whitespace-nowrap shrink-0"
                  >
                    <Send className="h-4 w-4" />
                    Kirim Permintaan Manggung
                  </button>
                </div>
              </form>
            )}

            {submittedList.length > 0 && !latestSubmission && (
              <p className="mt-4 border-t border-white/10 pt-3 text-xs text-slate-400">
                Tercatat {submittedList.length} pengajuan kerjasama dari sesi ini.
              </p>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
