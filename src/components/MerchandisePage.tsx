import { motion } from 'motion/react';
import {
  ArrowLeft,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useState } from 'react';
import {
  MERCH_PRODUCTS,
  type MerchCategory,
  type MerchProduct,
} from '../data/bandData';
import {
  calculateCartTotals,
  filterMerch,
  formatRupiah,
  FREE_SHIPPING_THRESHOLD_IDR,
  type CartItem,
  type CheckoutFormInput,
  type MerchSortOption,
  type ValidationErrors,
  validateCheckoutForm,
} from '../utils/bandLogic';
import { MerchVisual } from './MerchVisual';

const MERCH_CATEGORIES: MerchCategory[] = [
  'Semua',
  'Kaos & Hoodie',
  'Musik Fisik',
  'Aksesoris',
];

interface MerchandisePageProps {
  cart: CartItem[];
  onAddToCart: (product: MerchProduct, size: string, qty: number) => void;
  onUpdateCartQty: (productId: string, size: string, delta: number) => void;
  onClearCart: () => void;
  onBackHome: () => void;
}

export function MerchandisePage({
  cart,
  onAddToCart,
  onUpdateCartQty,
  onClearCart,
  onBackHome,
}: MerchandisePageProps) {
  const [selectedCategory, setSelectedCategory] = useState<MerchCategory>('Semua');
  const [sortBy, setSortBy] = useState<MerchSortOption>('featured');
  const [selectedProduct, setSelectedProduct] = useState<MerchProduct | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedQty, setSelectedQty] = useState<number>(1);

  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutForm, setCheckoutForm] = useState<CheckoutFormInput>({
    recipientName: '',
    whatsapp: '',
    address: '',
    paymentMethod: 'Transfer Bank BCA / QRIS',
  });
  const [checkoutErrors, setCheckoutErrors] = useState<ValidationErrors<CheckoutFormInput>>({});
  const [confirmedOrderCode, setConfirmedOrderCode] = useState<string | null>(null);

  const products = filterMerch(MERCH_PRODUCTS, selectedCategory, sortBy);
  const totals = calculateCartTotals(cart);

  const openProductModal = (product: MerchProduct) => {
    setSelectedProduct(product);
    setSelectedSize(product.sizes[0] ?? 'One Size');
    setSelectedQty(1);
  };

  const handleConfirmAdd = () => {
    if (!selectedProduct) return;
    const sizeToUse = selectedSize || selectedProduct.sizes[0] || 'One Size';
    onAddToCart(selectedProduct, sizeToUse, selectedQty);
    setSelectedProduct(null);
    setCartOpen(true);
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validateCheckoutForm(checkoutForm);
    setCheckoutErrors(errors);
    if (Object.keys(errors).length > 0) return;

    const orderNum = `NDC-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setConfirmedOrderCode(orderNum);
    onClearCart();
  };

  return (
    <main className="min-h-screen py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-6">
        {/* Storefront Top Bar */}
        <div className="flex flex-col gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-amber-300 hover:text-amber-200"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Kembali ke Profil Band
            </button>
            <h1 className="mt-3 font-display text-[clamp(2rem,3.5vw,3rem)] font-bold tracking-tight text-slate-50">
              Halaman Merchandise Resmi NDC Band
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-300">
              Produk resmi bergaransi keaslian langsung dari manajemen NDC Band. Gratis ongkos
              kirim untuk total belanja minimal {formatRupiah(FREE_SHIPPING_THRESHOLD_IDR)}.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setConfirmedOrderCode(null);
              setCartOpen(true);
            }}
            aria-label={`Buka keranjang belanja (${totals.itemCount} item)`}
            className="inline-flex cursor-pointer items-center gap-2.5 self-start rounded-xl border border-amber-400/45 bg-amber-400/10 px-4 py-3 text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-400 hover:text-slate-950 whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Keranjang Belanja</span>
            <span className="font-mono tabular-nums">({totals.itemCount})</span>
          </button>
        </div>

        {/* Category Filter & Sort Toolbar */}
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Filter kategori merchandise"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-white/10 bg-[#0E1420] p-1 self-start"
          >
            {MERCH_CATEGORIES.map((category) => (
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

          <div className="flex items-center gap-2">
            <label htmlFor="merch-sort" className="text-xs text-slate-400">
              Urutkan:
            </label>
            <select
              id="merch-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as MerchSortOption)}
              className="rounded-lg border border-white/15 bg-[#0E1420] px-3 py-2 text-xs text-slate-100 focus:border-amber-400 focus:outline-none"
            >
              <option value="featured">Pilihan Utama</option>
              <option value="price-asc">Harga Terendah</option>
              <option value="price-desc">Harga Tertinggi</option>
            </select>
          </div>
        </div>

        {/* 3-Column Uniform Product Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product, idx) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0D121D] transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-400/40"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-slate-900">
                <MerchVisual product={product} />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-xs text-slate-400">
                    {product.category} <span aria-hidden="true">·</span> {product.stockStatus}
                  </p>
                  <h2 className="mt-1 font-display text-lg font-semibold text-slate-50">
                    {product.name}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {product.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <span className="font-mono text-base font-semibold text-amber-300 tabular-nums">
                    {formatRupiah(product.priceIdr)}
                  </span>

                  <button
                    type="button"
                    onClick={() => openProductModal(product)}
                    className="cursor-pointer rounded-lg bg-amber-400 px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-300 whitespace-nowrap shrink-0"
                  >
                    Pilih &amp; Beli
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Product Detail & Size Selection Modal */}
      {selectedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="merch-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div className="grid w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-[#0E1420] md:grid-cols-2">
            <div className="aspect-[4/3] md:aspect-auto bg-slate-900">
              <MerchVisual product={selectedProduct} />
            </div>

            <div className="flex flex-col justify-between p-6">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs text-amber-300">{selectedProduct.category}</p>
                    <h3
                      id="merch-modal-title"
                      className="mt-1 font-display text-xl font-bold text-slate-50"
                    >
                      {selectedProduct.name}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(null)}
                    aria-label="Tutup detail produk"
                    className="cursor-pointer rounded-lg border border-white/10 p-1.5 text-slate-300 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <p className="mt-3 font-mono text-lg font-semibold text-amber-300 tabular-nums">
                  {formatRupiah(selectedProduct.priceIdr)}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-slate-300">
                  {selectedProduct.description}
                </p>
                <p className="mt-2 text-xs text-slate-400">Bahan: {selectedProduct.material}</p>

                {/* Size Selector */}
                <div className="mt-5">
                  <p className="text-xs font-medium text-slate-200">Pilih Ukuran / Varian</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selectedProduct.sizes.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                          selectedSize === size
                            ? 'border-amber-400 bg-amber-400 text-slate-950'
                            : 'border-white/15 bg-slate-900 text-slate-200 hover:border-amber-400/50'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity Stepper */}
                <div className="mt-5 flex items-center gap-3">
                  <span className="text-xs font-medium text-slate-200">Jumlah</span>
                  <div className="inline-flex items-center rounded-lg border border-white/15 bg-slate-900">
                    <button
                      type="button"
                      onClick={() => setSelectedQty((q) => Math.max(1, q - 1))}
                      aria-label="Kurangi jumlah"
                      className="cursor-pointer p-2 text-slate-300 hover:text-white"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="px-3 font-mono text-xs text-slate-100 tabular-nums">
                      {selectedQty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedQty((q) => q + 1)}
                      aria-label="Tambah jumlah"
                      className="cursor-pointer p-2 text-slate-300 hover:text-white"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleConfirmAdd}
                className="mt-6 w-full cursor-pointer rounded-xl bg-amber-400 px-4 py-3 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-300"
              >
                Tambah ke Keranjang ({formatRupiah(selectedProduct.priceIdr * selectedQty)})
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Slide-Over Cart & Checkout Drawer */}
      {cartOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-drawer-title"
          className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
        >
          <div className="flex h-full w-full max-w-md flex-col border-l border-white/15 bg-[#0A0F1A]">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <h2 id="cart-drawer-title" className="font-display text-lg font-bold text-slate-50">
                Keranjang Merchandise ({totals.itemCount})
              </h2>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Tutup keranjang belanja"
                className="cursor-pointer rounded-lg border border-white/10 p-2 text-slate-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {confirmedOrderCode ? (
                <div className="rounded-2xl border border-emerald-400/35 bg-emerald-400/10 p-6">
                  <div className="flex items-center gap-2 text-emerald-300">
                    <CheckCircle2 className="h-5 w-5" />
                    <h3 className="font-display text-base font-bold">
                      Pesanan {confirmedOrderCode} Terkonfirmasi
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-200">
                    Terima kasih, {checkoutForm.recipientName}. Rincian pembayaran dan nomor resi
                    pengiriman akan dikirimkan ke WhatsApp{' '}
                    <span className="font-mono">{checkoutForm.whatsapp}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmedOrderCode(null);
                      setCartOpen(false);
                    }}
                    className="mt-4 w-full cursor-pointer rounded-lg bg-amber-400 px-4 py-2.5 text-xs font-semibold text-slate-950 hover:bg-amber-300"
                  >
                    Lanjut Belanja Merchandise
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="py-16 text-center">
                  <p className="text-sm font-medium text-slate-200">
                    Keranjang merchandise Anda masih kosong.
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Pilih kaos, hoodie, atau rilisan vinyl dari katalog resmi.
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="divide-y divide-white/10">
                    {cart.map((item) => (
                      <div
                        key={`${item.productId}-${item.size}`}
                        className="flex items-center justify-between gap-4 py-3.5"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-slate-100">
                            {item.name}
                          </p>
                          <p className="mt-0.5 font-mono text-xs text-slate-400 tabular-nums">
                            Ukuran: {item.size} · {formatRupiah(item.priceIdr)}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => onUpdateCartQty(item.productId, item.size, -1)}
                            aria-label={`Kurangi ${item.name}`}
                            className="cursor-pointer rounded border border-white/15 p-1 text-slate-300 hover:text-white"
                          >
                            {item.quantity === 1 ? (
                              <Trash2 className="h-3.5 w-3.5" />
                            ) : (
                              <Minus className="h-3.5 w-3.5" />
                            )}
                          </button>
                          <span className="w-5 text-center font-mono text-xs text-slate-100 tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateCartQty(item.productId, item.size, 1)}
                            aria-label={`Tambah ${item.name}`}
                            className="cursor-pointer rounded border border-white/15 p-1 text-slate-300 hover:text-white"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Summary Totals */}
                  <div className="space-y-2 rounded-xl border border-white/10 bg-[#0E1420] p-4 text-xs">
                    <div className="flex justify-between text-slate-300">
                      <span>Subtotal</span>
                      <span className="font-mono tabular-nums">
                        {formatRupiah(totals.subtotalIdr)}
                      </span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>Ongkos Kirim</span>
                      <span className="font-mono tabular-nums">
                        {totals.qualifiesFreeShipping
                          ? 'Gratis'
                          : formatRupiah(totals.shippingIdr)}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-white/10 pt-2 text-sm font-semibold text-slate-50">
                      <span>Total Pembayaran</span>
                      <span className="font-mono text-amber-300 tabular-nums">
                        {formatRupiah(totals.totalIdr)}
                      </span>
                    </div>
                  </div>

                  {/* Checkout Form */}
                  <form onSubmit={handleCheckoutSubmit} noValidate className="space-y-3">
                    <h3 className="font-display text-sm font-semibold text-slate-100">
                      Data Pengiriman Pesanan
                    </h3>

                    <div>
                      <label htmlFor="chk-name" className="block text-xs text-slate-300">
                        Nama Penerima
                      </label>
                      <input
                        id="chk-name"
                        type="text"
                        value={checkoutForm.recipientName}
                        onChange={(e) =>
                          setCheckoutForm((p) => ({ ...p, recipientName: e.target.value }))
                        }
                        placeholder="Contoh: Andi Wijaya"
                        className="mt-1 w-full rounded-lg border border-white/15 bg-[#0E1420] px-3 py-2 text-xs text-slate-100 focus:border-amber-400 focus:outline-none"
                      />
                      {checkoutErrors.recipientName && (
                        <p className="mt-1 text-[11px] text-rose-400">
                          {checkoutErrors.recipientName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="chk-wa" className="block text-xs text-slate-300">
                        Nomor WhatsApp Aktif
                      </label>
                      <input
                        id="chk-wa"
                        type="tel"
                        value={checkoutForm.whatsapp}
                        onChange={(e) =>
                          setCheckoutForm((p) => ({ ...p, whatsapp: e.target.value }))
                        }
                        placeholder="081234567890"
                        className="mt-1 w-full rounded-lg border border-white/15 bg-[#0E1420] px-3 py-2 text-xs text-slate-100 focus:border-amber-400 focus:outline-none"
                      />
                      {checkoutErrors.whatsapp && (
                        <p className="mt-1 text-[11px] text-rose-400">{checkoutErrors.whatsapp}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="chk-addr" className="block text-xs text-slate-300">
                        Alamat Lengkap Pengiriman
                      </label>
                      <textarea
                        id="chk-addr"
                        rows={2}
                        value={checkoutForm.address}
                        onChange={(e) =>
                          setCheckoutForm((p) => ({ ...p, address: e.target.value }))
                        }
                        placeholder="Jl. Merdeka No. 12, Bandung 40115"
                        className="mt-1 w-full rounded-lg border border-white/15 bg-[#0E1420] px-3 py-2 text-xs text-slate-100 focus:border-amber-400 focus:outline-none"
                      />
                      {checkoutErrors.address && (
                        <p className="mt-1 text-[11px] text-rose-400">{checkoutErrors.address}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="chk-pay" className="block text-xs text-slate-300">
                        Metode Pembayaran
                      </label>
                      <select
                        id="chk-pay"
                        value={checkoutForm.paymentMethod}
                        onChange={(e) =>
                          setCheckoutForm((p) => ({ ...p, paymentMethod: e.target.value }))
                        }
                        className="mt-1 w-full rounded-lg border border-white/15 bg-[#0E1420] px-3 py-2 text-xs text-slate-100 focus:border-amber-400 focus:outline-none"
                      >
                        <option value="Transfer Bank BCA / QRIS">Transfer Bank BCA / QRIS</option>
                        <option value="Virtual Account Mandiri">Virtual Account Mandiri</option>
                        <option value="COD (Bayar di Tempat)">COD (Bayar di Tempat)</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full cursor-pointer rounded-xl bg-amber-400 px-4 py-3 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-300"
                    >
                      Konfirmasi Pesanan ({formatRupiah(totals.totalIdr)})
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
