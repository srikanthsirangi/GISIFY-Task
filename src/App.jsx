import { useState } from "react";
import InteractiveMap from "./components/InteractiveMap";
import RiskBarChart from "./components/RiskBarChart";
import { metrics, layers, jurisdictions } from "./data/riskData";
import "./App.css";

export default function App() {
  const [metric, setMetric] = useState(metrics[0]);
  const [layer, setLayer] = useState(Object.keys(layers)[0]);
  const [selected, setSelected] = useState({ iso: null, name: null });
  const [darkMode, setDarkMode] = useState(true);
  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [zoom, setZoom] = useState(1);

  const handleCountrySelect = (iso, name) => {
    setSelected((prev) => prev.iso === iso ? { iso: null, name: null } : { iso, name });
    setSearch("");
    setShowSearch(false);
  };

  const filtered = search.length > 1
    ? jurisdictions.filter((j) => j.name.toLowerCase().includes(search.toLowerCase()))
    : [];

  return (
    <div className={`app ${darkMode ? "dark" : "light"}`}>
      {/* Header */}
      <header className="app-header">
        <div className="header-brand">
          <div className="acc-logo">ACC</div>
          <span>GeoRisk Intelligence</span>
        </div>

        <div className="header-actions">
          {/* Search */}
          <div className="search-wrapper">
            <button className="icon-btn" onClick={() => { setShowSearch((v) => !v); setSearch(""); }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </button>
            {showSearch && (
              <div className="search-dropdown">
                <input
                  autoFocus
                  className="search-input"
                  placeholder="Search country..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                {filtered.length > 0 && (
                  <ul className="search-results">
                    {filtered.map((j) => (
                      <li key={j.id} onClick={() => handleCountrySelect(j.id, j.name)}>{j.name}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Light/Dark toggle */}
          <button className="icon-btn" onClick={() => setDarkMode((v) => !v)} title="Toggle theme">
            {darkMode ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
            )}
          </button>
        </div>

        <span className="header-sub">Interactive Risk Database · Use Case 1</span>
      </header>

      <div className="app-body">
        {/* Left Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-section">
            <label className="sidebar-label">Metric</label>
            <div className="dropdown-group">
              {metrics.map((m) => (
                <button
                  key={m}
                  className={`metric-btn ${metric === m ? "active" : ""}`}
                  onClick={() => setMetric(m)}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div className="sidebar-section">
            <label className="sidebar-label">Map Layer</label>
            <select
              className="sidebar-select"
              value={layer}
              onChange={(e) => setLayer(e.target.value)}
            >
              {Object.keys(layers).map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>

          <div className="sidebar-section">
            <label className="sidebar-label">Risk Legend</label>
            <div className="legend-list">
              {[
                { color: "#22c55e", label: "Low (0–24)" },
                { color: "#84cc16", label: "Moderate (25–49)" },
                { color: "#f59e0b", label: "High (50–74)" },
                { color: "#ef4444", label: "Critical (75–100)" },
                { color: "#6366f1", label: "Selected" },
              ].map(({ color, label }) => (
                <div key={label} className="legend-row">
                  <span className="legend-dot" style={{ background: color }} />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          {selected.iso && (
            <div className="sidebar-section selected-info">
              <label className="sidebar-label">Selected</label>
              <p className="selected-name">{selected.name}</p>
              <button className="clear-btn" onClick={() => setSelected({ iso: null, name: null })}>
                ✕ Clear
              </button>
            </div>
          )}
        </aside>

        {/* Map */}
        <main className="map-area">
          <div className="map-title">
            <span>{metric}</span>
            <span className="map-title-sep">·</span>
            <span>{layer}</span>
          </div>

          {/* Zoom controls */}
          <div className="zoom-controls">
            <button className="zoom-btn" onClick={() => setZoom((z) => Math.min(z + 0.5, 8))}>+</button>
            <button className="zoom-btn" onClick={() => setZoom((z) => Math.max(z - 0.5, 1))}>−</button>
          </div>

          <InteractiveMap
            metric={metric}
            layer={layer}
            onCountrySelect={handleCountrySelect}
            selectedCountry={selected.iso}
            zoom={zoom}
          />
        </main>

        {/* Right Panel */}
        <aside className="chart-panel">
          <div className="panel-title">Risk Breakdown</div>
          <RiskBarChart
            iso={selected.iso}
            countryName={selected.name}
            metric={metric}
            layer={layer}
          />
        </aside>
      </div>
    </div>
  );
}
