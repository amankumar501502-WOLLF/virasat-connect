import { useEffect, useState } from "react";
import { fetchReports, CATEGORY_LABELS, CONDITION_LABELS } from "../api.js";

export default function Gallery() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReports()
      .then((data) => setReports(data.filter((r) => r.verified)))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>Public Gallery</h1>
          <p>Every verified entry in the open heritage registry, contributed by citizens like you.</p>
        </div>
      </div>

      <div className="container">
        {loading ? (
          <div className="empty-state">Loading registry…</div>
        ) : reports.length === 0 ? (
          <div className="empty-state">
            Nothing verified yet — be the first to report a site.
          </div>
        ) : (
          <div className="gallery-grid">
            {reports.map((r) => (
              <div key={r.id} className="card site-card">
                <div className="photo">{CATEGORY_LABELS[r.category]}</div>
                <div className="body">
                  <span className="category-chip">{CATEGORY_LABELS[r.category]}</span>
                  <div className="row-top">
                    <h3>{r.name}</h3>
                    <span className={`status-tag ${r.condition}`}>
                      {CONDITION_LABELS[r.condition]}
                    </span>
                  </div>
                  <p className="meta">
                    Reported by {r.reporter || "Anonymous"} · {r.createdAt}
                  </p>
                  <p className="desc">{r.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
