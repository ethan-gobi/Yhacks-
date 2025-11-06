import React, { useEffect, useMemo, useState } from 'react';
import Card from '../components/Card.jsx';
import LeaderboardCard from '../components/LeaderboardCard.jsx';
import missions from '../data/missions.json';
import leaderboard from '../data/leaderboard.json';

// Dashboard simulates ongoing engagement loops
const Dashboard = () => {
  const [xp, setXp] = useState(4320);
  const weeklyTarget = 5000;

  useEffect(() => {
    document.title = 'Carbon Quest | Dashboard';
  }, []);

  const progress = useMemo(() => Math.min(Math.round((xp / weeklyTarget) * 100), 100), [xp]);

  return (
    <section className="mx-auto max-w-6xl space-y-10">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Your Climate Quest</h2>
          <p className="text-sm text-slate-600">
            Maintain streaks, earn badges, and collaborate with peers to shrink your footprint.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setXp((value) => Math.min(value + 120, weeklyTarget))}
          className="self-start rounded-full bg-ocean-dark px-5 py-2 text-sm font-semibold text-white shadow-md shadow-ocean-dark/30"
        >
          Log a new action (+120 XP)
        </button>
      </header>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card title="Weekly streak" icon="🔥">
          <p>
            You are on a <strong>6-week streak</strong>. Keep logging actions to secure the "City
            Shaper" badge upgrade.
          </p>
          <div className="overflow-hidden rounded-full bg-slate-200">
            <div className="h-3 w-3/4 rounded-full bg-brand" aria-label="Streak progress" />
          </div>
        </Card>

        <Card title="Badge case" icon="🎖" accent="ocean">
          <p>Unlocked badges:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>Transit Transformer</li>
            <li>Local Foodie</li>
            <li>Energy Sleuth</li>
          </ul>
        </Card>

        <Card title="XP progress" icon="⭐">
          <p>
            {xp} / {weeklyTarget} XP toward this week's community challenge.
          </p>
          <div className="overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-3 rounded-full bg-ocean-dark"
              style={{ width: `${progress}%` }}
              aria-label="XP progress"
            />
          </div>
          <p className="text-xs text-slate-500">Hit 5,000 XP to unlock the "Metro Guardian" title.</p>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4 rounded-3xl bg-white p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900">Leaderboard</h3>
            <span className="text-xs font-semibold uppercase text-ocean-dark">Top 5</span>
          </div>
          <div className="space-y-3">
            {leaderboard.map((entry) => (
              <LeaderboardCard
                key={entry.rank}
                rank={entry.rank}
                name={entry.name}
                points={entry.points}
                isYou={entry.name === 'You'}
              />
            ))}
          </div>
        </div>

        <div className="space-y-4 rounded-3xl bg-white p-6 shadow-lg">
          <h3 className="text-lg font-semibold text-slate-900">Weekly missions</h3>
          <p className="text-sm text-slate-600">
            Tackle missions to boost your streak and earn bonus XP. Each mission aligns with SDG 11
            goals around mobility, food systems, and energy.
          </p>
          <div className="space-y-3">
            {missions.map((mission) => (
              <div key={mission.id} className="rounded-2xl border border-slate-200 p-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-slate-900">{mission.title}</h4>
                  <span className="text-xs font-semibold text-brand-dark">+{mission.xp} XP</span>
                </div>
                <p className="mt-1 text-sm text-slate-600">{mission.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
