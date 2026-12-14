import { useEffect } from 'react';
import { X } from 'lucide-react';

export type PolicyTopic = 'shipping' | 'safety' | 'privacy' | null;

interface PolicyModalProps {
  topic: PolicyTopic;
  onClose: () => void;
}

export function PolicyModal({ topic, onClose }: PolicyModalProps) {
  useEffect(() => {
    if (!topic) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [topic, onClose]);

  if (!topic) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="policy-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-xl bg-white border border-slate-200 rounded-2xl shadow-2xl p-6 space-y-4">
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-3">
          <h3 id="policy-modal-title" className="font-display text-xl font-bold text-slate-900">
            {topic === 'shipping' && 'Shipping & 7-Day Return Policy'}
            {topic === 'safety' && 'Child Safety Standards & Wood Care'}
            {topic === 'privacy' && 'Privacy & Store Terms'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close policy details"
            className="w-9 h-9 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 inline-flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {topic === 'shipping' && (
          <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
            <p>
              <strong className="text-slate-900">Dispatch Speed:</strong> Ready-to-ship toys dispatch within 24 business hours from our New Delhi workshop. Made-to-order pieces ship within 2–3 business days.
            </p>
            <p>
              <strong className="text-slate-900">Pan-India Delivery:</strong> Free shipping on all orders of ₹1,499 or more; ₹99 flat shipping below ₹1,499. Metro delivery typically takes 2–4 days; rest of India 4–7 days.
            </p>
            <p>
              <strong className="text-slate-900">7-Day Hassle-Free Returns:</strong> If a toy arrives damaged or isn’t right for your child’s stage, message us within 7 days of delivery for a free replacement or refund.
            </p>
          </div>
        )}

        {topic === 'safety' && (
          <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
            <p>
              <strong className="text-slate-900">Paint &amp; Finish Safety:</strong> All colored components use water-based pigments compliant with EN-71 Part 3 and Indian IS 9873 toy safety standards—free from lead, phthalates, and harsh solvents.
            </p>
            <p>
              <strong className="text-slate-900">Age Grading:</strong> Toys containing glass marbles (Curious Mind Marble Maze) are clearly labeled for ages 6+ and should be kept away from children under 3 years.
            </p>
            <p>
              <strong className="text-slate-900">Cleaning Care:</strong> Wipe hardwood toys with a lightly dampened cotton cloth and mild soap if needed, then dry immediately. Never submerge or place wooden toys in a dishwasher.
            </p>
          </div>
        )}

        {topic === 'privacy' && (
          <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
            <p>
              <strong className="text-slate-900">Order Details:</strong> Contact and delivery information submitted through checkout or inquiry forms is used solely to fulfill your CONCEPT HOUSE order or school quote.
            </p>
            <p>
              <strong className="text-slate-900">Local Wishbox Storage:</strong> Your Wishbox items and recent order receipts are stored locally in your browser for convenience and can be cleared anytime.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
