import { useState } from 'react';
import { Gift, Menu, X } from 'lucide-react';

interface HeaderProps {
  bagCount: number;
  showAnnouncement: boolean;
  onDismissAnnouncement: () => void;
  onOpenBag: () => void;
  onOpenGiftFinder: () => void;
}

export function Header({
  bagCount,
  showAnnouncement,
  onDismissAnnouncement,
  onOpenBag,
  onOpenGiftFinder
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <div className="sticky top-0 z-40">
      {showAnnouncement && (
        <div className="bg-slate-900 text-slate-100 text-xs">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-8 flex items-center justify-between gap-4">
            <p className="truncate font-medium">
              Handcrafted in India · Free Pan-India shipping above ₹1,499 · EN-71 non-toxic finishes
            </p>
            <button
              type="button"
              onClick={onDismissAnnouncement}
              aria-label="Dismiss announcement"
              className="text-slate-300 hover:text-white p-1 shrink-0 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <header className="bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#home"
            className="font-display text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            CONCEPT HOUSE
          </a>

          {/* Zone 2: 4 concise single-line text navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <a
              href="#products"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Shop Toys
            </a>
            <a
              href="#products"
              onClick={() => onOpenGiftFinder()}
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Gift Finder
            </a>
            <a
              href="#about"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Craft &amp; Safety
            </a>
            <a
              href="#contact"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          {/* Zone 3: 1 primary action + mobile menu toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Open Wishbox (${bagCount} items)`}
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
            >
              <Gift className="w-4 h-4" aria-hidden="true" />
              <span>Wishbox</span>
              <span className="tabular-nums text-xs font-bold bg-red-600 text-white px-1.5 py-0.5 rounded">
                {bagCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="md:hidden border-t border-slate-200 bg-white px-4 py-3 flex flex-col gap-1"
          >
            <a
              href="#products"
              onClick={handleNavClick}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              Shop Toys
            </a>
            <a
              href="#products"
              onClick={() => {
                onOpenGiftFinder();
                handleNavClick();
              }}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              Gift Finder
            </a>
            <a
              href="#about"
              onClick={handleNavClick}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              Craft &amp; Safety
            </a>
            <a
              href="#contact"
              onClick={handleNavClick}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              Contact
            </a>
          </nav>
        )}
      </header>
    </div>
  );
}
