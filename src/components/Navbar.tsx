import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { cn } from '../utils/cn';

export type ActivePage = 'home' | 'merchandise';

interface NavbarProps {
  activePage: ActivePage;
  cartCount: number;
  onNavigatePage: (page: ActivePage, sectionId?: string) => void;
}

export function Navbar({ activePage, cartCount, onNavigatePage }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (page: ActivePage, sectionId?: string) => {
    setMobileOpen(false);
    onNavigatePage(page, sectionId);
  };

  const solidHeader = isScrolled || mobileOpen;

  return (
    <header 
      data-scrolled={isScrolled ? 'true' : 'false'}
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
        solidHeader
          ? 'border-b border-white/10 bg-[#05070B]/45 backdrop-blur-xl shadow-lg shadow-black/40'
          : 'border-b border-transparent bg-transparent'
      )}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Single-line Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home', 'top');
          }}
          className="font-display text-lg font-bold tracking-tight text-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-sm"
        >
          NDC BAND
        </a>

        {/* Zone 2: 5 Clean Single-Line Nav Links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
        >
          <a
            href="#profil"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', 'profil');
            }}
            className={`transition-colors hover:text-amber-300 whitespace-nowrap shrink-0 ${
              activePage === 'home' ? 'text-slate-100' : 'text-slate-400'
            }`}
          >
            Profil
          </a>
          <a
            href="#jadwal"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', 'jadwal');
            }}
            className="transition-colors hover:text-amber-300 whitespace-nowrap shrink-0"
          >
            Jadwal
          </a>
          <a
            href="#galeri"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', 'galeri');
            }}
            className="transition-colors hover:text-amber-300 whitespace-nowrap shrink-0"
          >
            Galeri
          </a>
          <button
            type="button"
            onClick={() => handleLinkClick('merchandise')}
            className={`cursor-pointer transition-colors hover:text-amber-300 whitespace-nowrap shrink-0 ${
              activePage === 'merchandise'
                ? 'text-amber-300 underline underline-offset-8 decoration-amber-400'
                : 'text-slate-300'
            }`}
          >
            {cartCount > 0 ? `Merchandise (${cartCount})` : 'Merchandise'}
          </button>
          <a
            href="#kontak"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', 'kontak');
            }}
            className="transition-colors hover:text-amber-300 whitespace-nowrap shrink-0"
          >
            Kontak
          </a>
        </nav>

        {/* Zone 3: 1 Primary CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'kontak')}
            className="hidden sm:inline-flex cursor-pointer items-center justify-center rounded-lg bg-amber-400 px-4 py-2 text-xs font-semibold text-slate-950 transition-transform duration-150 hover:bg-amber-300 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            Booking Acara
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden cursor-pointer h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-slate-900/70 text-slate-200 hover:border-amber-400/50"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0A0E17] px-6 py-4">
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-3 text-sm font-medium">
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'profil')}
              className="py-2 text-left text-slate-200 hover:text-amber-300"
            >
              Profil Band
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'jadwal')}
              className="py-2 text-left text-slate-200 hover:text-amber-300"
            >
              Jadwal Manggung
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'galeri')}
              className="py-2 text-left text-slate-200 hover:text-amber-300"
            >
              Galeri Foto
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('merchandise')}
              className="py-2 text-left text-amber-300"
            >
              Merchandise Resmi {cartCount > 0 ? `(${cartCount})` : ''}
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'kontak')}
              className="mt-1 rounded-lg bg-amber-400 px-4 py-2.5 text-center font-semibold text-slate-950"
            >
              Booking Acara &amp; Cafe
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
