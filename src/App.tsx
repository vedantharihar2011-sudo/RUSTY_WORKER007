import { useEffect, useMemo, useState } from 'react';
import { BagDrawer, ConfirmedOrder } from './components/BagDrawer';
import { CatalogSection } from './components/CatalogSection';
import { ContactAndFooter } from './components/ContactAndFooter';
import { CraftAndReviewsSection } from './components/CraftAndReviewsSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PolicyModal, PolicyTopic } from './components/PolicyModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { TOYS } from './data/toys';
import {
  BagLineItem,
  CatalogFilters,
  calculateBagSummary
} from './utils/storeLogic';

const BAG_STORAGE_KEY = 'concepthouse_bag_v2';
const ORDERS_STORAGE_KEY = 'concepthouse_orders_v1';

function loadInitialBag(): BagLineItem[] {
  try {
    const raw = localStorage.getItem(BAG_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is BagLineItem =>
        item &&
        typeof item.toyId === 'string' &&
        TOYS.some((t) => t.id === item.toyId) &&
        Number.isInteger(item.qty) &&
        item.qty > 0
    );
  } catch {
    return [];
  }
}

function loadInitialOrders(): ConfirmedOrder[] {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [bagItems, setBagItems] = useState<BagLineItem[]>(loadInitialBag);
  const [recentOrders, setRecentOrders] = useState<ConfirmedOrder[]>(loadInitialOrders);
  const [giftNote, setGiftNote] = useState('');
  const [bagOpen, setBagOpen] = useState(false);
  const [giftFinderOpen, setGiftFinderOpen] = useState(false);
  const [policyTopic, setPolicyTopic] = useState<PolicyTopic>(null);
  const [toastMsg, setToastMsg] = useState('');

  const [filters, setFilters] = useState<CatalogFilters>({
    category: 'all',
    age: 'all',
    skill: 'all',
    query: '',
    sort: 'featured'
  });

  const [selectedToyId, setSelectedToyId] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    const params = new URLSearchParams(window.location.search);
    const id = params.get('toy');
    return id && TOYS.some((t) => t.id === id) ? id : null;
  });

  useEffect(() => {
    try {
      localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore storage errors
    }
  }, [bagItems]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(recentOrders));
    } catch {
      // Ignore storage errors
    }
  }, [recentOrders]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    if (selectedToyId) {
      url.searchParams.set('toy', selectedToyId);
    } else {
      url.searchParams.delete('toy');
    }
    window.history.replaceState({}, '', url.toString());
  }, [selectedToyId]);

  const notify = (msg: string) => {
    setToastMsg(msg);
  };

  useEffect(() => {
    if (!toastMsg) return;
    const timer = setTimeout(() => setToastMsg(''), 2600);
    return () => clearTimeout(timer);
  }, [toastMsg]);

  const bagSummary = useMemo(
    () => calculateBagSummary(bagItems, TOYS),
    [bagItems]
  );

  const selectedToy = useMemo(
    () => TOYS.find((t) => t.id === selectedToyId) || null,
    [selectedToyId]
  );

  const handleAddToBag = (toyId: string, qty = 1, giftWrap = false) => {
    const toy = TOYS.find((t) => t.id === toyId);
    setBagItems((prev) => {
      const existing = prev.find((item) => item.toyId === toyId);
      if (existing) {
        return prev.map((item) =>
          item.toyId === toyId
            ? {
                ...item,
                qty: item.qty + qty,
                giftWrap: item.giftWrap || giftWrap
              }
            : item
        );
      }
      return [...prev, { toyId, qty, giftWrap }];
    });
    notify(`Added ${qty} × ${toy ? toy.name : 'toy'} to your Wishbox`);
  };

  const handleUpdateQty = (toyId: string, nextQty: number) => {
    setBagItems((prev) =>
      nextQty <= 0
        ? prev.filter((item) => item.toyId !== toyId)
        : prev.map((item) =>
            item.toyId === toyId ? { ...item, qty: nextQty } : item
          )
    );
  };

  const handleToggleGiftWrap = (toyId: string) => {
    setBagItems((prev) =>
      prev.map((item) =>
        item.toyId === toyId ? { ...item, giftWrap: !item.giftWrap } : item
      )
    );
  };

  const handleClearBag = () => {
    setBagItems([]);
    setGiftNote('');
    notify('Wishbox cleared');
  };

  const handleOrderConfirmed = (order: ConfirmedOrder) => {
    setRecentOrders((prev) => [order, ...prev]);
    setBagItems([]);
    setGiftNote('');
    notify(`Order #${order.orderId} confirmed!`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        bagCount={bagSummary.totalItems}
        showAnnouncement={showAnnouncement}
        onDismissAnnouncement={() => setShowAnnouncement(false)}
        onOpenBag={() => setBagOpen(true)}
        onOpenGiftFinder={() => setGiftFinderOpen(true)}
      />

      <main className="flex-1">
        <HeroSection
          onSelectProduct={(id) => setSelectedToyId(id)}
          onOpenGiftFinder={() => setGiftFinderOpen(true)}
        />

        <CatalogSection
          filters={filters}
          onChangeFilters={setFilters}
          bagItems={bagItems}
          giftFinderOpen={giftFinderOpen}
          onToggleGiftFinder={() => setGiftFinderOpen((prev) => !prev)}
          onOpenProduct={(id) => setSelectedToyId(id)}
          onAddToBag={(id) => handleAddToBag(id, 1, false)}
        />

        <CraftAndReviewsSection
          onOpenSafetyPolicy={() => setPolicyTopic('safety')}
        />

        <ContactAndFooter
          onOpenPolicy={(topic) => setPolicyTopic(topic)}
          onNotify={notify}
        />
      </main>

      <ProductDetailModal
        toy={selectedToy}
        onClose={() => setSelectedToyId(null)}
        onAddToBag={handleAddToBag}
        onNotify={notify}
      />

      <BagDrawer
        open={bagOpen}
        items={bagItems}
        summary={bagSummary}
        giftNote={giftNote}
        recentOrders={recentOrders}
        onChangeGiftNote={setGiftNote}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onToggleGiftWrap={handleToggleGiftWrap}
        onClearBag={handleClearBag}
        onOrderConfirmed={handleOrderConfirmed}
        onNotify={notify}
      />

      <PolicyModal
        topic={policyTopic}
        onClose={() => setPolicyTopic(null)}
      />

      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-4 sm:left-6 z-50 bg-slate-900 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-lg shadow-lg border border-slate-700"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}
