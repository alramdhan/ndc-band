import type {
  GalleryCategory,
  GalleryItem,
  GigCategory,
  GigItem,
  MerchCategory,
  MerchProduct,
} from '../data/bandData';

export interface CartItem {
  productId: string;
  name: string;
  priceIdr: number;
  size: string;
  quantity: number;
  imageSrc?: string;
  svgType?: MerchProduct['svgType'];
}

export interface BookingFormInput {
  picName: string;
  contact: string;
  venueName: string;
  eventType: string;
  eventDate: string;
  cityAndNotes: string;
}

export interface CheckoutFormInput {
  recipientName: string;
  whatsapp: string;
  address: string;
  paymentMethod: string;
}

export type ValidationErrors<T> = Partial<Record<keyof T, string>>;

export type MerchSortOption = 'featured' | 'price-asc' | 'price-desc';

export const FREE_SHIPPING_THRESHOLD_IDR = 350000;
export const STANDARD_SHIPPING_IDR = 22000;

export function formatRupiah(amount: number): string {
  if (amount === 0) return 'Gratis';
  return 'Rp ' + amount.toLocaleString('id-ID');
}

export function filterGigs(
  gigs: GigItem[],
  category: GigCategory,
  searchQuery: string
): GigItem[] {
  const q = searchQuery.trim().toLowerCase();
  return gigs.filter((gig) => {
    const matchesCategory = category === 'Semua' || gig.category === category;
    const matchesQuery =
      q.length === 0 ||
      gig.title.toLowerCase().includes(q) ||
      gig.city.toLowerCase().includes(q) ||
      gig.venue.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });
}

export function filterGallery(items: GalleryItem[], category: GalleryCategory): GalleryItem[] {
  if (category === 'Semua') return items;
  return items.filter((item) => item.category === category);
}

export function filterMerch(
  products: MerchProduct[],
  category: MerchCategory,
  sortBy: MerchSortOption
): MerchProduct[] {
  const filtered =
    category === 'Semua'
      ? [...products]
      : products.filter((item) => item.category === category);

  if (sortBy === 'price-asc') {
    filtered.sort((a, b) => a.priceIdr - b.priceIdr);
  } else if (sortBy === 'price-desc') {
    filtered.sort((a, b) => b.priceIdr - a.priceIdr);
  }
  return filtered;
}

export function addToCart(
  cart: CartItem[],
  product: MerchProduct,
  size: string,
  quantity = 1
): CartItem[] {
  const safeQty = Math.max(1, Math.floor(quantity));
  const existingIndex = cart.findIndex(
    (item) => item.productId === product.id && item.size === size
  );
  if (existingIndex >= 0) {
    return cart.map((item, idx) =>
      idx === existingIndex ? { ...item, quantity: item.quantity + safeQty } : item
    );
  }
  return [
    ...cart,
    {
      productId: product.id,
      name: product.name,
      priceIdr: product.priceIdr,
      size,
      quantity: safeQty,
      imageSrc: product.imageSrc,
      svgType: product.svgType,
    },
  ];
}

export function updateCartQty(
  cart: CartItem[],
  productId: string,
  size: string,
  delta: number
): CartItem[] {
  return cart
    .map((item) => {
      if (item.productId === productId && item.size === size) {
        return { ...item, quantity: item.quantity + delta };
      }
      return item;
    })
    .filter((item) => item.quantity > 0);
}

export function calculateCartTotals(cart: CartItem[]): {
  itemCount: number;
  subtotalIdr: number;
  shippingIdr: number;
  totalIdr: number;
  qualifiesFreeShipping: boolean;
} {
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalIdr = cart.reduce((sum, item) => sum + item.priceIdr * item.quantity, 0);
  if (itemCount === 0) {
    return {
      itemCount: 0,
      subtotalIdr: 0,
      shippingIdr: 0,
      totalIdr: 0,
      qualifiesFreeShipping: false,
    };
  }
  const qualifiesFreeShipping = subtotalIdr >= FREE_SHIPPING_THRESHOLD_IDR;
  const shippingIdr = qualifiesFreeShipping ? 0 : STANDARD_SHIPPING_IDR;
  return {
    itemCount,
    subtotalIdr,
    shippingIdr,
    totalIdr: subtotalIdr + shippingIdr,
    qualifiesFreeShipping,
  };
}

export function validateBookingForm(
  input: BookingFormInput
): ValidationErrors<BookingFormInput> {
  const errors: ValidationErrors<BookingFormInput> = {};
  if (input.picName.trim().length < 2) {
    errors.picName = 'Nama penanggung jawab minimal 2 karakter.';
  }
  const contactTrimmed = input.contact.trim();
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactTrimmed);
  const isPhone = /^(\+?\d[\d\s-]{7,16})$/.test(contactTrimmed);
  if (!isEmail && !isPhone) {
    errors.contact = 'Masukkan alamat email atau nomor WhatsApp yang valid.';
  }
  if (input.venueName.trim().length < 2) {
    errors.venueName = 'Nama acara, cafe, atau lokasi wajib diisi.';
  }
  if (!input.eventType.trim()) {
    errors.eventType = 'Pilih jenis acara terlebih dahulu.';
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.eventDate.trim())) {
    errors.eventDate = 'Pilih tanggal pelaksanaan acara.';
  }
  if (input.cityAndNotes.trim().length < 10) {
    errors.cityAndNotes = 'Tuliskan kota dan detail singkat kebutuhan acara (min. 10 karakter).';
  }
  return errors;
}

export function validateCheckoutForm(
  input: CheckoutFormInput
): ValidationErrors<CheckoutFormInput> {
  const errors: ValidationErrors<CheckoutFormInput> = {};
  if (input.recipientName.trim().length < 2) {
    errors.recipientName = 'Nama penerima wajib diisi.';
  }
  if (!/^(\+?\d[\d\s-]{7,16})$/.test(input.whatsapp.trim())) {
    errors.whatsapp = 'Masukkan nomor WhatsApp yang valid.';
  }
  if (input.address.trim().length < 10) {
    errors.address = 'Tuliskan alamat pengiriman lengkap termasuk kota dan kode pos.';
  }
  if (!input.paymentMethod.trim()) {
    errors.paymentMethod = 'Pilih metode pembayaran.';
  }
  return errors;
}

export function formatAudioTime(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
