import React, { useState } from "react";
import "./ChooseApproach.css";
import { useNavigate } from "react-router-dom";


function ChooseApproach() {
  const [selected, setSelected] = useState(null); // "standard" OR "ai"
  const navigate = useNavigate();

  return (
    <div className="container py-4">

      <h2 className="fw-bold text-center">Choose Your Approach</h2>
      <p className="text-muted text-center">
        How would you like to create content for "land scaping"?
      </p>

      <div className="text-center small text-muted mb-4">
        <span className="me-3">📢 Campaign: <strong>land scaping</strong></span>
        <span>📋 List</span>
      </div>

      <div className="row g-4 mt-2">

        {/* STANDARD CONTENT CARD */}
        <div className="col-md-6">
          <div
            onClick={() => setSelected("standard")}
            className={`approach-card p-4 border rounded-3 shadow-sm h-100 ${
              selected === "standard" ? "selected-card border-primary" : ""
            }`}
          >
            <h5 className="fw-bold">Standard Content</h5>
            <p className="text-muted small mb-2">
              Single template for all recipients
            </p>

            <ul className="mt-2 small">
              <li>Quick and easy setup</li>
              <li>Consistent messaging</li>
              <li>Perfect for announcements</li>
              <li>Full content control</li>
            </ul>

            <p className="small text-muted mt-3 mb-0">
              <strong>Best For:</strong> Newsletters, product launches, event invitations
            </p>
          </div>
        </div>

        {/* AI PERSONALIZATION CARD */}
        <div className="col-md-6">
          <div
            onClick={() => setSelected("ai")}
            className={`approach-card p-4 border rounded-3 shadow-sm h-100 position-relative ${
              selected === "ai" ? "selected-card border-primary" : ""
            }`}
          >
            {/* AI Badge */}
            <span
              className="badge bg-primary position-absolute"
              style={{ top: "12px", right: "12px" }}
            >
              AI Powered
            </span>

            <h5 className="fw-bold text-primary">AI Personalization</h5>
            <p className="text-muted small mb-2">
              Tailored emails for each recipient
            </p>

            <ul className="mt-2 small">
              <li>Personalized subject lines</li>
              <li>Higher engagement rates</li>
              <li>Smart content recommendations</li>
              <li>Automated A/B testing</li>
            </ul>

            <p className="small text-muted mt-3 mb-0">
              <strong>Best For:</strong> Sales outreach, customer retention, recommendations
            </p>
          </div>
        </div>

      </div>

      {/* BOTTOM BUTTON (Appears AFTER selection) */}
      {/* BOTTOM BUTTON (Appears AFTER selection) */}
{selected && (
  <div className="text-center mt-4">
    {selected === "ai" ? (
      <button
        className="btn btn-primary px-4"
        onClick={() => navigate("/campaign/ai-setup")}
      >
        Configure AI Assistant →
      </button>
    ) : (
      <button className="btn btn-outline-primary px-4">
        Next: Create email content template →
      </button>
    )}
  </div>
)}

<div className="text-center mt-4 small text-muted">
  Next: Configure AI → Select contacts → Preview & Send
</div>


    </div>
  );
}

export default ChooseApproach;
