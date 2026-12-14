import { useEffect, useState } from 'react';
import { Check, Link2, MessageCircle, ShieldCheck, Star, X } from 'lucide-react';
import { GIFT_WRAP_FEE, ToyProduct, WHATSAPP_NUMBER } from '../data/toys';
import { formatINR } from '../utils/storeLogic';
import { ToySceneSvg } from './ToySceneSvg';

interface ProductDetailModalProps {
  toy: ToyProduct | null;
  onClose: () => void;
  onAddToBag: (toyId: string, qty: number, giftWrap: boolean) => void;
  onNotify: (message: string) => void;
}

export function ProductDetailModal({
  toy,
  onClose,
  onAddToBag,
  onNotify
}: ProductDetailModalProps) {
  const [qty, setQty] = useState(1);
  const [giftWrap, setGiftWrap] = useState(false);
  const [mediaMode, setMediaMode] = useState<'photo' | 'play'>('photo');
  const [infoTab, setInfoTab] = useState<'box' | 'benefits' | 'reviews'>('box');
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    setQty(1);
    setGiftWrap(false);
    setMediaMode('photo');
    setInfoTab('box');
    setCopiedLink(false);
  }, [toy?.id]);

  useEffect(() => {
    if (!toy) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [toy, onClose]);

  if (!toy) return null;

  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}?toy=${toy.id}`
      : `?toy=${toy.id}`;

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      onNotify(`Share link copied for ${toy.name}`);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      onNotify('Copy link from your browser address bar');
    }
  };

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi CONCEPT HOUSE! I'd like to inquire about "${toy.name}" (${formatINR(
      toy.price
    )}) — ${shareUrl}`
  )}`;

  const totalLinePrice = toy.price * qty + (giftWrap ? GIFT_WRAP_FEE * qty : 0);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-2xl shadow-2xl">
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-slate-200 px-5 py-3.5 flex items-center justify-between gap-4">
          <div className="text-xs font-medium text-slate-500 truncate">
            {toy.categoryLabel} · Ages {toy.ageLabel} · {toy.dispatchEta}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                  <span>Copied Link</span>
                </>
              ) : (
                <>
                  <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy Share Link</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="w-9 h-9 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 inline-flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left Media & Technical Specs */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-900 border border-slate-200">
              {mediaMode === 'photo' || !toy.sceneKey ? (
                <img
                  src={toy.image}
                  alt={toy.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <ToySceneSvg scene={toy.sceneKey} />
              )}
            </div>

            {toy.sceneKey && (
              <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => setMediaMode('photo')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                    mediaMode === 'photo'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Studio Photo
                </button>
                <button
                  type="button"
                  onClick={() => setMediaMode('play')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                    mediaMode === 'play'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  How Kids Play
                </button>
              </div>
            )}

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-xs text-slate-600">
              <div className="flex items-center gap-1.5 font-semibold text-slate-900">
                <ShieldCheck className="w-4 h-4 text-blue-700" aria-hidden="true" />
                <span>Materials, Size &amp; Child Safety</span>
              </div>
              <p>
                <strong className="text-slate-900">Timber &amp; Finish:</strong> {toy.materials}
              </p>
              <p>
                <strong className="text-slate-900">Dimensions:</strong> {toy.dimensions}
              </p>
              <p>
                <strong className="text-slate-900">Safety Standard:</strong> {toy.safety}
              </p>
              <p>
                <strong className="text-slate-900">Care:</strong> {toy.care}
              </p>
            </div>
          </div>

          {/* Right Purchase Module */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-1.5">
                <span>{toy.skills.join(' · ')}</span>
                <span>·</span>
                <span className="font-semibold text-slate-800">{toy.availability}</span>
              </div>
              <h2
                id="pdp-modal-title"
                className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight"
              >
                {toy.name}
              </h2>

              <div className="flex items-center justify-between gap-4 mt-3">
                <span className="font-display text-2xl font-extrabold text-slate-900 tabular-nums">
                  {formatINR(toy.price)}
                </span>
                <div className="flex items-center gap-1.5 text-xs text-slate-600 tabular-nums">
                  <Star className="w-4 h-4 fill-amber-500 text-amber-500" aria-hidden="true" />
                  <span className="font-bold text-slate-900">{toy.rating.toFixed(1)}</span>
                  <span>({toy.reviewCount} parent reviews)</span>
                </div>
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">{toy.desc}</p>

            {/* Gift Wrap Toggle */}
            <label className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer hover:border-slate-300">
              <input
                type="checkbox"
                checked={giftWrap}
                onChange={(e) => setGiftWrap(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-red-600 cursor-pointer"
              />
              <div className="text-xs leading-relaxed">
                <span className="font-semibold text-slate-900 block">
                  Add Reusable Cotton Gift Wrap (+{formatINR(GIFT_WRAP_FEE)} per item)
                </span>
                <span className="text-slate-500">
                  Wrapped in hand-stamped muslin with woven ribbon and handwritten note card.
                </span>
              </div>
            </label>

            {/* Contiguous Quantity + Buy CTA */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="inline-flex items-center border border-slate-300 rounded-lg bg-white min-h-[44px]">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="px-3.5 py-2 text-slate-700 hover:bg-slate-100 font-bold cursor-pointer"
                >
                  −
                </button>
                <span className="px-3 text-sm font-bold text-slate-900 tabular-nums">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="px-3.5 py-2 text-slate-700 hover:bg-slate-100 font-bold cursor-pointer"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToBag(toy.id, qty, giftWrap);
                  onClose();
                }}
                className="flex-1 min-w-[180px] bg-red-600 hover:bg-red-700 text-white font-semibold text-sm px-5 py-3 rounded-lg transition-colors cursor-pointer min-h-[44px] tabular-nums"
              >
                Add to Wishbox · {formatINR(totalLinePrice)}
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-lg border border-slate-300 text-slate-800 hover:bg-slate-50 text-xs sm:text-sm font-semibold min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                <span>Ask on WhatsApp</span>
              </a>
            </div>

            {/* Structured Info Tabs */}
            <div className="border-t border-slate-200 pt-4">
              <div
                role="tablist"
                aria-label="Product details tabs"
                className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg mb-4"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={infoTab === 'box'}
                  onClick={() => setInfoTab('box')}
                  className={`flex-1 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                    infoTab === 'box'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  What’s in the Box
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={infoTab === 'benefits'}
                  onClick={() => setInfoTab('benefits')}
                  className={`flex-1 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                    infoTab === 'benefits'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Learning Benefits
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={infoTab === 'reviews'}
                  onClick={() => setInfoTab('reviews')}
                  className={`flex-1 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                    infoTab === 'reviews'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Reviews ({toy.reviews.length})
                </button>
              </div>

              {infoTab === 'box' && (
                <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                  {toy.whatsInBox.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              )}

              {infoTab === 'benefits' && (
                <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                  {toy.benefits.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              )}

              {infoTab === 'reviews' && (
                <div className="space-y-3">
                  {toy.reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-semibold text-slate-900">
                          {rev.author} · {rev.city}
                        </span>
                        <span className="text-slate-500">{rev.date}</span>
                      </div>
                      <p className="text-slate-500 mb-1.5">{rev.role}</p>
                      <p className="text-slate-700 leading-relaxed">“{rev.comment}”</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
