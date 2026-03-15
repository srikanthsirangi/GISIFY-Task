import { useState, useMemo } from "react";
import { ComposableMap, Geographies, Geography, ZoomableGroup } from "react-simple-maps";
import { getRiskValue, getRiskColor } from "../data/riskData";

const GEO_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const ISO_NUM_TO_ALPHA = {
  "840": "USA", "826": "GBR", "276": "DEU", "250": "FRA", "156": "CHN",
  "356": "IND", "076": "BRA", "036": "AUS", "710": "ZAF", "392": "JPN",
  "124": "CAN", "484": "MEX", "643": "RUS", "360": "IDN", "566": "NGA",
};

const geoStyle = {
  default: { outline: "none" },
  pressed: { outline: "none" },
};

export default function InteractiveMap({ metric, layer, onCountrySelect, selectedCountry, zoom }) {
  const [tooltip, setTooltip] = useState(null);

  // Pre-compute fill colors keyed by iso+metric+layer+selected — avoids recalc on tooltip moves
  const fillMap = useMemo(() => {
    const map = {};
    for (const [numId, iso] of Object.entries(ISO_NUM_TO_ALPHA)) {
      const value = getRiskValue(iso, metric, layer);
      map[numId] = { iso, value, fill: selectedCountry === iso ? "#6366f1" : getRiskColor(value) };
    }
    return map;
  }, [metric, layer, selectedCountry]);

  return (
    <div className="map-wrapper">
      {tooltip && (
        <div className="map-tooltip" style={{ left: tooltip.x + 12, top: tooltip.y - 40 }}>
          <strong>{tooltip.name}</strong>
          <span>{metric}: {tooltip.value}</span>
        </div>
      )}
      <ComposableMap projectionConfig={{ scale: 147 }} style={{ width: "100%", height: "100%" }}>
        <ZoomableGroup zoom={zoom}>
          <Geographies geography={GEO_URL}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const numId = String(geo.id).padStart(3, "0");
                const entry = fillMap[numId];
                const iso = entry?.iso ?? null;
                const value = entry?.value ?? null;
                const fill = entry?.fill ?? "#d1d5db";
                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill={fill}
                    stroke="#fff"
                    strokeWidth={0.4}
                    style={{
                      ...geoStyle,
                      hover: { outline: "none", opacity: 0.85, cursor: iso ? "pointer" : "default" },
                    }}
                    onMouseEnter={(e) => {
                      if (!iso) return;
                      setTooltip({ name: geo.properties.name, value, x: e.clientX, y: e.clientY });
                    }}
                    onMouseMove={(e) => {
                      if (!iso) return;
                      setTooltip((t) => t ? { ...t, x: e.clientX, y: e.clientY } : t);
                    }}
                    onMouseLeave={() => setTooltip(null)}
                    onClick={() => iso && onCountrySelect(iso, geo.properties.name)}
                  />
                );
              })
            }
          </Geographies>
        </ZoomableGroup>
      </ComposableMap>

      <div className="map-legend">
        <span>Low</span>
        <div className="legend-bar" />
        <span>High</span>
      </div>
    </div>
  );
}
