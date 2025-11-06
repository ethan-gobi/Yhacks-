import React from 'react';

// Compact leaderboard row for dashboard demo
const LeaderboardCard = ({ rank, name, points, isYou = false }) => {
  return (
    <div
      className={`flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm shadow-sm ${
        isYou ? 'bg-brand-light/50 text-brand-dark' : 'bg-white text-slate-700'
      }`}
    >
      <div className="flex items-center gap-3">
        <span className="text-lg font-semibold text-ocean-dark">#{rank}</span>
        <div>
          <p className="font-medium">{name}</p>
          {isYou && <span className="text-xs font-semibold uppercase text-brand-dark">You</span>}
        </div>
      </div>
      <p className="font-semibold text-slate-900">{points} XP</p>
    </div>
  );
};

export default LeaderboardCard;
