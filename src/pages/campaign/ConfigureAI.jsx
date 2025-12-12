import React from "react";
import "./ConfigureAI.css";
import { Link, useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";

import { FaRobot, FaBullseye, FaMagic, FaCheckCircle } from "react-icons/fa";

function ConfigureAI() {
  const location = useLocation();
  const answers = location.state?.answers || [];

  const navigate = useNavigate();

  return (
    <div className="configure-container">

      {/* Back Link */}
      <Link to="/campaigns/choose-approach" className="text-muted small back-link">
        ← Back to Choose Approach
      </Link>

      {/* PAGE TITLE */}
      <h2 className="fw-bold">Configure AI Assistant</h2>
      <p className="text-muted">Set up AI personalization for your campaign</p>

      {/* TOP INFO PILLS */}
      <div className="top-info-row">

        <div className="info-pill">
          <strong>Campaign</strong>
          <p className="m-0 text-muted small">land scaping</p>
        </div>

        <div className="info-pill green-pill">
          <strong>Email List</strong>
          <p className="m-0 text-muted small">test360marco — 5 contacts</p>
        </div>

        <div className="info-pill yellow-pill">
          <strong>AI Status</strong>
          <p className="m-0 text-muted small">Pending Setup</p>
        </div>

      </div>

      {/* TWO MAIN CARDS */}
      <div className="main-card-row">

        {/* LEFT WHITE CARD */}
        <div className="ai-card left-ai-card">

          <div className="d-flex align-items-center gap-3 mb-2">
            <FaRobot size={26} className="text-primary" />
            <h5 className="fw-bold m-0">AI Assistant Configuration</h5>
          </div>

          <p className="text-muted small mb-4">
            Let's configure your AI assistant. Our AI will ask strategic questions
            to create highly personalized email content for 5 contacts.
          </p>

          <div className="feature-row">
            <div className="feature-box">
              <FaBullseye size={22} className="text-primary mb-2" />
              <h6 className="fw-bold">Smart Targeting</h6>
              <p className="small text-muted m-0">Audience-specific messaging</p>
            </div>

            <div className="feature-box">
              <FaMagic size={22} className="text-primary mb-2" />
              <h6 className="fw-bold">AI Personalization</h6>
              <p className="small text-muted m-0">Unique email content per contact</p>
            </div>
          </div>

          <button
            className="btn btn-primary mt-4 w-100 start-btn"
            onClick={() => navigate("/campaign/ai-flow")}
          >
            Start AI Configuration →
          </button>
        </div>

        {/* RIGHT PURPLE CARD */}
        
        <div className="ai-card right-ai-card">

          <h5 className="fw-bold text-light mb-3">AI Personalization</h5>

          <p className="text-light small fw-bold mb-1">For Each Contact:</p>
          <ul className="text-light small mb-3">
            <li><FaCheckCircle size={12} /> Personalized subject line</li>
            <li><FaCheckCircle size={12} /> Tailored email content</li>
            <li><FaCheckCircle size={12} /> Relevant pain points</li>
            <li><FaCheckCircle size={12} /> Custom call-to-action</li>
          </ul>

          <p className="text-light small fw-bold mb-1">Using Your Configuration:</p>
          <ul className="text-light small">
            <li><FaCheckCircle size={12} /> Business information</li>
            <li><FaCheckCircle size={12} /> Product/service details</li>
            <li><FaCheckCircle size={12} /> Target audience insights</li>
            <li><FaCheckCircle size={12} /> Communication preferences</li>
          </ul>

        </div>
      </div>

      {/* NEXT STEPS CARD */}
      <div className="ai-card next-steps">
        <h6 className="fw-bold mb-2">Next Steps</h6>
        <ol className="small text-muted ps-3">
          <li>Configure AI Assistant</li>
          <li>Select target contacts</li>
          <li>Generate personalized emails</li>
          <li>Review and send campaign</li>
        </ol>
      </div>

    </div>
  );
}

export default ConfigureAI;
