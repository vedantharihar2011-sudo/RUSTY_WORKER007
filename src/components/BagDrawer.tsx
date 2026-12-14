import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardCopy,
  Gift,
  MessageCircle,
  Trash2,
  X
} from 'lucide-react';
import {
  FREE_SHIPPING_THRESHOLD,
  GIFT_WRAP_FEE,
  TOYS,
  WHATSAPP_NUMBER
} from '../data/toys';
import {
  BagLineItem,
  BagSummary,
  CheckoutFormFields,
  buildWhatsAppOrderMessage,
  formatINR,
  generateOrderCode,
  validateCheckoutForm
} from '../utils/storeLogic';

export interface ConfirmedOrder {
  orderId: string;
  createdAt: string;
  customerName: string;
  phone: string;
  city: string;
  pinCode: string;
  paymentMethod: 'upi' | 'cod';
  itemsSummary: string[];
  total: number;
  giftNote: string;
}

interface BagDrawerProps {
  open: boolean;
  items: BagLineItem[];
  summary: BagSummary;
  giftNote: string;
  recentOrders: ConfirmedOrder[];
  onChangeGiftNote: (note: string) => void;
  onClose: () => void;
  onUpdateQty: (toyId: string, nextQty: number) => void;
  onToggleGiftWrap: (toyId: string) => void;
  onClearBag: () => void;
  onOrderConfirmed: (order: ConfirmedOrder) => void;
  onNotify: (msg: string) => void;
}

type DrawerStep = 'bag' | 'checkout' | 'confirmed' | 'orders';

const INITIAL_CHECKOUT: CheckoutFormFields = {
  fullName: '',
  phone: '',
  email: '',
  address: '',
  city: '',
  pinCode: '',
  paymentMethod: 'upi'
};

