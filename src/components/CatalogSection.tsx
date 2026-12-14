import { useState } from 'react';
import { Compass, RotateCcw, Search, ShieldCheck, Star } from 'lucide-react';
import {
  AgeBracket,
  PlaySkill,
  TOYS,
  ToyCategory,
  ToyProduct
} from '../data/toys';
import {
  BagLineItem,
  CatalogFilters,
  SortOption,
  filterAndSortToys,
  formatINR,
  recommendGiftToys
} from '../utils/storeLogic';

interface CatalogSectionProps {
  filters: CatalogFilters;
  onChangeFilters: (next: CatalogFilters) => void;
  bagItems: BagLineItem[];
  giftFinderOpen: boolean;
  onToggleGiftFinder: () => void;
  onOpenProduct: (toyId: string) => void;
  onAddToBag: (toyId: string) => void;
}

const CATEGORY_TABS: { id: ToyCategory; label: string }[] = [
  { id: 'all', label: 'All Toys' },
  { id: 'building', label: 'Building & STEM' },
  { id: 'wooden', label: 'Wooden Classics' },
  { id: 'puzzles', label: 'Puzzles & Logic' },
  { id: 'gifts', label: 'Gift Sets' }
];

const AGE_OPTIONS: { value: AgeBracket; label: string }[] = [
  { value: 'all', label: 'All Ages (1–12 yrs)' },
  { value: '1-2', label: 'Ages 1–2 yrs' },
  { value: '2-4', label: 'Ages 2–4 yrs' },
  { value: '4-6', label: 'Ages 4–6 yrs' },
  { value: '6-8', label: 'Ages 6–8 yrs' },
  { value: '8-12', label: 'Ages 8–12 yrs' }
];

const SKILL_OPTIONS: { value: PlaySkill; label: string }[] = [
  { value: 'all', label: 'All Play Skills' },
  { value: 'Fine Motor', label: 'Fine Motor' },
  { value: 'Spatial Logic', label: 'Spatial Logic' },
  { value: 'Imaginative Play', label: 'Imaginative Play' },
  { value: 'Focus & Patience', label: 'Focus & Patience' }
];

