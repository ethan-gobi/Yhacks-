import React from 'react';

// Helper map for accent color tokens so Tailwind can pick them up during build
const accentStyles = {
  brand: {
    background: 'bg-brand-light/60',
    text: 'text-brand-dark'
  },
  ocean: {
    background: 'bg-ocean-light/60',
    text: 'text-ocean-dark'
  }
};

// Generic content card with consistent spacing and styling
const Card = ({ title, icon, children, accent = 'brand' }) => {
  const accentClass = accentStyles[accent] || accentStyles.brand;

  return (
    <section className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      {/* Decorative accent ring */}
      <div className={`absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full text-xl ${accentClass.background} ${accentClass.text}`}>
        {icon}
      </div>

      <div className="pr-20">
        {title && <h3 className="mb-3 text-lg font-semibold text-slate-900">{title}</h3>}
        <div className="space-y-3 text-sm text-slate-600">{children}</div>
      </div>
    </section>
  );
};

export default Card;
