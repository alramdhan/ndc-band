/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { useState } from 'react';
import { BandProfileSection } from './components/BandProfileSection';
import { BookingContactSection } from './components/BookingContactSection';
import { FloatingMusicPlayer } from './components/FloatingMusicPlayer';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { MerchandisePage } from './components/MerchandisePage';
import { MerchPreviewStrip } from './components/MerchPreviewStrip';
import { Navbar, type ActivePage } from './components/Navbar';
import { PdfPreviewModal } from './components/PdfPreviewModal';
import { ScheduleSection } from './components/ScheduleSection';
import type { MerchProduct } from './data/bandData';
import { addToCart, type CartItem, updateCartQty } from './utils/bandLogic';
import { triggerBandProfilePdfDownload } from './utils/pdfGenerator';

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [pdfPreviewOpen, setPdfPreviewOpen] = useState(false);

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleNavigatePage = (page: ActivePage, sectionId?: string) => {
    setActivePage(page);
    if (page === 'merchandise') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (sectionId) {
      requestAnimationFrame(() => {
        if (sectionId === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const el = document.getElementById(sectionId);
          el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }
  };

  const handleAddToCart = (product: MerchProduct, size: string, qty: number) => {
    setCart((prev) => addToCart(prev, product, size, qty));
  };

  const handleUpdateCartQty = (productId: string, size: string, delta: number) => {
    setCart((prev) => updateCartQty(prev, productId, size, delta));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#07090E] text-slate-100 futuristic-grid-bg">
        <Navbar
          activePage={activePage}
          cartCount={totalCartCount}
          onNavigatePage={handleNavigatePage}
        />

        {activePage === 'home' ? (
          <main>
            <HeroSection
              onNavigatePage={handleNavigatePage}
              onDownloadPdf={triggerBandProfilePdfDownload}
            />
            <BandProfileSection
              onDownloadPdf={triggerBandProfilePdfDownload}
              onOpenPdfPreview={() => setPdfPreviewOpen(true)}
            />
            <ScheduleSection />
            <GallerySection />
            <MerchPreviewStrip onOpenMerchPage={() => handleNavigatePage('merchandise')} />
            <BookingContactSection onDownloadPdf={triggerBandProfilePdfDownload} />
          </main>
        ) : (
          <MerchandisePage
            cart={cart}
            onAddToCart={handleAddToCart}
            onUpdateCartQty={handleUpdateCartQty}
            onClearCart={() => setCart([])}
            onBackHome={() => handleNavigatePage('home', 'top')}
          />
        )}

        <Footer
          onNavigatePage={handleNavigatePage}
          onDownloadPdf={triggerBandProfilePdfDownload}
        />

        <FloatingMusicPlayer />

        <PdfPreviewModal
          open={pdfPreviewOpen}
          onClose={() => setPdfPreviewOpen(false)}
          onDownloadPdf={triggerBandProfilePdfDownload}
        />
      </div>
    </MotionConfig>
  );
}
