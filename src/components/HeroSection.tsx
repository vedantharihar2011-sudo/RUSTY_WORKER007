import { useState } from 'react';
import { ArrowRight, Compass, ShieldCheck } from 'lucide-react';
import { TOYS, ToyProduct } from '../data/toys';
import { formatINR } from '../utils/storeLogic';
import { SceneKey, ToySceneSvg } from './ToySceneSvg';

interface HeroSectionProps {
  onSelectProduct: (toyId: string) => void;
  onOpenGiftFinder: () => void;
}

const FEATURED_HERO_IDS = [
  'colorstack-blocks',
  'track-express',
  'skydart-rocket',
  'santa-workshop-box'
];

export function HeroSection({ onSelectProduct, onOpenGiftFinder }: HeroSectionProps) {
  const featuredToys: ToyProduct[] = FEATURED_HERO_IDS.map(
    (id) => TOYS.find((t) => t.id === id) || TOYS[0]
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'photo' | 'play'>('photo');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeToy = featuredToys[activeIndex];
  const activeScene: SceneKey = activeToy.sceneKey || 'blocks';

  return (
    <section id="home" className="bg-slate-50 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-700 mb-3">
              Handcrafted Indian Beechwood · Ages 1–12
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.08] [text-wrap:balance] mb-5">
              Thoughtful wooden toys for curious young minds
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-3">
              Every <strong>CONCEPT HOUSE</strong> toy is hand-sanded from seasoned timber and finished with water-based EN-71 pigments to build spatial logic, balance, and screen-free joy.
            </p>
            <p className="text-sm text-slate-500 italic mb-8">
              “A Home for Curious Minds — that’s CONCEPT HOUSE for you.”
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#products"
                className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold text-sm sm:text-base px-6 py-3 rounded-lg transition-colors min-h-[44px]"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#products"
                onClick={onOpenGiftFinder}
                className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 font-semibold text-sm sm:text-base px-5 py-3 rounded-lg transition-colors min-h-[44px]"
              >
                <Compass className="w-4 h-4 text-blue-700" aria-hidden="true" />
                <span>30-Sec Gift Finder</span>
              </a>
            </div>
          </div>

          {/* Right Featured Showcase Column */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex flex-col h-full">
              <div className="px-4 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-medium text-slate-500">
                  {activeToy.categoryLabel} · Ages {activeToy.ageLabel}
                </div>
                <div
                  role="tablist"
                  aria-label="Showcase view mode"
                  className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg shrink-0"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={viewMode === 'photo'}
                    onClick={() => setViewMode('photo')}
                    className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      viewMode === 'photo'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Studio Photo
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={viewMode === 'play'}
                    onClick={() => setViewMode('play')}
                    className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      viewMode === 'play'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Children at Play
                  </button>
                </div>
              </div>

              <div className="relative aspect-[4/3] bg-slate-900 overflow-hidden">
                {viewMode === 'photo' ? (
                  failedImages[activeToy.id] ? (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-slate-100 text-slate-700 p-6 text-center">
                      <ShieldCheck className="w-8 h-8 text-blue-700 mb-2" aria-hidden="true" />
                      <span className="font-display font-bold">{activeToy.name}</span>
                      <span className="text-xs text-slate-500 mt-1">{activeToy.materials}</span>
                    </div>
                  ) : (
                    <img
                      src={activeToy.image}
                      alt={`${activeToy.name} handcrafted wooden toy`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [activeToy.id]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  )
                ) : (
                  <ToySceneSvg scene={activeScene} />
                )}
              </div>

              <div className="p-4 flex flex-col gap-3 mt-auto bg-white">
                <div className="flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <h2 className="font-display text-base font-bold text-slate-900 truncate">
                      {activeToy.name}
                    </h2>
                    <p className="text-xs text-slate-500 truncate">{activeToy.outcomeLine}</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-display font-bold text-base text-slate-900 tabular-nums">
                      {formatINR(activeToy.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(activeToy.id)}
                      className="text-xs font-semibold text-blue-700 hover:text-blue-800 hover:underline cursor-pointer whitespace-nowrap"
                    >
                      View Details
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-1.5 pt-2 border-t border-slate-100">
                  {featuredToys.map((toy, idx) => (
                    <button
                      key={toy.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`px-2 py-1.5 text-xs font-medium rounded-md truncate transition-colors cursor-pointer ${
                        idx === activeIndex
                          ? 'bg-slate-900 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                      }`}
                    >
                      {toy.name.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Trust & Developmental Proof Strip */}
        <div className="mt-10 bg-white border border-slate-200 rounded-xl grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
          <div className="p-4 sm:p-5">
            <p className="font-display text-sm font-bold text-slate-900">EN-71 &amp; IS 9873 Safe</p>
            <p className="text-xs text-slate-500 mt-0.5">Water-based non-toxic pigments</p>
          </div>
          <div className="p-4 sm:p-5">
            <p className="font-display text-sm font-bold text-slate-900">Seasoned Beechwood</p>
            <p className="text-xs text-slate-500 mt-0.5">Hand-sanded 3 mm rounded corners</p>
          </div>
          <div className="p-4 sm:p-5">
            <p className="font-display text-sm font-bold text-slate-900 tabular-nums">24-Hr Dispatch</p>
            <p className="text-xs text-slate-500 mt-0.5 tabular-nums">Free shipping above ₹1,499</p>
          </div>
          <div className="p-4 sm:p-5">
            <p className="font-display text-sm font-bold text-slate-900 tabular-nums">4.9 ★ Parent Rated</p>
            <p className="text-xs text-slate-500 mt-0.5 tabular-nums">7-day hassle-free returns</p>
          </div>
        </div>
      </div>
    </section>
  );
}
