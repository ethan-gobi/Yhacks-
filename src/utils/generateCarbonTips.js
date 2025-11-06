// Mock personalization engine returning themed tips
const tipLibrary = {
  transport: [
    {
      title: 'Swap solo drives for carpools',
      description: 'Share your commute 2x per week to save ~300 kg CO2e annually.'
    },
    {
      title: 'Upgrade your micromobility',
      description: 'Try biking short errands under 5 km to unlock the Wheel Whisperer badge.'
    }
  ],
  diet: [
    {
      title: 'Plant-powered Tuesdays',
      description: 'Plan meatless lunches on Tuesdays to reduce your footprint and earn streak boosts.'
    },
    {
      title: 'Batch cook seasonal veggies',
      description: 'Batch cooking local produce cuts waste and keeps your leaderboard XP climbing.'
    }
  ],
  energy: [
    {
      title: 'Audit phantom loads',
      description: 'Unplug idle electronics to save up to 10% of home energy emissions.'
    },
    {
      title: 'Program a smart thermostat',
      description: 'Automate night setbacks to trim heating emissions without lifting a finger.'
    }
  ]
};

export const generateCarbonTips = ({ transport, diet, energy }) => {
  const tipPool = [];

  if (transport > diet && transport > energy) {
    tipPool.push(...tipLibrary.transport);
  } else if (diet > transport && diet > energy) {
    tipPool.push(...tipLibrary.diet);
  } else {
    tipPool.push(...tipLibrary.energy);
  }

  // Always add one cross-domain tip to feel holistic
  tipPool.push(tipLibrary.diet[0]);

  return tipPool.slice(0, 3);
};

export default generateCarbonTips;
