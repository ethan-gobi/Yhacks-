import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { calculateTotalFootprint } from '../utils/calculateCarbon.js';

// Calculator form collects mock lifestyle data
const Calculator = () => {
  const navigate = useNavigate();
  const [transport, setTransport] = useState({ carKm: 5000, busKm: 1200, flights: 2 });
  const [dietType, setDietType] = useState('meat');
  const [energy, setEnergy] = useState({ electricityKwh: 3200, renewableShare: 20 });
  const [results, setResults] = useState(null);

  useEffect(() => {
    document.title = 'Carbon Quest | Calculator';
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    const totals = calculateTotalFootprint({ transport, dietType, energy });
    setResults(totals);

    // Persist results for report page demo
    sessionStorage.setItem(
      'carbon-quest-latest',
      JSON.stringify({ totals, inputs: { transport, dietType, energy } })
    );

    // Navigate to the impact report for deeper storytelling
    navigate('/report');
  };

  return (
    <section className="mx-auto max-w-5xl space-y-10">
      <header className="space-y-3">
        <h2 className="text-3xl font-bold text-slate-900">Estimate your annual footprint</h2>
        <p className="text-sm text-slate-600">
          Enter ballpark lifestyle info. Our prototype uses transparent mock multipliers inspired by
          EPA and IPCC datasets to surface quick wins.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="grid gap-8 rounded-3xl bg-white p-8 shadow-lg">
        {/* Transportation inputs */}
        <section className="space-y-4">
          <h3 className="text-lg font-semibold text-slate-900">Transportation</h3>
          <div className="grid gap-4 md:grid-cols-3">
            <label className="flex flex-col text-sm font-medium text-slate-600">
              Car travel (km/year)
              <input
                type="number"
                min="0"
                value={transport.carKm}
                onChange={(e) => setTransport({ ...transport, carKm: Number(e.target.value) })}
                className="mt-1 rounded-lg border border-slate-200 px-3 py-2 focus:border-brand focus:outline-none"
              />
            </label>
            <label className="flex flex-col text-sm font-medium text-slate-600">
              Bus or rail (km/year)
              <input
                type="number"
                min="0"
                value={transport.busKm}
                onChange={(e) => setTransport({ ...transport, busKm: Number(e.target.value) })}
                className="mt-1 rounded-lg border border-slate-200 px-3 py-2 focus:border-brand focus:outline-none"
              />
            </label>
            <label className="flex flex-col text-sm font-medium text-slate-600">
              Flights per year
              <input
                type="number"
                min="0"
                value={transport.flights}
                onChange={(e) => setTransport({ ...transport, flights: Number(e.target.value) })}
                className="mt-1 rounded-lg border border-slate-200 px-3 py-2 focus:border-brand focus:outline-none"
              />
            </label>
          </div>
        </section>

        {/* Diet inputs */}
        <section className="space-y-3">
          <h3 className="text-lg font-semibold text-slate-900">Diet</h3>
          <div className="flex flex-wrap gap-3">
            {['meat', 'vegetarian', 'vegan'].map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setDietType(option)}
                className={`rounded-full px-5 py-2 text-sm font-medium capitalize transition ${
                  dietType === option
                    ? 'bg-ocean-dark text-white shadow-md shadow-ocean-dark/30'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </section>

        {/* Energy inputs */}
        <section className="space-y-4">
          <h3 className="text-lg font-semibold text-slate-900">Home energy</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="flex flex-col text-sm font-medium text-slate-600">
              Electricity use (kWh/year)
              <input
                type="number"
                min="0"
                value={energy.electricityKwh}
                onChange={(e) => setEnergy({ ...energy, electricityKwh: Number(e.target.value) })}
                className="mt-1 rounded-lg border border-slate-200 px-3 py-2 focus:border-brand focus:outline-none"
              />
            </label>
            <label className="flex flex-col text-sm font-medium text-slate-600">
              Renewable share (%)
              <input
                type="number"
                min="0"
                max="100"
                value={energy.renewableShare}
                onChange={(e) => setEnergy({ ...energy, renewableShare: Number(e.target.value) })}
                className="mt-1 rounded-lg border border-slate-200 px-3 py-2 focus:border-brand focus:outline-none"
              />
            </label>
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="submit"
            className="rounded-full bg-brand px-6 py-3 text-white shadow-lg shadow-brand/40 transition hover:-translate-y-0.5 hover:bg-brand-dark"
          >
            Calculate & View Impact
          </button>
          <p className="text-xs text-slate-500">
            We surface estimates in kg CO2e/year. Dial inputs live during the demo to show instant
            feedback.
          </p>
        </div>
      </form>

      {/* Inline preview of results to confirm calculation */}
      {results && (
        <aside className="grid gap-4 rounded-2xl bg-white/80 p-6 text-sm text-slate-600 shadow-sm">
          <h4 className="text-base font-semibold text-slate-900">Latest estimate (kg CO2e/year)</h4>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg bg-brand-light/40 px-4 py-3 text-center">
              <p className="text-xs uppercase tracking-wide text-brand-dark">Transport</p>
              <p className="text-lg font-semibold text-slate-900">{results.transport}</p>
            </div>
            <div className="rounded-lg bg-ocean-light/40 px-4 py-3 text-center">
              <p className="text-xs uppercase tracking-wide text-ocean-dark">Diet</p>
              <p className="text-lg font-semibold text-slate-900">{results.diet}</p>
            </div>
            <div className="rounded-lg bg-white px-4 py-3 text-center shadow-inner">
              <p className="text-xs uppercase tracking-wide text-slate-500">Energy</p>
              <p className="text-lg font-semibold text-slate-900">{results.energy}</p>
            </div>
            <div className="rounded-lg bg-slate-900 px-4 py-3 text-center text-white">
              <p className="text-xs uppercase tracking-wide text-white/80">Total</p>
              <p className="text-lg font-semibold">{results.total}</p>
            </div>
          </div>
        </aside>
      )}
    </section>
  );
};

export default Calculator;
