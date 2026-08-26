// ============================================================
// API layer — talks to the Express/MongoDB backend described
// in the implementation plan. Falls back to in-memory seed
// data so the frontend runs standalone during a demo, even
// before the backend is deployed.
//
// To connect your real backend: set VITE_API_BASE_URL in a
// .env file, e.g. VITE_API_BASE_URL=http://localhost:5000/api
// ============================================================

const API_BASE = import.meta.env.VITE_API_BASE_URL || null;

let seedReports = [
  {
    id: "r1",
    name: "Panchmukhi Stepwell",
    category: "structure",
    condition: "risk",
    lat: 26.9124,
    lng: 75.7873,
    description:
      "17th-century stepwell with cracked upper terrace; local youth group has been clearing debris but the structure needs formal assessment.",
    reporter: "Aman Verma",
    verified: true,
    createdAt: "2026-08-02",
  },
  {
    id: "r2",
    name: "Kaithi Script Inscription Stones",
    category: "artifact",
    condition: "damaged",
    lat: 25.3176,
    lng: 82.9739,
    description:
      "Two inscription stones from a demolished gateway, now stacked in a farmer's field, exposed to monsoon erosion.",
    reporter: "Sunita Devi",
    verified: true,
    createdAt: "2026-08-10",
  },
  {
    id: "r3",
    name: "Ghoomar Folk Troupe — Barmer",
    category: "practice",
    condition: "good",
    lat: 25.7521,
    lng: 71.3962,
    description:
      "Active folk dance troupe performing at local festivals; documenting for the open registry so funding bodies can find them.",
    reporter: "Devika Rathore",
    verified: false,
    createdAt: "2026-08-14",
  },
  {
    id: "r4",
    name: "Chausath Yogini Shrine Fragment",
    category: "monument",
    condition: "damaged",
    lat: 23.1815,
    lng: 79.9864,
    description:
      "Collapsed section of the outer wall following heavy rains; idols inside remain but are exposed to weather.",
    reporter: "Rohit Sahu",
    verified: false,
    createdAt: "2026-08-18",
  },
];

function delay(ms) {
  return new Promise((res) => setTimeout(res, ms));
}

export async function fetchReports() {
  if (API_BASE) {
    const res = await fetch(`${API_BASE}/reports`);
    if (!res.ok) throw new Error("Failed to fetch reports");
    return res.json();
  }
  await delay(250);
  return [...seedReports];
}

export async function submitReport(report) {
  if (API_BASE) {
    const res = await fetch(`${API_BASE}/reports`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(report),
    });
    if (!res.ok) throw new Error("Failed to submit report");
    return res.json();
  }
  await delay(300);
  const newReport = {
    ...report,
    id: `r${Date.now()}`,
    verified: false,
    createdAt: new Date().toISOString().slice(0, 10),
  };
  seedReports = [newReport, ...seedReports];
  return newReport;
}

export async function updateReportStatus(id, updates) {
  if (API_BASE) {
    const res = await fetch(`${API_BASE}/reports/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    });
    if (!res.ok) throw new Error("Failed to update report");
    return res.json();
  }
  await delay(200);
  seedReports = seedReports.map((r) => (r.id === id ? { ...r, ...updates } : r));
  return seedReports.find((r) => r.id === id);
}

export const CATEGORY_LABELS = {
  monument: "Monument",
  structure: "Structure",
  artifact: "Artifact",
  practice: "Living Practice",
};

export const CONDITION_LABELS = {
  good: "Good",
  risk: "At Risk",
  damaged: "Damaged",
};
