import React, { useState } from "react";
import "./AiFinalConfig.css";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaRobot,
  FaCheckCircle,
  FaClipboardList,
  FaBullseye,
  FaCommentDots,
  FaUser
} from "react-icons/fa";

function AiFinalConfig() {
  const location = useLocation();
  const navigate = useNavigate();
  const answers = location.state?.answers || [];

  // Read More states for long answers
  const [expanded, setExpanded] = useState({
    tone: false,
    cta: false,
    value: false,
    pain: false
  });

  // Helper to truncate long text
  const truncate = (text, limit = 80) =>
    text?.length > limit ? text.substring(0, limit) + "..." : text;

  return (
    <div className="ai-final-container fade-in">

      {/* BACK LINK */}
      <Link to="/campaigns/choose-approach" className="back-link slide-down">
        ← Back to Choose Approach
      </Link>

      {/* PAGE TITLE */}
      <h2 className="fw-bold slide-up">Configure AI Assistant</h2>
      <p className="text-muted slide-up">Set up AI personalization for your campaign</p>

      {/* TOP INFO PILLS */}
      <div className="top-info-row slide-up">
        <div className="info-pill">
          <strong>Campaign</strong>
          <p className="small text-muted m-0">land scaping</p>
        </div>

        <div className="info-pill green-pill">
          <strong>Email List</strong>
          <p className="small text-muted m-0">test360marco — 5 contacts</p>
        </div>

        <div className="info-pill purple-pill">
          <strong>AI Status</strong>
          <p className="small text-success fw-bold m-0">✓ Configured</p>
        </div>
      </div>

      {/* MAIN PAGE GRID */}
      <div className="final-layout">

        {/* LEFT SIDE */}
        <div className="final-left">

          <div className="final-card slide-up">

            {/* CONFIG HEADER */}
            <div className="config-header">
              <FaRobot size={24} className="text-primary" />
              <h5 className="fw-bold m-0">AI Assistant Configuration</h5>
            </div>

            <div className="config-status-row">
              <FaCheckCircle className="text-success" />
              <strong className="small text-success">Configuration Complete</strong>

              <span className="status-badge">Ready for Contact Selection</span>

              <span className="small text-muted">
                {new Date().toLocaleDateString()}
              </span>
            </div>

            {/* ANSWERS GRID */}
            <div className="answers-grid">

              {/* COMPANY INFO */}
              <div className="answer-box fade-in">
                <h6 className="fw-bold"><FaUser /> Company Info</h6>
                <p className="small text-muted">{answers[0]}</p>
              </div>

              {/* PRODUCT/SERVICE */}
              <div className="answer-box fade-in">
                <h6 className="fw-bold"><FaClipboardList /> Product/Service</h6>
                <p className="small text-muted">{answers[1]}</p>
              </div>

              {/* TARGET AUDIENCE */}
              <div className="answer-box fade-in">
                <h6 className="fw-bold"><FaBullseye /> Target Audience</h6>
                <p className="small text-muted">{answers[2]}</p>
              </div>

              {/* PAIN POINTS WITH READ MORE */}
              <div className="answer-box fade-in">
                <h6 className="fw-bold"><FaCommentDots /> Pain Points</h6>

                <p className="small text-muted expandable">
                  {expanded.pain ? answers[3] : truncate(answers[3])}
                </p>

                {answers[3]?.length > 80 && (
                  <span
                    className="read-more"
                    onClick={() =>
                      setExpanded({ ...expanded, pain: !expanded.pain })
                    }
                  >
                    {expanded.pain ? "Read Less ↑" : "Read More ↓"}
                  </span>
                )}
              </div>

              {/* TONE */}
              <div className="answer-box wide fade-in">
                <h6 className="fw-bold">Tone</h6>

                <p className="small text-muted expandable">
                  {expanded.tone ? answers[4] : truncate(answers[4])}
                </p>

                {answers[4]?.length > 80 && (
                  <span
                    className="read-more"
                    onClick={() =>
                      setExpanded({ ...expanded, tone: !expanded.tone })
                    }
                  >
                    {expanded.tone ? "Read Less ↑" : "Read More ↓"}
                  </span>
                )}
              </div>

              {/* CTA */}
              <div className="answer-box wide fade-in">
                <h6 className="fw-bold">Call To Action (CTA)</h6>

                <p className="small text-muted expandable">
                  {expanded.cta ? answers[5] : truncate(answers[5])}
                </p>

                {answers[5]?.length > 80 && (
                  <span
                    className="read-more"
                    onClick={() =>
                      setExpanded({ ...expanded, cta: !expanded.cta })
                    }
                  >
                    {expanded.cta ? "Read Less ↑" : "Read More ↓"}
                  </span>
                )}
              </div>

              {/* VALUE PROPOSITION */}
              <div className="answer-box wide fade-in">
                <h6 className="fw-bold">Value Proposition</h6>

                <p className="small text-muted expandable">
                  {expanded.value ? answers[6] : truncate(answers[6])}
                </p>

                {answers[6]?.length > 80 && (
                  <span
                    className="read-more"
                    onClick={() =>
                      setExpanded({ ...expanded, value: !expanded.value })
                    }
                  >
                    {expanded.value ? "Read Less ↑" : "Read More ↓"}
                  </span>
                )}
              </div>

            </div>

            {/* BUTTON ROW */}
            <div className="final-btn-row fade-in">
              <button className="btn btn-outline-secondary">Reconfigure</button>
              <button className="btn btn-outline-dark">View Full Details</button>
              <button
                className="btn btn-primary"
                onClick={() => navigate("/campaign/ai-personalized/target-audience")}
              >
                Select Target Contacts →
              </button>
            </div>

          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="final-right">

          <div className="right-ai-panel slide-up">
            <h5 className="fw-bold mb-3">AI Personalization</h5>

            <p className="small fw-bold">For Each Contact:</p>
            <ul className="small mb-3">
              <li>✓ Personalized subject line</li>
              <li>✓ Tailored email content</li>
              <li>✓ Relevant pain points</li>
              <li>✓ Custom call-to-action</li>
            </ul>

            <p className="small fw-bold">Using Your Configuration:</p>
            <ul className="small">
              <li>✓ Company information</li>
              <li>✓ Product/Service details</li>
              <li>✓ Audience insights</li>
              <li>✓ Communication preferences</li>
            </ul>
          </div>

          <div className="next-steps-box slide-up">
            <h6 className="fw-bold mb-2">Next Steps</h6>

            <ol className="small text-muted ps-3">
              <li className="text-success"><del>Configure AI Assistant</del></li>
              <li>Select target contacts</li>
              <li>Generate personalized emails</li>
              <li>Review & Send campaign</li>
            </ol>
          </div>

        </div>
      </div>
    </div>
  );
}

export default AiFinalConfig;