export function BagDrawer({
  open,
  items,
  summary,
  giftNote,
  recentOrders,
  onChangeGiftNote,
  onClose,
  onUpdateQty,
  onToggleGiftWrap,
  onClearBag,
  onOrderConfirmed,
  onNotify
}: BagDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('bag');
  const [form, setForm] = useState<CheckoutFormFields>(INITIAL_CHECKOUT);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [lastOrder, setLastOrder] = useState<ConfirmedOrder | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  useEffect(() => {
    if (open && step === 'confirmed' && items.length > 0) {
      setStep('bag');
    }
  }, [open, items.length, step]);

  if (!open) return null;

  const toyMap = new Map(TOYS.map((t) => [t.id, t]));
  const whatsappOrderText = buildWhatsAppOrderMessage(items, TOYS, summary, giftNote);

  const handleCopyList = async () => {
    if (!whatsappOrderText) {
      onNotify('Your Wishbox is empty.');
      return;
    }
    try {
      await navigator.clipboard.writeText(whatsappOrderText);
      onNotify('Itemized order summary copied!');
    } catch {
      onNotify('Unable to copy automatically.');
    }
  };

  const handleSendWhatsApp = () => {
    if (!whatsappOrderText) {
      onNotify('Add at least one toy to your Wishbox first.');
      return;
    }
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappOrderText)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateCheckoutForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    const orderId = generateOrderCode();
    const itemsSummary = items
      .filter((i) => i.qty > 0)
      .map((i) => {
        const t = toyMap.get(i.toyId);
        return t
          ? `${t.name} × ${i.qty}${i.giftWrap ? ' (Gift Wrapped)' : ''}`
          : '';
      })
      .filter(Boolean);

    const confirmed: ConfirmedOrder = {
      orderId,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      }),
      customerName: form.fullName.trim(),
      phone: form.phone.trim(),
      city: form.city.trim(),
      pinCode: form.pinCode.trim(),
      paymentMethod: form.paymentMethod,
      itemsSummary,
      total: summary.total,
      giftNote: giftNote.trim()
    };

    setErrors({});
    setLastOrder(confirmed);
    setForm(INITIAL_CHECKOUT);
    onOrderConfirmed(confirmed);
    setStep('confirmed');
  };

  return (
    <aside
      role="dialog"
      aria-modal="true"
      aria-label="Wishbox Drawer"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/55 backdrop-blur-xs"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-md bg-white h-full border-l border-slate-200 flex flex-col shadow-2xl">
        {/* Drawer Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-extrabold text-slate-900">
              {step === 'bag' && 'Your Wishbox'}
              {step === 'checkout' && 'Express Checkout'}
              {step === 'confirmed' && 'Order Confirmed'}
              {step === 'orders' && 'Recent Orders'}
            </h3>
            <p className="text-xs text-slate-500 tabular-nums">
              {step === 'bag' &&
                `${summary.totalItems} ${summary.totalItems === 1 ? 'item' : 'items'} selected`}
              {step === 'checkout' && `Order Total: ${formatINR(summary.total)}`}
              {step === 'confirmed' && 'Preparing workshop dispatch'}
              {step === 'orders' && `${recentOrders.length} saved receipts`}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {recentOrders.length > 0 && step !== 'orders' && (
              <button
                type="button"
                onClick={() => setStep('orders')}
                className="text-xs font-semibold text-blue-700 hover:underline px-2 py-1 cursor-pointer"
              >
                Orders ({recentOrders.length})
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Wishbox"
              className="w-9 h-9 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 inline-flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Free Shipping Bar (Bag Step) */}
        {step === 'bag' && (
          <div className="px-5 py-3 bg-slate-50 border-b border-slate-200">
            <div className="flex items-center justify-between text-xs font-medium text-slate-700 mb-1.5 tabular-nums">
              <span>
                {summary.totalItems === 0
                  ? `Free Pan-India shipping above ${formatINR(FREE_SHIPPING_THRESHOLD)}`
                  : summary.amountToFreeShipping === 0
                  ? 'Unlocked: Free Pan-India Shipping'
                  : `Add ${formatINR(summary.amountToFreeShipping)} more for Free Shipping`}
              </span>
              <span>{summary.freeShippingProgressPct}%</span>
            </div>
            <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-700 transition-all duration-300"
                style={{ width: `${summary.freeShippingProgressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
          {step === 'bag' && (
            <>
              {items.length === 0 ? (
                <div className="py-14 text-center space-y-3">
                  <Gift className="w-10 h-10 text-slate-300 mx-auto" aria-hidden="true" />
                  <p className="font-display font-bold text-slate-900">Your Wishbox is empty</p>
                  <p className="text-sm text-slate-500 max-w-xs mx-auto">
                    Add handcrafted toys from our catalog or try the 30-second Gift Finder.
                  </p>
                </div>
              ) : (
                <>
                  {items.map((item) => {
                    const toy = toyMap.get(item.toyId);
                    if (!toy) return null;
                    const lineTotal =
                      toy.price * item.qty + (item.giftWrap ? GIFT_WRAP_FEE * item.qty : 0);
                    return (
                      <div
                        key={toy.id}
                        className="p-3 rounded-xl border border-slate-200 bg-white space-y-2.5"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={toy.image}
                            alt={toy.name}
                            referrerPolicy="no-referrer"
                            className="w-16 h-12 rounded-lg object-cover bg-slate-900 shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="font-display text-sm font-bold text-slate-900 truncate">
                              {toy.name}
                            </p>
                            <p className="text-xs text-slate-500 tabular-nums">
                              {formatINR(toy.price)} each ·{' '}
                              <strong className="text-slate-900">{formatINR(lineTotal)}</strong>
                            </p>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              aria-label={`Decrease quantity of ${toy.name}`}
                              onClick={() => onUpdateQty(toy.id, item.qty - 1)}
                              className="w-7 h-7 rounded-md border border-slate-200 text-slate-700 hover:bg-slate-100 font-bold cursor-pointer"
                            >
                              −
                            </button>
                            <span className="w-6 text-center text-xs font-bold tabular-nums">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase quantity of ${toy.name}`}
                              onClick={() => onUpdateQty(toy.id, item.qty + 1)}
                              className="w-7 h-7 rounded-md border border-slate-200 text-slate-700 hover:bg-slate-100 font-bold cursor-pointer"
                            >
                              +
                            </button>
                            <button
                              type="button"
                              aria-label={`Remove ${toy.name}`}
                              onClick={() => onUpdateQty(toy.id, 0)}
                              className="w-7 h-7 rounded-md text-slate-400 hover:text-red-600 inline-flex items-center justify-center cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>

                        <label className="flex items-center gap-2 text-xs text-slate-600 pt-1 border-t border-slate-100 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={item.giftWrap}
                            onChange={() => onToggleGiftWrap(toy.id)}
                            className="accent-red-600 cursor-pointer"
                          />
                          <Gift className="w-3.5 h-3.5 text-red-600" aria-hidden="true" />
                          <span>
                            Add Cloth Gift Wrap (+{formatINR(GIFT_WRAP_FEE)}/item)
                          </span>
                        </label>
                      </div>
                    );
                  })}

                  <div className="pt-2">
                    <label
                      htmlFor="bag-gift-note"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Optional Handwritten Gift Note
                    </label>
                    <textarea
                      id="bag-gift-note"
                      rows={2}
                      value={giftNote}
                      onChange={(e) => onChangeGiftNote(e.target.value)}
                      placeholder="e.g. Happy 3rd Birthday Aarav! Love, Maasi"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400"
                    />
                  </div>
                </>
              )}
            </>
          )}

          {step === 'checkout' && (
            <form id="express-checkout-form" onSubmit={handleCheckoutSubmit} noValidate className="space-y-3.5">
              <button
                type="button"
                onClick={() => setStep('bag')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Back to Wishbox</span>
              </button>

              <div>
                <label htmlFor="chk-name" className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Name
                </label>
                <input
                  id="chk-name"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="e.g. Aarav Sharma"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
                {errors.fullName && (
                  <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="chk-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                    Recipient Phone / WhatsApp
                  </label>
                  <input
                    id="chk-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="chk-email" className="block text-xs font-semibold text-slate-700 mb-1">
                    Email for Receipt
                  </label>
                  <input
                    id="chk-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                  {errors.email && (
                    <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="chk-address" className="block text-xs font-semibold text-slate-700 mb-1">
                  Delivery Address
                </label>
                <textarea
                  id="chk-address"
                  rows={2}
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="House/Flat No, Street, Landmark"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
                {errors.address && (
                  <p className="text-xs text-red-600 mt-1">{errors.address}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="chk-city" className="block text-xs font-semibold text-slate-700 mb-1">
                    City
                  </label>
                  <input
                    id="chk-city"
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder="New Delhi"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                  {errors.city && (
                    <p className="text-xs text-red-600 mt-1">{errors.city}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="chk-pin" className="block text-xs font-semibold text-slate-700 mb-1">
                    PIN Code
                  </label>
                  <input
                    id="chk-pin"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={form.pinCode}
                    onChange={(e) => setForm({ ...form, pinCode: e.target.value })}
                    placeholder="110016"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm tabular-nums"
                  />
                  {errors.pinCode && (
                    <p className="text-xs text-red-600 mt-1">{errors.pinCode}</p>
                  )}
                </div>
              </div>

              <fieldset className="space-y-2 pt-1">
                <legend className="text-xs font-semibold text-slate-700 mb-1">
                  Payment Preference
                </legend>
                <label className="flex items-center gap-2.5 p-2.5 rounded-lg border border-slate-200 text-xs cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={form.paymentMethod === 'upi'}
                    onChange={() => setForm({ ...form, paymentMethod: 'upi' })}
                    className="accent-red-600"
                  />
                  <span className="font-medium text-slate-900">
                    UPI / Instant Payment Link (No extra fee)
                  </span>
                </label>
                <label className="flex items-center gap-2.5 p-2.5 rounded-lg border border-slate-200 text-xs cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={form.paymentMethod === 'cod'}
                    onChange={() => setForm({ ...form, paymentMethod: 'cod' })}
                    className="accent-red-600"
                  />
                  <span className="font-medium text-slate-900">
                    Cash on Delivery (Pay upon arrival)
                  </span>
                </label>
              </fieldset>
            </form>
          )}

          {step === 'confirmed' && lastOrder && (
            <div className="py-4 space-y-4">
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 space-y-1.5">
                <div className="flex items-center gap-2 font-display font-bold text-base">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" aria-hidden="true" />
                  <span>Order #{lastOrder.orderId} Confirmed</span>
                </div>
                <p className="text-xs text-emerald-800">
                  Preparing workshop dispatch for {lastOrder.customerName} ({lastOrder.city}{' '}
                  {lastOrder.pinCode}).
                </p>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 space-y-2 text-xs">
                <p className="font-semibold text-slate-900">Order Summary</p>
                <ul className="space-y-1 text-slate-600 list-disc pl-4">
                  {lastOrder.itemsSummary.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                {lastOrder.giftNote && (
                  <p className="text-slate-600 pt-1">
                    <strong>Gift Note:</strong> “{lastOrder.giftNote}”
                  </p>
                )}
                <div className="flex justify-between pt-2 border-t border-slate-100 font-bold text-slate-900 text-sm tabular-nums">
                  <span>Total ({lastOrder.paymentMethod === 'upi' ? 'UPI' : 'COD'})</span>
                  <span>{formatINR(lastOrder.total)}</span>
                </div>
              </div>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  `Hi CONCEPT HOUSE! Confirming Order #${lastOrder.orderId} (${formatINR(
                    lastOrder.total
                  )}) for ${lastOrder.customerName}, ${lastOrder.city} ${lastOrder.pinCode}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-4 py-3 rounded-lg"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Send Order Copy on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  setStep('bag');
                  onClose();
                }}
                className="w-full border border-slate-300 text-slate-800 hover:bg-slate-50 text-sm font-semibold px-4 py-2.5 rounded-lg cursor-pointer"
              >
                Continue Browsing
              </button>
            </div>
          )}

          {step === 'orders' && (
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => setStep('bag')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Back to Wishbox</span>
              </button>

              {recentOrders.map((ord) => (
                <div
                  key={ord.orderId}
                  className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 space-y-1.5 text-xs"
                >
                  <div className="flex justify-between font-bold text-slate-900 tabular-nums">
                    <span>Order #{ord.orderId}</span>
                    <span>{formatINR(ord.total)}</span>
                  </div>
                  <p className="text-slate-500">
                    {ord.createdAt} · {ord.city} ({ord.pinCode}) ·{' '}
                    {ord.paymentMethod.toUpperCase()}
                  </p>
                  <p className="text-slate-700">{ord.itemsSummary.join(', ')}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {(step === 'bag' || step === 'checkout') && items.length > 0 && (
          <div className="px-5 py-4 border-t border-slate-200 bg-white space-y-3">
            <div className="space-y-1 text-xs text-slate-600 tabular-nums">
              <div className="flex justify-between">
                <span>Subtotal ({summary.totalItems} items)</span>
                <span className="font-semibold text-slate-900">{formatINR(summary.subtotal)}</span>
              </div>
              {summary.giftWrapTotal > 0 && (
                <div className="flex justify-between">
                  <span>Cotton Gift Wrap</span>
                  <span className="font-semibold text-slate-900">
                    {formatINR(summary.giftWrapTotal)}
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Pan-India Shipping</span>
                <span className="font-semibold text-slate-900">
                  {summary.shippingFee === 0 ? 'FREE' : formatINR(summary.shippingFee)}
                </span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-slate-900 pt-1.5 border-t border-slate-100">
                <span>Total</span>
                <span>{formatINR(summary.total)}</span>
              </div>
            </div>

            {step === 'bag' ? (
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold text-sm py-3 rounded-lg transition-colors cursor-pointer min-h-[44px]"
                >
                  Proceed to Checkout
                </button>
                <button
                  type="button"
                  onClick={handleSendWhatsApp}
                  className="w-full inline-flex items-center justify-center gap-2 border border-slate-300 text-slate-800 hover:bg-slate-50 font-semibold text-xs py-2.5 rounded-lg cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                  <span>Order / Customize via WhatsApp</span>
                </button>
                <div className="grid grid-cols-2 gap-2 pt-0.5">
                  <button
                    type="button"
                    onClick={handleCopyList}
                    className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 py-1.5 cursor-pointer"
                  >
                    <ClipboardCopy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy List</span>
                  </button>
                  <button
                    type="button"
                    onClick={onClearBag}
                    className="text-xs font-medium text-slate-500 hover:text-red-600 py-1.5 cursor-pointer"
                  >
                    Clear Wishbox
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="submit"
                form="express-checkout-form"
                className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold text-sm py-3 rounded-lg transition-colors cursor-pointer min-h-[44px] tabular-nums"
              >
                Place Order · {formatINR(summary.total)}
              </button>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}
