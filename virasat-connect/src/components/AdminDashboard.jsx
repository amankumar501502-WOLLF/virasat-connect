import { useEffect, useState } from "react";
import { fetchReports, updateReportStatus, CATEGORY_LABELS, CONDITION_LABELS } from "../api.js";

export default function AdminDashboard() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);

  useEffect(() => {
    load();
  }, []);

  function load() {
    setLoading(true);
    fetchReports()
      .then(setReports)
      .finally(() => setLoading(false));
  }

  async function handleVerify(id) {
    setBusyId(id);
    const updated = await updateReportStatus(id, { verified: true });
    setReports((rs) => rs.map((r) => (r.id === id ? updated : r)));
    setBusyId(null);
  }

  const total = reports.length;
  const pending = reports.filter((r) => !r.verified).length;
  const damaged = reports.filter((r) => r.condition === "damaged").length;
  const verified = reports.filter((r) => r.verified).length;

  return (
    <div className="admin-page">
      <div className="page-header">
        <div className="container">
          <h1>Moderator Dashboard</h1>
          <p>Review incoming reports and verify them before they reach the public map.</p>
        </div>
      </div>

      <div className="container">
        <div className="admin-summary">
          <div className="card stat-card">
            <span className="num">{total}</span>
            <span className="label">Total Reports</span>
          </div>
          <div className="card stat-card">
            <span className="num">{pending}</span>
            <span className="label">Pending Review</span>
          </div>
          <div className="card stat-card">
            <span className="num">{damaged}</span>
            <span className="label">Urgent / Damaged</span>
          </div>
          <div className="card stat-card">
            <span className="num">{verified}</span>
            <span className="label">Verified Live</span>
          </div>
        </div>

        <div className="card" style={{ overflowX: "auto" }}>
          {loading ? (
            <div className="empty-state">Loading reports…</div>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Site</th>
                  <th>Category</th>
                  <th>Condition</th>
                  <th>Reporter</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((r) => (
                  <tr key={r.id}>
                    <td>{r.name}</td>
                    <td>{CATEGORY_LABELS[r.category]}</td>
                    <td>
                      <span className={`status-tag ${r.condition}`}>
                        {CONDITION_LABELS[r.condition]}
                      </span>
                    </td>
                    <td>{r.reporter || "Anonymous"}</td>
                    <td>
                      {r.verified ? (
                        <span className="verified-badge">✓ Verified</span>
                      ) : (
                        "Pending"
                      )}
                    </td>
                    <td>
                      <div className="row-actions">
                        {!r.verified && (
                          <button
                            className="action-btn verify"
                            onClick={() => handleVerify(r.id)}
                            disabled={busyId === r.id}
                          >
                            {busyId === r.id ? "Verifying…" : "Verify"}
                          </button>
                        )}
                        {r.condition === "damaged" && (
                          <button className="action-btn escalate" type="button">
                            Escalate
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
