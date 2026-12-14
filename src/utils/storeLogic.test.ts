import test from 'node:test';
import assert from 'node:assert/strict';
import { TOYS } from '../data/toys';
import {
  buildWhatsAppOrderMessage,
  calculateBagSummary,
  filterAndSortToys,
  formatINR,
  recommendGiftToys,
  validateCheckoutForm,
  validateContactForm
} from './storeLogic';

test('formatINR formats Indian rupee totals cleanly', () => {
  assert.equal(formatINR(799), '₹799');
  assert.equal(formatINR(1599), '₹1,599');
});

test('filterAndSortToys filters by category, granular age, skill, search, and sorts by price', () => {
  const toddlerBlocks = filterAndSortToys(TOYS, {
    category: 'building',
    age: '1-2',
    skill: 'Spatial Logic',
    query: '',
    sort: 'featured'
  });
  assert.equal(toddlerBlocks.length, 1);
  assert.equal(toddlerBlocks[0].id, 'colorstack-blocks');

  const rocketSearch = filterAndSortToys(TOYS, {
    category: 'all',
    age: 'all',
    skill: 'all',
    query: 'rocket',
    sort: 'featured'
  });
  assert.equal(rocketSearch.length, 1);
  assert.equal(rocketSearch[0].id, 'skydart-rocket');

  const ascending = filterAndSortToys(TOYS, {
    category: 'all',
    age: 'all',
    skill: 'all',
    query: '',
    sort: 'price-asc'
  });
  assert.ok(ascending[0].price <= ascending[1].price);
  assert.equal(ascending[0].id, 'snowglobe-puzzle');
});

test('recommendGiftToys prioritizes exact age, skill, and budget match', () => {
  const recs = recommendGiftToys(TOYS, {
    age: '2-4',
    skill: 'Spatial Logic',
    maxBudget: '900'
  });
  assert.ok(recs.length >= 1);
  assert.equal(recs[0].id, 'colorstack-blocks');
});

test('calculateBagSummary computes free shipping threshold and gift wrap fees accurately', () => {
  const underThreshold = calculateBagSummary(
    [{ toyId: 'colorstack-blocks', qty: 1, giftWrap: false }],
    TOYS
  );
  assert.equal(underThreshold.totalItems, 1);
  assert.equal(underThreshold.subtotal, 799);
  assert.equal(underThreshold.shippingFee, 99);
  assert.equal(underThreshold.amountToFreeShipping, 700);
  assert.equal(underThreshold.total, 898);

  const overThresholdWithWrap = calculateBagSummary(
    [{ toyId: 'colorstack-blocks', qty: 2, giftWrap: true }],
    TOYS
  );
  assert.equal(overThresholdWithWrap.totalItems, 2);
  assert.equal(overThresholdWithWrap.subtotal, 1598);
  assert.equal(overThresholdWithWrap.giftWrapTotal, 158);
  assert.equal(overThresholdWithWrap.shippingFee, 0);
  assert.equal(overThresholdWithWrap.amountToFreeShipping, 0);
  assert.equal(overThresholdWithWrap.freeShippingProgressPct, 100);
  assert.equal(overThresholdWithWrap.total, 1756);
});

test('buildWhatsAppOrderMessage includes line items, gift wrap, shipping, and gift note', () => {
  const items = [{ toyId: 'colorstack-blocks', qty: 2, giftWrap: true }];
  const summary = calculateBagSummary(items, TOYS);
  const msg = buildWhatsAppOrderMessage(items, TOYS, summary, 'Happy Birthday Aarav!');
  assert.match(msg, /ColorStack House Blocks × 2/);
  assert.match(msg, /Gift Wrap/);
  assert.match(msg, /Shipping: FREE/);
  assert.match(msg, /Happy Birthday Aarav!/);
});

test('validateCheckoutForm and validateContactForm reject invalid inputs and pass valid ones', () => {
  const invalidCheckout = validateCheckoutForm({
    fullName: '',
    phone: '123',
    email: 'not-an-email',
    address: 'abc',
    city: '',
    pinCode: '1100',
    paymentMethod: 'upi'
  });
  assert.equal(invalidCheckout.valid, false);
  assert.ok(invalidCheckout.errors.fullName);
  assert.ok(invalidCheckout.errors.phone);
  assert.ok(invalidCheckout.errors.email);
  assert.ok(invalidCheckout.errors.address);
  assert.ok(invalidCheckout.errors.city);
  assert.ok(invalidCheckout.errors.pinCode);

  const validCheckout = validateCheckoutForm({
    fullName: 'Aarav Sharma',
    phone: '+91 9811122233',
    email: 'aarav@example.com',
    address: '42 Green Park Main Road',
    city: 'New Delhi',
    pinCode: '110016',
    paymentMethod: 'cod'
  });
  assert.equal(validCheckout.valid, true);

  const invalidContact = validateContactForm({
    name: '',
    phone: '999',
    interest: 'Gift Sets',
    age: '2-4 yrs',
    message: 'hi'
  });
  assert.equal(invalidContact.valid, false);
});
