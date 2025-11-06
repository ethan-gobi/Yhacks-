import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

// Hero imagery uses gradient + cards to set tone
const Home = () => {
  useEffect(() => {
    document.title = 'Carbon Quest | Home';
  }, []);

  return (
    <section className="mx-auto max-w-5xl space-y-12">
      {/* Mission statement */}
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div className="space-y-6">
          <span className="inline-flex rounded-full bg-ocean-light px-4 py-1 text-xs font-semibold uppercase tracking-wide text-ocean-dark">
            SDG 11: Sustainable Cities & Communities
          </span>
          <h1 className="text-4xl font-bold text-slate-900 sm:text-5xl">
            Track your carbon footprint. Take action. Level up for the planet.
          </h1>
          <p className="text-lg text-slate-600">
            Carbon Quest turns climate action into a game. Earn XP, unlock streaks, and celebrate
            collective impact as you slash transport, diet, and energy emissions.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/calculator"
              className="rounded-full bg-brand px-6 py-3 text-white shadow-lg shadow-brand/40 transition hover:-translate-y-0.5 hover:bg-brand-dark"
            >
              Start Measuring
            </Link>
            <Link to="/insights" className="text-sm font-semibold text-ocean-dark underline">
              Explore community insights
            </Link>
          </div>
        </div>

        {/* Highlight cards */}
        <div className="grid gap-4">
          <div className="rounded-2xl bg-white/90 p-6 shadow-md">
            <h3 className="text-lg font-semibold text-slate-900">Why we built this</h3>
            <p className="mt-2 text-sm text-slate-600">
              We want climate action to feel collaborative and rewarding. Carbon Quest blends real
              carbon tracking with weekly missions so teams keep momentum long after the hackathon.
            </p>
          </div>
          <div className="rounded-2xl bg-gradient-to-r from-brand-light to-ocean-light p-6 shadow-md">
            <h3 className="text-lg font-semibold text-slate-900">Demo-ready features</h3>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-700">
              <li>Interactive calculator with mock emissions formulas</li>
              <li>Impact report with personalized sustainability tips</li>
              <li>Gamified dashboard and community insights for Vercel demo</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