export function CatalogSection({
  filters,
  onChangeFilters,
  bagItems,
  giftFinderOpen,
  onToggleGiftFinder,
  onOpenProduct,
  onAddToBag
}: CatalogSectionProps) {
  const [finderAge, setFinderAge] = useState<Exclude<AgeBracket, 'all'>>('2-4');
  const [finderSkill, setFinderSkill] = useState<PlaySkill>('Spatial Logic');
  const [finderBudget, setFinderBudget] = useState<'all' | '900' | '1400' | '2000'>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleToys = filterAndSortToys(TOYS, filters);
  const giftMatches = recommendGiftToys(TOYS, {
    age: finderAge,
    skill: finderSkill,
    maxBudget: finderBudget
  });

  const qtyById = new Map<string, number>();
  bagItems.forEach((item) => qtyById.set(item.toyId, item.qty));

  const resetFilters = () => {
    onChangeFilters({
      category: 'all',
      age: 'all',
      skill: 'all',
      query: '',
      sort: 'featured'
    });
  };

  const hasActiveFilters =
    filters.category !== 'all' ||
    filters.age !== 'all' ||
    filters.skill !== 'all' ||
    filters.query.trim() !== '' ||
    filters.sort !== 'featured';

  return (
    <section id="products" className="bg-white py-16 lg:py-20 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-700 mb-2">
              Handcrafted Catalog
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Toys built to grow with your child
            </h2>
          </div>

          <button
            type="button"
            onClick={onToggleGiftFinder}
            aria-expanded={giftFinderOpen}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold border transition-colors cursor-pointer shrink-0 min-h-[42px] ${
              giftFinderOpen
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-slate-50 text-slate-900 border-slate-300 hover:bg-slate-100'
            }`}
          >
            <Compass className="w-4 h-4" aria-hidden="true" />
            <span>{giftFinderOpen ? 'Hide Gift Finder' : 'Open 30-Sec Gift Finder'}</span>
          </button>
        </div>

        {/* Interactive 30-Second Gift Finder */}
        {giftFinderOpen && (
          <div
            aria-label="30-Second Gift Finder"
            className="mb-10 bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-6"
          >
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-slate-200">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Not sure which toy fits best?
                </h3>
                <p className="text-sm text-slate-600 mt-0.5">
                  Pick the child’s age, developmental focus, and budget for instant workshop picks.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full lg:w-auto">
                <div>
                  <label htmlFor="finder-age" className="block text-xs font-semibold text-slate-700 mb-1">
                    Child’s Age
                  </label>
                  <select
                    id="finder-age"
                    value={finderAge}
                    onChange={(e) => setFinderAge(e.target.value as Exclude<AgeBracket, 'all'>)}
                    className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900 min-h-[40px]"
                  >
                    {AGE_OPTIONS.filter((o) => o.value !== 'all').map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="finder-skill" className="block text-xs font-semibold text-slate-700 mb-1">
                    Play Focus
                  </label>
                  <select
                    id="finder-skill"
                    value={finderSkill}
                    onChange={(e) => setFinderSkill(e.target.value as PlaySkill)}
                    className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900 min-h-[40px]"
                  >
                    {SKILL_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="finder-budget" className="block text-xs font-semibold text-slate-700 mb-1">
                    Budget
                  </label>
                  <select
                    id="finder-budget"
                    value={finderBudget}
                    onChange={(e) =>
                      setFinderBudget(e.target.value as 'all' | '900' | '1400' | '2000')
                    }
                    className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900 min-h-[40px]"
                  >
                    <option value="all">Any Budget</option>
                    <option value="900">Under ₹900</option>
                    <option value="1400">Under ₹1,400</option>
                    <option value="2000">Under ₹2,000</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              {giftMatches.map((toy) => (
                <div
                  key={toy.id}
                  className="bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-3.5"
                >
                  <img
                    src={toy.image}
                    alt={toy.name}
                    referrerPolicy="no-referrer"
                    className="w-20 h-16 object-cover rounded-lg shrink-0 bg-slate-900"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-xs text-slate-500 truncate">
                      Ages {toy.ageLabel} · {toy.skills[0]}
                    </div>
                    <h4 className="font-display text-sm font-bold text-slate-900 truncate">
                      {toy.name}
                    </h4>
                    <div className="flex items-center justify-between gap-2 mt-1.5">
                      <span className="text-sm font-bold text-slate-900 tabular-nums">
                        {formatINR(toy.price)}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenProduct(toy.id)}
                          className="text-xs font-semibold text-slate-700 hover:text-slate-900 hover:underline cursor-pointer"
                        >
                          View
                        </button>
                        <button
                          type="button"
                          onClick={() => onAddToBag(toy.id)}
                          className="text-xs font-semibold bg-red-600 hover:bg-red-700 text-white px-2.5 py-1 rounded-md cursor-pointer"
                        >
                          Add
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Filter & Search Toolbar — All 5 Category Tabs Always Visible on Desktop */}
        <div className="space-y-3 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Toy Categories"
              className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto"
            >
              {CATEGORY_TABS.map((tab) => {
                const active = filters.category === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onChangeFilters({ ...filters, category: tab.id })}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-64 shrink-0">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label="Search handmade toys"
                placeholder="Search toys or skills..."
                value={filters.query}
                onChange={(e) => onChangeFilters({ ...filters, query: e.target.value })}
                className="w-full bg-white border border-slate-300 rounded-lg pl-9 pr-3 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 min-h-[40px]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5">
            <select
              aria-label="Filter by age group"
              value={filters.age}
              onChange={(e) =>
                onChangeFilters({ ...filters, age: e.target.value as AgeBracket })
              }
              className="bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs sm:text-sm text-slate-800 min-h-[40px]"
            >
              {AGE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by play skill"
              value={filters.skill}
              onChange={(e) =>
                onChangeFilters({ ...filters, skill: e.target.value as PlaySkill })
              }
              className="bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs sm:text-sm text-slate-800 min-h-[40px]"
            >
              {SKILL_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            <select
              aria-label="Sort products"
              value={filters.sort}
              onChange={(e) =>
                onChangeFilters({ ...filters, sort: e.target.value as SortOption })
              }
              className="col-span-2 sm:col-span-1 bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs sm:text-sm text-slate-800 min-h-[40px]"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline px-2 py-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Product Grid */}
        {visibleToys.length === 0 ? (
          <div className="border border-slate-200 rounded-2xl bg-slate-50 py-14 px-6 text-center">
            <p className="font-display text-lg font-bold text-slate-900">
              No handmade toys matched your filter
            </p>
            <p className="text-sm text-slate-600 mt-1 mb-5">
              Try clearing your search or expanding the age and skill filter.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold px-4 py-2.5 rounded-lg cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Reset All Filters</span>
              </button>
            )}
          </div>
        ) : (
          <div
            data-testid="products-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            {visibleToys.map((toy: ToyProduct) => {
              const qtyInBag = qtyById.get(toy.id) || 0;
              return (
                <article
                  key={toy.id}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <button
                    type="button"
                    onClick={() => onOpenProduct(toy.id)}
                    aria-label={`View details for ${toy.name}`}
                    className="block w-full aspect-[4/3] bg-slate-900 overflow-hidden cursor-pointer text-left"
                  >
                    {failedImages[toy.id] ? (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-slate-100 text-slate-700 p-6 text-center">
                        <ShieldCheck className="w-7 h-7 text-blue-700 mb-2" aria-hidden="true" />
                        <span className="font-display font-bold text-sm">{toy.name}</span>
                      </div>
                    ) : (
                      <img
                        src={toy.image}
                        alt={`${toy.name} handcrafted wooden toy`}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [toy.id]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                      />
                    )}
                  </button>

                  <div className="p-5 flex flex-col flex-1 gap-2.5">
                    {/* Zero-pill unboxed metadata */}
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="truncate">
                        {toy.categoryLabel} · Ages {toy.ageLabel}
                      </span>
                      <span className="font-semibold text-slate-700 whitespace-nowrap shrink-0">
                        {toy.availability}
                      </span>
                    </div>

                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-lg font-bold text-slate-900 leading-snug">
                        <button
                          type="button"
                          onClick={() => onOpenProduct(toy.id)}
                          className="text-left hover:text-blue-700 transition-colors cursor-pointer"
                        >
                          {toy.name}
                        </button>
                      </h3>
                      <span className="font-display text-lg font-extrabold text-slate-900 tabular-nums shrink-0">
                        {formatINR(toy.price)}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-slate-600 tabular-nums">
                      <Star
                        className="w-3.5 h-3.5 fill-amber-500 text-amber-500 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="font-semibold text-slate-900">{toy.rating.toFixed(1)}</span>
                      <span>·</span>
                      <span>{toy.reviewCount} reviews</span>
                      <span>·</span>
                      <span className="truncate text-slate-500">{toy.dispatchEta}</span>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed flex-1">
                      {toy.outcomeLine}
                    </p>

                    <div className="grid grid-cols-2 gap-2.5 pt-2">
                      <button
                        type="button"
                        onClick={() => onOpenProduct(toy.id)}
                        className="px-3.5 py-2.5 rounded-lg border border-slate-300 text-slate-800 hover:bg-slate-50 text-xs sm:text-sm font-semibold transition-colors cursor-pointer min-h-[42px] whitespace-nowrap"
                      >
                        Full Details
                      </button>
                      <button
                        type="button"
                        onClick={() => onAddToBag(toy.id)}
                        className="px-3.5 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer min-h-[42px] whitespace-nowrap tabular-nums"
                      >
                        {qtyInBag > 0 ? `In Wishbox (${qtyInBag}) +` : 'Add to Wishbox'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
