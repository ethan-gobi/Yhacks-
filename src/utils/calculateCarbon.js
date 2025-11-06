// Mock carbon calculation formulas for hackathon prototype
export const calculateTransportFootprint = ({ carKm, busKm, flights }) => {
  const carEmissionFactor = 0.192; // kg CO2e per km
  const busEmissionFactor = 0.089; // kg CO2e per km
  const flightEmissionFactor = 250; // kg CO2e per short-haul flight

  return carKm * carEmissionFactor + busKm * busEmissionFactor + flights * flightEmissionFactor;
};

export const calculateDietFootprint = (dietType) => {
  const dietFactors = {
    meat: 2200,
    vegetarian: 1700,
    vegan: 1500
  };

  return dietFactors[dietType] ?? dietFactors.meat;
};

export const calculateEnergyFootprint = ({ electricityKwh, renewableShare }) => {
  const gridFactor = 0.41; // kg CO2e per kWh
  const renewableReduction = renewableShare / 100 * 0.6; // max 60% reduction

  return electricityKwh * gridFactor * (1 - renewableReduction);
};

export const calculateTotalFootprint = (inputs) => {
  const transport = calculateTransportFootprint(inputs.transport);
  const diet = calculateDietFootprint(inputs.dietType);
  const energy = calculateEnergyFootprint(inputs.energy);

  return {
    transport: Number(transport.toFixed(1)),
    diet: Number(diet.toFixed(1)),
    energy: Number(energy.toFixed(1)),
    total: Number((transport + diet + energy).toFixed(1))
  };
};
