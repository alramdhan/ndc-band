import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GIG_SCHEDULE,
  GALLERY_ITEMS,
  MERCH_PRODUCTS,
} from '../data/bandData';
import {
  addToCart,
  calculateCartTotals,
  filterGallery,
  filterGigs,
  filterMerch,
  formatAudioTime,
  formatRupiah,
  updateCartQty,
  validateBookingForm,
  validateCheckoutForm,
} from './bandLogic';

test('filterGigs filters by category and search query', () => {
  const cafeGigs = filterGigs(GIG_SCHEDULE, 'Cafe & Lounge', '');
  assert.equal(cafeGigs.length, 2);
  assert.ok(cafeGigs.every((g) => g.category === 'Cafe & Lounge'));

  const bandungGigs = filterGigs(GIG_SCHEDULE, 'Semua', 'bandung');
  assert.equal(bandungGigs.length, 1);
  assert.equal(bandungGigs[0].city, 'Bandung');
});

test('filterGallery returns all or specific category items', () => {
  assert.equal(filterGallery(GALLERY_ITEMS, 'Semua').length, GALLERY_ITEMS.length);
  const studioItems = filterGallery(GALLERY_ITEMS, 'Studio');
  assert.ok(studioItems.length > 0);
  assert.ok(studioItems.every((item) => item.category === 'Studio'));
});

test('filterMerch filters and sorts products by price', () => {
  const sortedAsc = filterMerch(MERCH_PRODUCTS, 'Semua', 'price-asc');
  for (let i = 1; i < sortedAsc.length; i++) {
    assert.ok(sortedAsc[i].priceIdr >= sortedAsc[i - 1].priceIdr);
  }

  const apparelOnly = filterMerch(MERCH_PRODUCTS, 'Kaos & Hoodie', 'price-desc');
  assert.ok(apparelOnly.every((p) => p.category === 'Kaos & Hoodie'));
  assert.ok(apparelOnly[0].priceIdr >= apparelOnly[1].priceIdr);
});

test('cart addition, quantity update, and free shipping threshold work correctly', () => {
  const tee = MERCH_PRODUCTS[0]; // Rp 195.000
  let cart = addToCart([], tee, 'L', 1);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 1);

  let totals = calculateCartTotals(cart);
  assert.equal(totals.subtotalIdr, 195000);
  assert.equal(totals.qualifiesFreeShipping, false);
  assert.equal(totals.shippingIdr, 22000);
  assert.equal(totals.totalIdr, 217000);

  cart = addToCart(cart, tee, 'L', 1);
  totals = calculateCartTotals(cart);
  assert.equal(totals.itemCount, 2);
  assert.equal(totals.subtotalIdr, 390000);
  assert.equal(totals.qualifiesFreeShipping, true);
  assert.equal(totals.shippingIdr, 0);
  assert.equal(totals.totalIdr, 390000);

  cart = updateCartQty(cart, tee.id, 'L', -2);
  assert.equal(cart.length, 0);
});

test('validateBookingForm catches missing/invalid fields and accepts valid input', () => {
  const invalid = validateBookingForm({
    picName: '',
    contact: 'abc',
    venueName: '',
    eventType: '',
    eventDate: '',
    cityAndNotes: 'short',
  });
  assert.ok(invalid.picName);
  assert.ok(invalid.contact);
  assert.ok(invalid.venueName);
  assert.ok(invalid.eventDate);
  assert.ok(invalid.cityAndNotes);

  const valid = validateBookingForm({
    picName: 'Reza Mahendra',
    contact: '081234567890',
    venueName: 'Kopi Nalar Kemang',
    eventType: 'Cafe & Lounge Live',
    eventDate: '2026-12-28',
    cityAndNotes: 'Jakarta Selatan, acara akustik malam untuk 80 tamu.',
  });
  assert.deepEqual(valid, {});
});

test('validateCheckoutForm validates recipient, WhatsApp, and address', () => {
  const invalid = validateCheckoutForm({
    recipientName: 'A',
    whatsapp: '123',
    address: 'Jl A',
    paymentMethod: '',
  });
  assert.ok(invalid.recipientName);
  assert.ok(invalid.whatsapp);
  assert.ok(invalid.address);
  assert.ok(invalid.paymentMethod);

  const valid = validateCheckoutForm({
    recipientName: 'Andi Wijaya',
    whatsapp: '081298765432',
    address: 'Jl. Dago Pakar No. 88, Bandung 40198',
    paymentMethod: 'Transfer Bank BCA / QRIS',
  });
  assert.deepEqual(valid, {});
});

test('formatRupiah and formatAudioTime format consistently', () => {
  assert.equal(formatRupiah(0), 'Gratis');
  assert.equal(formatRupiah(195000), 'Rp 195.000');
  assert.equal(formatAudioTime(0), '00:00');
  assert.equal(formatAudioTime(65), '01:05');
});
