import { motion } from 'motion/react';
import { Eye, FileDown, FileText } from 'lucide-react';
import { BAND_MEMBERS } from '../data/bandData';

interface BandProfileSectionProps {
  onDownloadPdf: () => void;
  onOpenPdfPreview: () => void;
}

export function BandProfileSection({
  onDownloadPdf,
  onOpenPdfPreview,
}: BandProfileSectionProps) {
  return (
    <section id="profil" className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Narrative + PDF EPK Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-medium text-amber-300">01. Profil &amp; Formasi Band</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50">
              Enam Musisi, Satu Spektrum Suara
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Berangkat dari panggung-panggung cafe di Bogor, NDC Band merangkai komposisi
              indie-pop dengan sentuhan gitar akustik, bass dinamis, dan drum elektrik.
              Kami fleksibel tampil dalam format penuh 6 personel maupun sesi akustik intim untuk
              cafe, acara korporat atau wedding.
            </p>

            {/* Official PDF EPK Download Panel */}
            <div className="mt-8 rounded-2xl border border-white/10 bg-[#0E1420] p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10 text-amber-300">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-slate-50">
                    Dokumen Profil Resmi Band (PDF)
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    Berisi biografi lengkap, daftar personel, diskografi, kebutuhan sound system
                    (Technical Rider), serta tarif paket acara &amp; cafe.
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onDownloadPdf}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-amber-400 px-4 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-300 whitespace-nowrap shrink-0"
                >
                  <FileDown className="h-4 w-4" />
                  Unduh Profil Band (PDF)
                </button>
                <button
                  type="button"
                  onClick={onOpenPdfPreview}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/15 bg-slate-900 px-4 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-amber-400/50 hover:text-amber-200 whitespace-nowrap shrink-0"
                >
                  <Eye className="h-4 w-4" />
                  Pratinjau Isi PDF
                </button>
              </div>
              <p className="mt-3 font-mono text-[11px] text-slate-400 tabular-nums">
                NDC-Band-Profile-2026.pdf · Edisi Terbaru Desember 2026
              </p>
            </div>
          </motion.div>

          {/* Right 6-Member Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {BAND_MEMBERS.map((member, index) => (
              <motion.article
                key={member.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-xl border border-white/10 bg-[#0D121D] p-5 transition-colors hover:border-amber-400/35"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-slate-50">
                    {member.name}
                  </h3>
                  <span className="font-mono text-xs text-amber-300 tabular-nums">
                    0{index + 1}
                  </span>
                </div>
                <p className="mt-1 text-xs font-medium text-slate-300">
                  {member.role} <span aria-hidden="true">·</span> {member.instrument}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-400">{member.note}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
