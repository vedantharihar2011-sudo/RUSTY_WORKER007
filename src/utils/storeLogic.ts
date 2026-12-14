import {
  AgeBracket,
  FREE_SHIPPING_THRESHOLD,
  GIFT_WRAP_FEE,
  PlaySkill,
  STANDARD_SHIPPING_FEE,
  ToyCategory,
  ToyProduct
} from '../data/toys';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export interface CatalogFilters {
  category: ToyCategory;
  age: AgeBracket;
  skill: PlaySkill;
  query: string;
  sort: SortOption;
}

export interface BagLineItem {
  toyId: string;
  qty: number;
  giftWrap: boolean;
}

export interface BagSummary {
  totalItems: number;
  subtotal: number;
  giftWrapTotal: number;
  shippingFee: number;
  amountToFreeShipping: number;
  freeShippingProgressPct: number;
  total: number;
}

export interface GiftFinderCriteria {
  age: Exclude<AgeBracket, 'all'>;
  skill: PlaySkill;
  maxBudget: 'all' | '900' | '1400' | '2000';
}

export interface CheckoutFormFields {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  pinCode: string;
  paymentMethod: 'upi' | 'cod';
}

export interface ContactFormFields {
  name: string;
  phone: string;
  interest: string;
  age: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export function filterAndSortToys(
  toys: ToyProduct[],
  filters: CatalogFilters
): ToyProduct[] {
  const q = filters.query.trim().toLowerCase();

  const filtered = toys.filter((toy) => {
    const catMatch = filters.category === 'all' || toy.category === filters.category;
    const ageMatch = filters.age === 'all' || toy.ageBrackets.includes(filters.age);
    const skillMatch = filters.skill === 'all' || toy.skills.includes(filters.skill);
    const textMatch =
      !q ||
      toy.name.toLowerCase().includes(q) ||
      toy.desc.toLowerCase().includes(q) ||
      toy.outcomeLine.toLowerCase().includes(q) ||
      toy.skills.some((s) => s.toLowerCase().includes(q)) ||
      toy.benefits.some((b) => b.toLowerCase().includes(q));
    return catMatch && ageMatch && skillMatch && textMatch;
  });

  const sorted = [...filtered];
  if (filters.sort === 'price-asc') {
    sorted.sort((a, b) => a.price - b.price);
  } else if (filters.sort === 'price-desc') {
    sorted.sort((a, b) => b.price - a.price);
  } else if (filters.sort === 'rating') {
    sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
  }

  return sorted;
}

export function recommendGiftToys(
  toys: ToyProduct[],
  criteria: GiftFinderCriteria
): ToyProduct[] {
  const budgetCap = criteria.maxBudget === 'all' ? Infinity : Number(criteria.maxBudget);

  const scored = toys
    .map((toy) => {
      let score = 0;
      const ageMatched = toy.ageBrackets.includes(criteria.age);
      const skillMatched =
        criteria.skill === 'all' || toy.skills.includes(criteria.skill);
      const budgetMatched = toy.price <= budgetCap;

      if (ageMatched) score += 50;
      if (skillMatched) score += 30;
      if (budgetMatched) score += 20;
      score += toy.rating;

      return { toy, score, ageMatched, budgetMatched };
    })
    .filter((entry) => entry.ageMatched || entry.budgetMatched)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, 3).map((entry) => entry.toy);
}

export function calculateBagSummary(
  items: BagLineItem[],
  toys: ToyProduct[]
): BagSummary {
  const toyMap = new Map(toys.map((t) => [t.id, t]));
  let totalItems = 0;
  let subtotal = 0;
  let giftWrapTotal = 0;

  for (const item of items) {
    if (item.qty <= 0) continue;
    const toy = toyMap.get(item.toyId);
    if (!toy) continue;
    totalItems += item.qty;
    subtotal += toy.price * item.qty;
    if (item.giftWrap) {
      giftWrapTotal += GIFT_WRAP_FEE * item.qty;
    }
  }

  const merchandisePlusWrap = subtotal + giftWrapTotal;
  const shippingFee =
    totalItems === 0 || merchandisePlusWrap >= FREE_SHIPPING_THRESHOLD
      ? 0
      : STANDARD_SHIPPING_FEE;

  const amountToFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - merchandisePlusWrap
  );
  const freeShippingProgressPct =
    merchandisePlusWrap === 0
      ? 0
      : Math.min(100, Math.round((merchandisePlusWrap / FREE_SHIPPING_THRESHOLD) * 100));

  return {
    totalItems,
    subtotal,
    giftWrapTotal,
    shippingFee,
    amountToFreeShipping,
    freeShippingProgressPct,
    total: merchandisePlusWrap + shippingFee
  };
}

export function buildWhatsAppOrderMessage(
  items: BagLineItem[],
  toys: ToyProduct[],
  summary: BagSummary,
  giftNote: string
): string {
  if (summary.totalItems === 0) return '';
  const toyMap = new Map(toys.map((t) => [t.id, t]));
  const lines = [
    'Hello CONCEPT HOUSE (@concepthouse.in)! I would like to place an order / inquire about:',
    ''
  ];

  let idx = 1;
  for (const item of items) {
    if (item.qty <= 0) continue;
    const toy = toyMap.get(item.toyId);
    if (!toy) continue;
    const lineBase = toy.price * item.qty;
    const wrapTag = item.giftWrap
      ? ` + Gift Wrap (${formatINR(GIFT_WRAP_FEE * item.qty)})`
      : '';
    lines.push(
      `${idx}. ${toy.name} × ${item.qty} — ${formatINR(lineBase)}${wrapTag}`
    );
    idx += 1;
  }

  lines.push('');
  lines.push(`Subtotal: ${formatINR(summary.subtotal)}`);
  if (summary.giftWrapTotal > 0) {
    lines.push(`Gift Wrap: ${formatINR(summary.giftWrapTotal)}`);
  }
  lines.push(
    `Shipping: ${summary.shippingFee === 0 ? 'FREE' : formatINR(summary.shippingFee)}`
  );
  lines.push(`Total: ${formatINR(summary.total)}`);

  const trimmedNote = giftNote.trim();
  if (trimmedNote) {
    lines.push(`Gift Note: "${trimmedNote}"`);
  }

  return lines.join('\n');
}

export function validateCheckoutForm(fields: CheckoutFormFields): ValidationResult {
  const errors: Record<string, string> = {};
  if (fields.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  const phoneDigits = fields.phone.replace(/\D/g, '');
  if (phoneDigits.length < 10) {
    errors.phone = 'Enter a valid 10-digit phone or WhatsApp number.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
    errors.email = 'Enter a valid email address for your receipt.';
  }
  if (fields.address.trim().length < 8) {
    errors.address = 'Enter your complete street / house delivery address.';
  }
  if (fields.city.trim().length < 2) {
    errors.city = 'Enter your city.';
  }
  if (!/^\d{6}$/.test(fields.pinCode.trim())) {
    errors.pinCode = 'Enter a valid 6-digit Indian PIN code.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
}

export function validateContactForm(fields: ContactFormFields): ValidationResult {
  const errors: Record<string, string> = {};
  if (fields.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  const phoneDigits = fields.phone.replace(/\D/g, '');
  if (phoneDigits.length < 10) {
    errors.phone = 'Enter a valid 10-digit phone or WhatsApp number.';
  }
  if (fields.message.trim().length < 6) {
    errors.message = 'Please tell us briefly how we can help.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
}

export function generateOrderCode(seed: number = Date.now()): string {
  const suffix = String(Math.abs(seed) % 9000 + 1000);
  return `CH-${suffix}`;
}
