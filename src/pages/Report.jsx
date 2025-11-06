import React, { useEffect, useMemo, useState } from 'react';
import TipCard from '../components/TipCard.jsx';
import { generateCarbonTips } from '../utils/generateCarbonTips.js';

// Utility to load latest calculator payload from session storage
const loadLatestFootprint = () => {
  const stored = sessionStorage.getItem('carbon-quest-latest');
  if (!stored) {
    return {
      totals: { transport: 1400, diet: 2000, energy: 1100, total: 4500 },
      inputs: {
        transport: { carKm: 4200, busKm: 900, flights: 3 },
        dietType: 'meat',
        energy: { electricityKwh: 3200, renewableShare: 15 }
      }
    };
  }
  try {
    return JSON.parse(stored);
  } catch (error) {
    console.error('Unable to parse stored footprint', error);
    return {
      totals: { transport: 1400, diet: 2000, energy: 1100, total: 4500 },
      inputs: {
        transport: { carKm: 4200, busKm: 900, flights: 3 },
        dietType: 'meat',
        energy: { electricityKwh: 3200, renewableShare: 15 }
      }
    };
  }
};

// Impact report blends visual summary + tailored tips
const Report = () => {
  const [payload, setPayload] = useState(loadLatestFootprint);

  useEffect(() => {
    document.title = 'Carbon Quest | Impact Report';
  }, []);

  const breakdown = payload?.totals ?? { transport: 0, diet: 0, energy: 0, total: 0 };

  const progressData = useMemo(() => {
    const total = breakdown.total || 1;
    return [
      { label: 'Transport', value: breakdown.transport, color: 'bg-brand' },
      { label: 'Diet', value: breakdown.diet, color: 'bg-ocean-dark' },
      { label: 'Energy', value: breakdown.energy, color: 'bg-slate-600' }
    ].map((segment) => ({
      ...segment,
      percent: Math.round((segment.value / total) * 100)
    }));
  }, [breakdown]);

  const tips = useMemo(
    () =>
      generateCarbonTips({
        transport: breakdown.transport,
        diet: breakdown.diet,
        energy: breakdown.energy
      }),
    [breakdown]
  );

  return (
    <section className="mx-auto max-w-5xl space-y-10">
      <header className="space-y-2">
        <h2 className="text-3xl font-bold text-slate-900">Your impact snapshot</h2>
        <p className="text-sm text-slate-600">
          This report highlights where your carbon emissions concentrate and pairs the insights with
          actionable tips so you can gamify your next steps.
        </p>
      </header>

      {/* Visual progress summary */}
      <div className="grid gap-6 rounded-3xl bg-white p-8 shadow-lg md:grid-cols-2">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-slate-900">Annual emissions breakdown</h3>
          <p className="text-sm text-slate-600">
            Total estimated footprint: <strong>{breakdown.total}</strong> kg CO2e/year
          </p>

          <div className="space-y-3">
            {progressData.map((item) => (
              <div key={item.label} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-semibold uppercase text-slate-500">
                  <span>{item.label}</span>
                  <span>{item.value} kg ({item.percent}%)</span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={`h-full ${item.color}`}
                    style={{ width: `${item.percent}%` }}
                    aria-label={`${item.label} contribution`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl bg-gradient-to-br from-brand-light to-ocean-light p-6 text-slate-800">
            <h3 className="text-lg font-semibold">Gamified action plan</h3>
            <p className="mt-2 text-sm">
              Lock in a seven-day streak by completing two missions linked below and logging your
              updated footprint. Each mission delivers bonus XP proportional to carbon savings.
            </p>
            <button
              type="button"
              onClick={() => setPayload(loadLatestFootprint())}
              className="mt-4 rounded-full bg-white px-5 py-2 text-sm font-semibold text-brand-dark shadow-sm"
            >
              Refresh with latest calculator data
            </button>
          </div>

          <div className="space-y-3">
            <h4 className="text-base font-semibold text-slate-900">Personalized sustainability tips</h4>
            <div className="grid gap-3 sm:grid-cols-2">
              {tips.map((tip) => (
                <TipCard key={tip.title} title={tip.title} description={tip.description} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Report;
