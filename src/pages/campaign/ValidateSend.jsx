import React from "react";
import { useNavigate } from "react-router-dom";
import "./ValidateSend.css";

function ValidateSend() {
  const navigate = useNavigate();

  return (
    <div className="validate-wrapper">

      <p className="back-link" onClick={() => navigate(-1)}>← Back</p>

      <h2 className="page-title">Validate & Send Campaign</h2>

      <div className="page-layout">

        {/* LEFT VALIDATION SECTION */}
        <div className="left-card">

          <h3 className="section-title">Validation</h3>
          <p className="section-sub">
            Confirm sender, context, and readiness before launching. Improves deliverability and engagement predictions.
          </p>

          {/* Sender Account */}
          <label className="field-label">Sender Account</label>
          <select className="input-field">
            <option>madhu (kotlamadhu0614@gmail.com)</option>
          </select>
          <p className="field-hint">Only active, verified accounts are listed.</p>

          {/* Company Info */}
          <label className="field-label">Company Info</label>
          <textarea
            className="textarea-field"
            placeholder="Describe the offering, ICP, and key value proposition used for AI generation"
          ></textarea>
          <p className="field-hint">Richer context improves generation accuracy and reduces retries.</p>

          {/* Target Audience */}
          <label className="field-label">Target Audience</label>
          <textarea
            className="textarea-field"
            placeholder="e.g., industries, job titles, company sizes, etc."
          ></textarea>
          <p className="field-hint">
            This field accepts freeform text. Config loaded from storage is normalized.
          </p>

          {/* Validate Button */}
          <button className="validate-btn">🛡️ Validate Campaign</button>

          {/* Score Row */}
          <div className="score-row">
            <span>Spam score: 8</span>
            <span>•</span>
            <span>Deliverability: 90</span>
            <span>•</span>
            <span>Engagement: 80</span>
          </div>

          {/* CONTACTS & OUTCOME GRID */}
          <div className="bottom-grid">

            {/* CONTACTS CARD */}
            <div className="mini-card">
              <h4>Contacts</h4>
              <div className="mini-row"><span>Total</span><span>5</span></div>
              <div className="mini-row"><span>Approved Pitches</span><span>0</span></div>
              <div className="mini-row"><span>To Generate</span><span>5</span></div>
              <div className="mini-row"><span>With Website Data</span><span>5</span></div>
              <div className="mini-row"><span>Without Website Data</span><span>0</span></div>
            </div>

            {/* ESTIMATED OUTCOME CARD */}
            <div className="mini-card">
              <h4>Estimated Outcome</h4>
              <div className="mini-row"><span>Estimated Success Rate</span><span>95%</span></div>
              <div className="mini-row"><span>Estimated Duration</span><span>1 hour</span></div>
            </div>

          </div>

        </div>

        {/* RIGHT SEND SECTION */}
        <div className="right-card">

          <h3 className="section-title">Send</h3>
          <p className="section-sub">Optionally schedule and set pacing before launch.</p>

          <label className="field-label">Schedule (optional)</label>
          <input type="datetime-local" className="input-field" />

          <label className="field-label">Email gap (minutes)</label>
          <input type="number" className="input-field" defaultValue={15} />

          <p className="field-hint">Controls pacing and throttling.</p>

          <button
            className="launch-btn"
            onClick={() => navigate("/")}
          >
            🚀 Launch Campaign Now
          </button>
        </div>

      </div>
    </div>
  );
}

export default ValidateSend;
