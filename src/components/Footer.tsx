import { FileDown } from 'lucide-react';
import type { ActivePage } from './Navbar';

interface FooterProps {
  onNavigatePage: (page: ActivePage, sectionId?: string) => void;
  onDownloadPdf: () => void;
}

export function Footer({ onNavigatePage, onDownloadPdf }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#05070B] pt-10 pb-24 sm:pb-14">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-base font-bold text-slate-100">NDC BAND</p>
          <p className="mt-1 text-xs text-slate-400">
            © 2026 NDC Band Manajemen Resmi. Seluruh hak cipta dilindungi.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-slate-300">
          <button
            type="button"
            onClick={() => onNavigatePage('home', 'jadwal')}
            className="cursor-pointer hover:text-amber-300"
          >
            Jadwal
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('home', 'galeri')}
            className="cursor-pointer hover:text-amber-300"
          >
            Galeri
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('merchandise')}
            className="cursor-pointer hover:text-amber-300"
          >
            Merchandise
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('home', 'kontak')}
            className="cursor-pointer hover:text-amber-300"
          >
            Booking
          </button>
          <button
            type="button"
            onClick={onDownloadPdf}
            className="inline-flex cursor-pointer items-center gap-1.5 text-amber-300 hover:text-amber-200"
          >
            <FileDown className="h-3.5 w-3.5" />
            Unduh PDF
          </button>
        </div>
      </div>
    </footer>
  );
}
