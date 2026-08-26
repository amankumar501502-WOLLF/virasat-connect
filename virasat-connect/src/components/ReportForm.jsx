import { useState } from "react";
import Seal from "./Seal.jsx";
import { submitReport } from "../api.js";

const CONDITIONS = [
  { key: "good", label: "Good" },
  { key: "risk", label: "At Risk" },
  { key: "damaged", label: "Damaged" },
];

const initialState = {
  name: "",
  category: "monument",
  condition: "",
  description: "",
  reporter: "",
  lat: "",
  lng: "",
};

export default function ReportForm() {
  const [form, setForm] = useState(initialState);
  const [photos, setPhotos] = useState([]);
  const [locating, setLocating] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function handlePhotoChange(e) {
    const files = Array.from(e.target.files || []).slice(0, 4);
    const urls = files.map((file) => URL.createObjectURL(file));
    setPhotos(urls);
  }

  function useMyLocation() {
    if (!navigator.geolocation) {
      setError("Geolocation isn't supported on this device — enter coordinates manually.");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        update("lat", pos.coords.latitude.toFixed(5));
        update("lng", pos.coords.longitude.toFixed(5));
        setLocating(false);
      },
      () => {
        setError("Couldn't fetch your location. Please enter coordinates manually.");
        setLocating(false);
      }
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!form.name || !form.condition || !form.lat || !form.lng) {
      setError("Please fill in the site name, condition, and location before submitting.");
      return;
    }

    setSubmitting(true);
    try {
      await submitReport({
        ...form,
        lat: parseFloat(form.lat),
        lng: parseFloat(form.lng),
        photos,
      });
      setSubmitted(true);
    } catch (err) {
      setError("Something went wrong submitting your report. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="container" style={{ padding: "56px 0" }}>
        <div className="card form-success" style={{ maxWidth: 480, margin: "0 auto" }}>
          <Seal size={56} />
          <h3>Report received</h3>
          <p>
            Thank you — your submission will appear on the map once a moderator verifies it.
          </p>
          <button
            className="btn btn-primary"
            onClick={() => {
              setForm(initialState);
              setPhotos([]);
              setSubmitted(false);
            }}
          >
            Report Another Site
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>Report a Heritage Site</h1>
          <p>
            Takes about two minutes. Every field here maps directly to what a moderator needs to
            verify and prioritize your submission.
          </p>
        </div>
      </div>

      <div className="container form-layout">
        <form className="card form-card" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="name">Site or Practice Name</label>
            <input
              id="name"
              type="text"
              placeholder="e.g. Panchmukhi Stepwell"
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              value={form.category}
              onChange={(e) => update("category", e.target.value)}
            >
              <option value="monument">Monument</option>
              <option value="structure">Structure (stepwell, haveli, etc.)</option>
              <option value="artifact">Artifact / Inscription</option>
              <option value="practice">Living Practice (craft, dance, festival)</option>
            </select>
          </div>

          <div className="field">
            <label>
              Condition <span className="hint">— how urgent is this?</span>
            </label>
            <div className="condition-options">
              {CONDITIONS.map((c) => (
                <button
                  type="button"
                  key={c.key}
                  className={`condition-pill ${form.condition === c.key ? `selected ${c.key}` : ""}`}
                  onClick={() => update("condition", c.key)}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <label>Location</label>
            <div className="location-row">
              <div className="field">
                <input
                  type="text"
                  placeholder="Latitude"
                  value={form.lat}
                  onChange={(e) => update("lat", e.target.value)}
                />
              </div>
              <div className="field">
                <input
                  type="text"
                  placeholder="Longitude"
                  value={form.lng}
                  onChange={(e) => update("lng", e.target.value)}
                />
              </div>
              <button type="button" className="gps-btn" onClick={useMyLocation}>
                {locating ? "Locating…" : "Use My Location"}
              </button>
            </div>
          </div>

          <div className="field">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              placeholder="What is it, what condition is it in, and why does it matter?"
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
            />
          </div>

          <div className="field">
            <label>Photos <span className="hint">— up to 4</span></label>
            <div className="upload-box">
              <input type="file" accept="image/*" multiple onChange={handlePhotoChange} />
              <span className="upload-label">Tap to upload or take a photo</span>
            </div>
            {photos.length > 0 && (
              <div className="preview-strip">
                {photos.map((src, i) => (
                  <img key={i} src={src} alt={`Upload preview ${i + 1}`} />
                ))}
              </div>
            )}
          </div>

          <div className="field">
            <label htmlFor="reporter">Your Name</label>
            <input
              id="reporter"
              type="text"
              placeholder="So moderators can follow up if needed"
              value={form.reporter}
              onChange={(e) => update("reporter", e.target.value)}
            />
          </div>

          {error && (
            <p style={{ color: "var(--status-damaged)", fontSize: "0.86rem", marginBottom: 16 }}>
              {error}
            </p>
          )}

          <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
            {submitting ? "Submitting…" : "Submit Report"}
          </button>
        </form>

        <aside className="card guide-card">
          <h3>What happens next</h3>
          <ul className="guide-list">
            <li>
              <span className="guide-num">01</span>
              Your report enters the review queue, unverified and hidden from the public map.
            </li>
            <li>
              <span className="guide-num">02</span>
              A moderator (NGO, heritage club, or campus admin) checks the details and verifies it.
            </li>
            <li>
              <span className="guide-num">03</span>
              Once verified, it appears on the public Heritage Map and Gallery.
            </li>
            <li>
              <span className="guide-num">04</span>
              Reports marked "Damaged" are automatically escalated for authorities to review.
            </li>
          </ul>
        </aside>
      </div>
    </>
  );
}
