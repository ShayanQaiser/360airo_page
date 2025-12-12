import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./AiEmailPreview.css";
import { FaRobot } from "react-icons/fa";

function AiEmailPreview() {
  const navigate = useNavigate();
  const location = useLocation();
  const selected = location.state?.selected || [];

  const [generated, setGenerated] = useState(false);

  // APPROVAL STATE (stores approved contact IDs)
  const [approved, setApproved] = useState([]);

  const toggleApprove = (id) => {
    if (approved.includes(id)) {
      setApproved(approved.filter((x) => x !== id));
    } else {
      setApproved([...approved, id]);
    }
  };

  return (
    <div className="preview-wrapper fade-in">

      {/* Back Link */}
      <p className="back-link" onClick={() => navigate(-1)}>
        ← Back to Content Selection
      </p>

      {/* Page Title */}
      <h2 className="page-title">AI Generated Email Preview</h2>
      <p className="subtitle">
        Ready to generate emails for {selected.length} contacts
      </p>

      {/* INFO ROW */}
      <div className="info-row slide-up">
        <div className="info-box">
          <strong>Campaign</strong>
          <p>land scaping</p>
        </div>

        <div className="info-box">
          <strong>Total Selected</strong>
          <p>{selected.length} contacts</p>
        </div>

        <div className="info-box">
          <strong>Generated</strong>
          <p>{generated ? selected.length : 0} emails</p>
        </div>

        <div className="info-box">
          <strong>Status</strong>
          <p>{approved.length} approved</p>
        </div>

        {generated && (
          <button
            className="validate-btn"
            onClick={() =>
              navigate("/campaign/ai-personalized/validate", {
                state: { approved },
              })
            }
          >
            Validate & Schedule ({approved.length})
          </button>
        )}
      </div>

      {/* PURPLE BOX — REMOVE AFTER GENERATED */}
      {!generated && (
        <div className="generate-box slide-up">
          <FaRobot className="big-ai-icon" />

          <h3 className="white-title">Ready to Generate AI Emails</h3>

          <p className="white-subtitle">
            Generate personalized emails for your first {selected.length} contacts.
          </p>

          <button className="generate-btn" onClick={() => setGenerated(true)}>
            Generate Email Pitches →
          </button>
        </div>
      )}

      {/* AFTER GENERATED EMAILS */}
      {generated && (
        <div className="emails-section slide-up">
          {selected.map((id) => (
            <div key={id} className="email-card fade-in">

              {/* CONTACT NAME (DUMMY) */}
              <h4>Contact #{id}</h4>

              {/* GENERATED EMAIL */}
              <p className="email-body">
                <strong>Subject:</strong> Sample AI Personalized Subject Line
                <br /><br />
                Hi Contact #{id},<br />
                This is sample generated content for preview purposes.
                Your real AI-generated email will appear here.
              </p>

              {/* ACTION BUTTONS */}
              <div className="email-actions">

                {/* APPROVE BUTTON TOGGLE */}
                <button
                  className={`approve-btn ${approved.includes(id) ? "approved" : ""}`}
                  onClick={() => toggleApprove(id)}
                >
                  {approved.includes(id) ? "Approved ✓" : "Approve"}
                </button>

                <button className="reject-btn">Reject</button>
                <button className="edit-btn">Edit</button>
                <button className="regen-btn">Regenerate</button>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default AiEmailPreview;
