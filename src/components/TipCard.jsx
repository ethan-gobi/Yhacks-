import React from 'react';

// Simple tip card used on report page
const TipCard = ({ title, description }) => {
  return (
    <article className="rounded-xl border border-brand-light bg-white/90 p-4 shadow-sm">
      <h4 className="mb-1 text-sm font-semibold text-brand-dark">{title}</h4>
      <p className="text-sm text-slate-600">{description}</p>
    </article>
  );
};

export default TipCard;
