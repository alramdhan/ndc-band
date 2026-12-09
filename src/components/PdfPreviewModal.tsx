import { FileDown, X } from 'lucide-react';
import { BAND_MEMBERS } from '../data/bandData';

interface PdfPreviewModalProps {
  open: boolean;
  onClose: () => void;
  onDownloadPdf: () => void;
}

export function PdfPreviewModal({ open, onClose, onDownloadPdf }: PdfPreviewModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-preview-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0E1420]">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div>
            <p className="font-mono text-xs text-amber-300">NDC-Band-Profile-2026.pdf</p>
            <h3 id="pdf-preview-title" className="font-display text-lg font-bold text-slate-50">
              Pratinjau Dokumen Profil &amp; Rider Band
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pratinjau dokumen PDF"
            className="cursor-pointer rounded-lg border border-white/10 p-2 text-slate-300 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto bg-[#F8FAFC] p-6 text-slate-900">
          <div className="border-b border-slate-300 pb-4">
            <h4 className="font-display text-xl font-bold text-slate-950">
              NDC BAND — ELECTRONIC PRESS KIT &amp; PROFIL RESMI (2026)
            </h4>
            <p className="mt-1 text-xs text-slate-600">
              Indie Pop / Acoustic-Electronic Collective · Jakarta &amp; Bandung
            </p>
          </div>

          <div>
            <h5 className="text-xs font-bold tracking-wide text-slate-800">
              01. RINGKASAN PROFIL
            </h5>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
              NDC Band memadukan instrumen akustik hangat dan synthesizer modern. Telah tampil di
              lebih dari 48 panggung festival, konser tunggal, hingga sesi akustik cafe.
            </p>
          </div>

          <div>
            <h5 className="text-xs font-bold tracking-wide text-slate-800">
              02. FORMASI PERSONEL (6 MUSISI)
            </h5>
            <ul className="mt-1.5 grid gap-1 text-xs text-slate-700 sm:grid-cols-2">
              {BAND_MEMBERS.map((m) => (
                <li key={m.id}>
                  <span className="font-semibold">{m.name}</span> — {m.role}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-xs font-bold tracking-wide text-slate-800">
              03. PAKET &amp; KEBUTUHAN TEKNIS
            </h5>
            <ul className="mt-1.5 space-y-1 text-xs text-slate-700">
              <li>• Paket Cafe &amp; Lounge: Format Akustik Kuartet (2 x 45 menit), Mixer min. 8 ch.</li>
              <li>• Paket Festival &amp; Konser: Format Full Band 6 Orang (60 menit), Digital Mixer 16+ ch.</li>
            </ul>
          </div>

          <div className="border-t border-slate-300 pt-3 text-xs text-slate-600">
            Kontak Booking Resmi: booking@ndcband.id · WhatsApp +62 812-9000-2026
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-white/10 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-slate-200 hover:border-white/30"
          >
            Tutup
          </button>
          <button
            type="button"
            onClick={() => {
              onDownloadPdf();
              onClose();
            }}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-amber-400 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-amber-300"
          >
            <FileDown className="h-4 w-4" />
            Unduh File PDF Sekarang
          </button>
        </div>
      </div>
    </div>
  );
}
