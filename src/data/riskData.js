export const metrics = ["Exposure", "Loss", "Incident", "Protection Gap", "Insurance"];

export const layers = {
  Demography: ["Population Density", "Age Distribution", "Urban/Rural Split"],
  Economy: ["GDP per Capita", "Poverty Rate", "Employment Rate"],
  Population: ["Total Population", "Growth Rate", "Migration Index"],
  Infrastructure: ["Road Network", "Healthcare Access", "Energy Grid"],
  Environment: ["Flood Risk", "Drought Index", "Seismic Activity"],
};

export const jurisdictions = [
  { id: "USA", name: "United States" },
  { id: "GBR", name: "United Kingdom" },
  { id: "DEU", name: "Germany" },
  { id: "FRA", name: "France" },
  { id: "CHN", name: "China" },
  { id: "IND", name: "India" },
  { id: "BRA", name: "Brazil" },
  { id: "AUS", name: "Australia" },
  { id: "ZAF", name: "South Africa" },
  { id: "JPN", name: "Japan" },
  { id: "CAN", name: "Canada" },
  { id: "MEX", name: "Mexico" },
  { id: "RUS", name: "Russia" },
  { id: "IDN", name: "Indonesia" },
  { id: "NGA", name: "Nigeria" },
];

const seed = (iso, metric, layer) => {
  let h = 0;
  for (const c of `${iso}${metric}${layer}`) h = (Math.imul(31, h) + c.charCodeAt(0)) | 0;
  return Math.abs(h) % 100;
};

export const getRiskValue = (iso, metric, layer) => seed(iso, metric, layer);

export const getCountryData = (iso, metric, layer) => {
  const layerKeys = layers[layer];
  return layerKeys.map((key) => ({ name: key, value: seed(iso, metric, key) }));
};

export const getMetricsData = (iso, layer) => {
  const subKey = layers[layer][0];
  return metrics.map((m) => ({ name: m, value: seed(iso, m, subKey) }));
};

// Color scale: green (low) → yellow → red (high)
export const getRiskColor = (value) => {
  if (value === undefined || value === null) return "#d1d5db";
  if (value < 25) return "#22c55e";
  if (value < 50) return "#84cc16";
  if (value < 75) return "#f59e0b";
  return "#ef4444";
};
