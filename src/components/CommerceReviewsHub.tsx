import React, { useState } from 'react';
import { Star, ShoppingBag, TrendingUp, Loader2, Download } from 'lucide-react';
import { downloadTextFile } from '../utils/exporters';

export const CommerceReviewsHub: React.FC = () => {
  const [platform, setPlatform] = useState<'Shopify' | 'WooCommerce' | 'WordPress'>('Shopify');
  const [monthlyOrders, setMonthlyOrders] = useState<number>(420);
  const [delayDays, setDelayDays] = useState<number>(10);
  const [incentiveOffer, setIncentiveOffer] = useState<'10% Store Credit' | 'VIP Gift Entry' | 'No Incentive'>('10% Store Credit');

  const [growthBrief, setGrowthBrief] = useState<string>('');
  const [loadingBrief, setLoadingBrief] = useState<boolean>(false);
  const [briefError, setBriefError] = useState<string>('');

  // Real-time deterministic conversion math
  const baseRate = incentiveOffer === '10% Store Credit' ? 0.19 : incentiveOffer === 'VIP Gift Entry' ? 0.15 : 0.08;
  const timingFactor = delayDays >= 7 && delayDays <= 14 ? 1.15 : 0.9;
  const projectedReviewsPerMonth = Math.round(monthlyOrders * baseRate * timingFactor);
  const googleReviewsRouted = Math.round(projectedReviewsPerMonth * 0.42);
  const estimatedConversionLift = ((projectedReviewsPerMonth / Math.max(100, monthlyOrders)) * 18.5).toFixed(1);

  const handleGenerateCampaign = async () => {
    setLoadingBrief(true);
    setBriefError('');
    try {
      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'commerce',
          niche: `${platform} E-Commerce Store (${monthlyOrders} monthly orders)`,
          objective: `Generate ${projectedReviewsPerMonth} verified product & Google Reviews monthly via post-purchase automation, SEO rich snippets, and Instagram/Facebook Business Manager retargeting.`,
          context: `Delivery trigger: +${delayDays} days. Incentive: ${incentiveOffer}.`,
        }),
      });
      const data = (await res.json()) as { output?: string; error?: string };
      if (!res.ok || !data.output) {
        throw new Error(data.error || 'Failed to generate commerce campaign.');
      }
      setGrowthBrief(data.output);
    } catch (err: unknown) {
      setBriefError(err instanceof Error ? err.message : 'Request failed.');
    } finally {
      setLoadingBrief(false);
    }
  };

  const reviewSnippetCode = `<!-- ${platform} E-commerce Product Reviews & SEO JSON-LD Widget -->
<script type="application/ld+json">
{
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "RevenueOS Flagship Store SKU",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "${projectedReviewsPerMonth * 6}"
  }
}
</script>`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left: Post-Purchase & Review Conversion Optimizer */}
      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              04. E-Commerce, Product Reviews &amp; Reputation Engine
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Shopify · Shopify Apps · WooCommerce · WordPress · Google Review
            </p>
          </div>
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {(['Shopify', 'WooCommerce', 'WordPress'] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPlatform(p)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  platform === p ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
              <span>Monthly Store Order Volume</span>
              <span className="font-mono tabular-nums text-slate-900">{monthlyOrders} orders/mo</span>
            </div>
            <input
              type="range"
              min={50}
              max={2500}
              step={25}
              value={monthlyOrders}
              onChange={(e) => setMonthlyOrders(Number(e.target.value))}
              className="w-full accent-[#1E40AF]"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
              <span>Post-Purchase Automation Trigger Delay</span>
              <span className="font-mono tabular-nums text-slate-900">Day +{delayDays} after delivery</span>
            </div>
            <input
              type="range"
              min={3}
              max={21}
              value={delayDays}
              onChange={(e) => setDelayDays(Number(e.target.value))}
              className="w-full accent-[#1E40AF]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Review Conversion Optimization Incentive
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['10% Store Credit', 'VIP Gift Entry', 'No Incentive'] as const).map((inc) => (
                <button
                  key={inc}
                  type="button"
                  onClick={() => setIncentiveOffer(inc)}
                  className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors ${
                    incentiveOffer === inc
                      ? 'border-[#1E40AF] bg-[#1E40AF]/5 text-slate-900'
                      : 'border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  {inc}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Quantitative Output Grid */}
        <div className="grid grid-cols-3 gap-3 pt-2">
          <div className="p-3.5 rounded-lg border border-slate-200 bg-[#FAFAFA]">
            <div className="text-[11px] text-slate-500">Product Reviews / Mo</div>
            <div className="text-xl font-semibold text-slate-900 font-mono tabular-nums mt-1">
              {projectedReviewsPerMonth}
            </div>
          </div>
          <div className="p-3.5 rounded-lg border border-slate-200 bg-[#FAFAFA]">
            <div className="text-[11px] text-slate-500">Google Reviews Routed</div>
            <div className="text-xl font-semibold text-slate-900 font-mono tabular-nums mt-1">
              {googleReviewsRouted}
            </div>
          </div>
          <div className="p-3.5 rounded-lg border border-slate-200 bg-[#FAFAFA]">
            <div className="text-[11px] text-slate-500">Checkout Lift Est.</div>
            <div className="text-xl font-semibold text-emerald-700 font-mono tabular-nums mt-1">
              +{estimatedConversionLift}%
            </div>
          </div>
        </div>

        <div className="p-4 rounded-lg border border-slate-200 bg-[#FAFAFA] flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span>{platform} Product Review Integration &amp; Reputation Management</span>
            </div>
            <p className="text-xs text-slate-600 mt-1">
              Routes 4–5 star ratings to Google Review &amp; Shopify Apps SEO schema; routes 1–3 star feedback privately to support.
            </p>
          </div>
          <button
            type="button"
            onClick={() => downloadTextFile(`${platform.toLowerCase()}-review-schema.html`, reviewSnippetCode, 'text/html')}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            Export Widget
          </button>
        </div>
      </div>

      {/* Right: Growth Marketing, Facebook Business Manager, IG Automation & SEO */}
      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5">
        <div>
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200">
            <div>
              <h4 className="text-base font-semibold text-slate-900">
                Omnichannel Ecommerce &amp; B2B Marketing Matrix
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">
                Facebook Business Manager · Instagram Marketing Automation · SEO
              </p>
            </div>
            <button
              type="button"
              onClick={handleGenerateCampaign}
              disabled={loadingBrief}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-[#1E40AF] text-white hover:bg-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 disabled:opacity-60"
            >
              {loadingBrief ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <TrendingUp className="w-3.5 h-3.5" />}
              {loadingBrief ? 'Generating...' : 'Build Growth Strategy'}
            </button>
          </div>

          {briefError && (
            <div className="mt-4 p-3 rounded-lg border border-red-200 bg-red-50 text-xs text-red-800">
              {briefError}
            </div>
          )}

          {growthBrief ? (
            <div className="mt-4 p-4 rounded-lg bg-[#FAFAFA] border border-slate-200 text-xs text-slate-800 whitespace-pre-wrap leading-relaxed max-h-80 overflow-y-auto">
              {growthBrief}
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              <div className="p-3.5 rounded-lg border border-slate-200 bg-[#FAFAFA]">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
                  <ShoppingBag className="w-3.5 h-3.5 text-[#1E40AF]" />
                  <span>Ecommerce Website Development ({platform} &amp; WordPress)</span>
                </div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  High-speed product landing pages wired with E-commerce review generation, sticky upsell drawers, and server-side conversion tracking.
                </p>
              </div>

              <div className="p-3.5 rounded-lg border border-slate-200 bg-[#FAFAFA]">
                <div className="text-xs font-semibold text-slate-900">
                  Facebook Business Manager &amp; Instagram Marketing Automation
                </div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Facebook CAPI + Pixel event deduplication paired with Instagram Marketing Reels comment-to-DM checkout links for zero-friction social media marketing.
                </p>
              </div>

              <div className="p-3.5 rounded-lg border border-slate-200 bg-[#FAFAFA]">
                <div className="text-xs font-semibold text-slate-900">
                  Search Engine Optimization, B2B Marketing &amp; Internet Marketing
                </div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Automated Schema.org AggregateRating markup from verified Product Reviews Services boosts organic CTR while Digital Marketing Strategy retargeting captures abandoned carts.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="pt-3 border-t border-slate-200 text-[11px] text-slate-500">
          Covers: Marketing Strategy · Digital Marketing · Ecommerce Marketing · Marketing Automation · Facebook
        </div>
      </div>
    </div>
  );
};
