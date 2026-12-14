import { Star } from 'lucide-react';
import { CRAFT_STEPS, PARENT_REVIEWS } from '../data/toys';
import { ConceptHouseLogo } from './ConceptHouseLogo';

interface CraftAndReviewsSectionProps {
  onOpenSafetyPolicy: () => void;
}

export function CraftAndReviewsSection({
  onOpenSafetyPolicy
}: CraftAndReviewsSectionProps) {
  return (
    <section id="about" className="bg-slate-50 py-16 lg:py-20 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-14">
        {/* Craft & Story Header + Emblem */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-700">
              Craft &amp; Safety
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              How every CONCEPT HOUSE toy is made
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Founded in India, <strong>CONCEPT HOUSE</strong> creates small-batch wooden toys built to replace passive screen time with hands-on discovery.
            </p>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-start gap-4">
              <ConceptHouseLogo className="w-14 h-14 shrink-0" />
              <div className="space-y-1">
                <h3 className="font-display text-base font-bold text-slate-900">
                  Our Emblem &amp; Promise
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Our red sloping roof shelters a home of imagination, while the blue <strong>C</strong> and yellow <strong>H</strong> stand for <em>Curiosity</em> and <em>Harmony</em> working side by side.
                </p>
                <button
                  type="button"
                  onClick={onOpenSafetyPolicy}
                  className="text-xs font-semibold text-blue-700 hover:underline pt-1 cursor-pointer"
                >
                  Read EN-71 Safety &amp; Wood Care Standards
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CRAFT_STEPS.map((item) => (
              <article
                key={item.step}
                className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2"
              >
                <span className="font-display text-xs font-bold text-blue-700 tabular-nums">
                  {item.step}.
                </span>
                <h3 className="font-display text-base font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Adjacent Verified Parent & Educator Reviews */}
        <div className="pt-10 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-700 mb-1.5">
                Verified Families &amp; Schools
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                Trusted in playrooms and Montessori classrooms
              </h3>
            </div>
            <p className="text-xs font-medium text-slate-500 tabular-nums">
              4.9 ★ average across 219 verified reviews
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PARENT_REVIEWS.map((rev) => (
              <article
                key={rev.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-1" aria-label={`${rev.rating} out of 5 stars`}>
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-amber-500 text-amber-500"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">“{rev.comment}”</p>
                </div>

                <div className="pt-3 border-t border-slate-100 text-xs">
                  <p className="font-display font-bold text-slate-900">
                    {rev.author} · {rev.city}
                  </p>
                  <p className="text-slate-500 mt-0.5">{rev.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
