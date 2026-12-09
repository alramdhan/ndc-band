import { ArrowRight, ShoppingBag } from 'lucide-react';
import { MERCH_PRODUCTS } from '../data/bandData';
import { formatRupiah } from '../utils/bandLogic';
import { MerchVisual } from './MerchVisual';

interface MerchPreviewStripProps {
  onOpenMerchPage: () => void;
}

export function MerchPreviewStrip({ onOpenMerchPage }: MerchPreviewStripProps) {
  const featured = MERCH_PRODUCTS.slice(0, 3);

  return (
    <section className="border-t border-white/10 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-amber-300">04. Koleksi Merchandise Resmi</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50">
              Edisi Resmi Tur Cahaya Pinus
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-300">
              Kaos katun berat, hoodie bordir metalik, hingga vinyl piringan hitam resmi NDC Band.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenMerchPage}
            className="inline-flex cursor-pointer items-center gap-2 self-start rounded-xl bg-amber-400 px-5 py-3 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-300 whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="h-4 w-4" />
            Buka Halaman Merchandise Resmi
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {featured.map((product) => (
            <button
              key={product.id}
              type="button"
              onClick={onOpenMerchPage}
              className="group cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#0D121D] text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-400/45"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-slate-900">
                <MerchVisual
                  product={product}
                  className="transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-5">
                <p className="text-xs text-slate-400">
                  {product.category} <span aria-hidden="true">·</span> {product.stockStatus}
                </p>
                <h3 className="mt-1 font-display text-base font-semibold text-slate-50">
                  {product.name}
                </h3>
                <p className="mt-2 font-mono text-sm font-semibold text-amber-300 tabular-nums">
                  {formatRupiah(product.priceIdr)}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
