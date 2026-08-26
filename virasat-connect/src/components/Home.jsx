import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Seal from "./Seal.jsx";
import { fetchReports } from "../api.js";

export default function Home() {
  const [stats, setStats] = useState({ total: 0, damaged: 0, verified: 0 });

  useEffect(() => {
    fetchReports().then((reports) => {
      setStats({
        total: reports.length,
        damaged: reports.filter((r) => r.condition === "damaged").length,
        verified: reports.filter((r) => r.verified).length,
      });
    });
  }, []);

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <p className="hero-eyebrow">Citizen heritage registry</p>
            <h1>
              Every stone has a story.
              <br />
              <em>Report it before it's lost.</em>
            </h1>
            <p className="lede">
              Virasat Connect lets anyone document a stepwell, shrine, craft, or festival that
              has no official record — building India's first open, citizen-driven map of
              heritage at risk.
            </p>
            <div className="hero-actions">
              <Link to="/report" className="btn btn-primary">
                Report a Site
              </Link>
              <Link to="/map" className="btn btn-ghost">
                View the Map
              </Link>
            </div>
            <div className="hero-stats">
              <div className="hero-stat">
                <b>{stats.total}</b>
                <span>Sites Documented</span>
              </div>
              <div className="hero-stat">
                <b>{stats.damaged}</b>
                <span>Flagged Urgent</span>
              </div>
              <div className="hero-stat">
                <b>{stats.verified}</b>
                <span>Verified Entries</span>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <Seal size={220} />
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-head">
          <div>
            <h2>How the registry works</h2>
            <p>Three steps take a site from unnoticed to protected.</p>
          </div>
        </div>
        <div className="how-grid">
          <div className="how-card card">
            <Seal size={28} />
            <h3>Document</h3>
            <p>
              Anyone nearby submits a photo, GPS location, and a short description of a
              monument, artifact, or living tradition.
            </p>
          </div>
          <div className="how-card card">
            <Seal size={28} />
            <h3>Verify</h3>
            <p>
              Heritage clubs, NGOs, or campus moderators review each submission before it joins
              the public registry.
            </p>
          </div>
          <div className="how-card card">
            <Seal size={28} />
            <h3>Escalate</h3>
            <p>
              Sites marked damaged are pushed to an urgent list, ready to hand to municipal or
              ASI authorities.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
