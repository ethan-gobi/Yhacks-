import React, { useEffect, useMemo } from 'react';

// Insights page visualizes community-level momentum
const Insights = () => {
  useEffect(() => {
    document.title = 'Carbon Quest | Insights';
  }, []);

  const communitySavings = useMemo(
    () => [
      { label: 'Transit swaps', value: 12.4 },
      { label: 'Plant-based meals', value: 8.1 },
      { label: 'Energy retrofits', value: 15.6 },
      { label: 'Waste reduction', value: 6.3 }
    ],
    []
  );

  const monthlyTrend = useMemo(
    () => [
      { month: 'Jan', value: 2.1 },
      { month: 'Feb', value: 3.5 },
      { month: 'Mar', value: 4.8 },
      { month: 'Apr', value: 6.2 },
      { month: 'May', value: 7.9 },
      { month: 'Jun', value: 9.4 }
    ],
    []
  );

  return (
    <section className="mx-auto max-w-6xl space-y-10">
      <header className="space-y-3">
        <h2 className="text-3xl font-bold text-slate-900">Community insights</h2>
        <p className="text-sm text-slate-600">
          Our pilot cohort has already prevented <strong>42.4 tons</strong> of CO2e from entering the
          atmosphere. These mock analytics show how Carbon Quest can scale civic climate action.
        </p>
      </header>

      <div className="grid gap-6 rounded-3xl bg-white p-8 shadow-lg lg:grid-cols-2">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-slate-900">CO2e savings by action theme</h3>
          <p className="text-sm text-slate-600">Tons of CO2e avoided in the last 90 days.</p>
          <div className="space-y-3">
            {communitySavings.map((item) => (
              <div key={item.label}>
                <div className="flex items-center justify-between text-xs font-semibold uppercase text-slate-500">
                  <span>{item.label}</span>
                  <span>{item.value.toFixed(1)} t</span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-brand"
                    style={{ width: `${item.value * 5}%` }}
                    aria-label={`${item.label} savings`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-slate-900">Monthly mission completions</h3>
          <p className="text-sm text-slate-600">Number of missions finished per 100 active users.</p>
          <div className="flex items-end gap-3 rounded-2xl bg-slate-50 p-6">
            {monthlyTrend.map((point) => (
              <div key={point.month} className="flex flex-1 flex-col items-center gap-2">
                <div
                  className="w-10 rounded-t-xl bg-ocean-dark"
                  style={{ height: `${point.value * 12}px` }}
                  aria-label={`${point.month} mission completions`}
                />
                <span className="text-xs font-semibold text-slate-500">{point.month}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-3xl bg-gradient-to-r from-ocean-light via-white to-brand-light p-8 shadow-lg">
        <h3 className="text-lg font-semibold text-slate-900">How we support SDG 11</h3>
        <p className="mt-3 text-sm text-slate-600">
          Carbon Quest equips residents with hyper-local missions, transparent tracking, and playful
          accountability loops. City teams can tailor missions to transit upgrades, energy retrofits,
          or food access goals to build inclusive and resilient neighborhoods.
        </p>
      </div>
    </section>
  );
};

export default Insights;
