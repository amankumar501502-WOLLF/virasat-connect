import { useEffect, useMemo, useState } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { fetchReports, CATEGORY_LABELS, CONDITION_LABELS } from "../api.js";

const STATUS_COLOR = {
  good: "#3f6b4a",
  risk: "#b9721c",
  damaged: "#a13a26",
};

export default function MapView() {
  const [reports, setReports] = useState([]);
  const [conditionFilter, setConditionFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReports()
      .then(setReports)
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    return reports.filter((r) => {
      if (!r.verified) return false;
      if (conditionFilter !== "all" && r.condition !== conditionFilter) return false;
      if (categoryFilter !== "all" && r.category !== categoryFilter) return false;
      return true;
    });
  }, [reports, conditionFilter, categoryFilter]);

  const center = filtered.length
    ? [filtered[0].lat, filtered[0].lng]
    : [22.9734, 78.6569]; // India centroid fallback

  return (
    <div className="map-page">
      <div className="page-header">
        <div className="container">
          <h1>Heritage Map</h1>
          <p>Verified reports plotted by condition. Unverified submissions stay hidden until reviewed.</p>
        </div>
      </div>

      <div className="container">
        <div className="map-toolbar">
          <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
            <option value="all">All Categories</option>
            {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
          <select value={conditionFilter} onChange={(e) => setConditionFilter(e.target.value)}>
            <option value="all">All Conditions</option>
            {Object.entries(CONDITION_LABELS).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
          <div className="legend">
            <span><span className="legend-dot" style={{ background: STATUS_COLOR.good }} />Good</span>
            <span><span className="legend-dot" style={{ background: STATUS_COLOR.risk }} />At Risk</span>
            <span><span className="legend-dot" style={{ background: STATUS_COLOR.damaged }} />Damaged</span>
          </div>
        </div>

        <div className="map-frame">
          {!loading && (
            <MapContainer center={center} zoom={5} scrollWheelZoom={true}>
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {filtered.map((r) => (
                <CircleMarker
                  key={r.id}
                  center={[r.lat, r.lng]}
                  radius={9}
                  pathOptions={{
                    color: STATUS_COLOR[r.condition],
                    fillColor: STATUS_COLOR[r.condition],
                    fillOpacity: 0.85,
                    weight: 2,
                  }}
                >
                  <Popup>
                    <div className="popup-card">
                      <h4>{r.name}</h4>
                      <span className={`status-tag ${r.condition}`}>
                        {CONDITION_LABELS[r.condition]}
                      </span>
                      <p style={{ marginTop: 8 }}>{r.description}</p>
                    </div>
                  </Popup>
                </CircleMarker>
              ))}
            </MapContainer>
          )}
        </div>
      </div>
    </div>
  );
}
