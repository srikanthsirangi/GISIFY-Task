import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { getCountryData, getMetricsData } from "../data/riskData";

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="chart-tooltip">
        <p>{label}</p>
        <p><strong>{payload[0].value}</strong></p>
      </div>
    );
  }
  return null;
};

function MiniAreaChart({ data, color, title }) {
  return (
    <div className="mini-chart">
      <span className="mini-chart-title">{title}</span>
      <ResponsiveContainer width="100%" height={130}>
        <AreaChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id={`grad-${color}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.3} />
              <stop offset="95%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="name" tick={{ fontSize: 10, fill: "#64748b" }} interval={0} tickLine={false} axisLine={false} />
          <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: "#64748b" }} tickLine={false} axisLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="value" stroke={color} strokeWidth={2} fill={`url(#grad-${color})`} dot={{ r: 3, fill: color }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default function RiskBarChart({ iso, countryName, metric, layer }) {
  if (!iso) {
    return (
      <div className="chart-empty">
        <div className="chart-empty-icon">🌍</div>
        <p>Click a country on the map to view its risk breakdown</p>
      </div>
    );
  }

  const layerData = getCountryData(iso, metric, layer);
  const metricsData = getMetricsData(iso, layer);

  return (
    <div className="chart-container">
      <div className="chart-header">
        <h3>{countryName}</h3>
        <span className="chart-badge">{metric} · {layer}</span>
      </div>
      <MiniAreaChart data={layerData} color="#6366f1" title={`${metric} by ${layer} Sub-layers`} />
      <MiniAreaChart data={metricsData} color="#f59e0b" title={`All Metrics · ${layer}`} />
    </div>
  );
}
