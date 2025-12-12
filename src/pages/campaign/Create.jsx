import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUsers } from "react-icons/fa";
import './Create.css'

function Create() {
  const navigate = useNavigate();
  const [campaignName, setCampaignName] = useState("");
  const [selectedList, setSelectedList] = useState("");

  const emailLists = [
    { name: "final test", recipients: 5 },
    { name: "madhu", recipients: 24 },
    { name: "test vercel", recipients: 24 },
  ];

  const goNext = () => {
    navigate("/campaigns/choose-approach");
  };

  return (
    <div className="p-4">

      {/* BACK LINK */}
      <Link to="/campaigns" className="text-muted small d-inline-block mb-2">
        ← Back to Campaigns
      </Link>

      {/* STEP LABEL */}
      <p className="text-primary fw-semibold small m-0">Step 1 of 3</p>

      {/* TITLE */}
      <h2 className="fw-bold m-0 mt-1">Create New Campaign</h2>
      <p className="text-muted mb-4">
        Set up your campaign name and choose which audience to target
      </p>

      {/* FLEX CONTAINER FOR CARDS */}
      <div className="d-flex gap-4 flex-wrap">

        {/* LEFT CARD – CAMPAIGN DETAILS */}
        <div className="create-card left-card">

          <h5 className="fw-bold mb-2">Campaign Details</h5>
          <p className="text-muted small">Enter your campaign information and select your target audience</p>

          {/* Campaign Name */}
          <label className="form-label fw-semibold mt-3">Campaign Name</label>
          <input
            type="text"
            className="form-control input-lg"
            placeholder="Enter name"
            value={campaignName}
            onChange={(e) => setCampaignName(e.target.value)}
          />

          {/* Target Audience */}
          <label className="form-label fw-semibold mt-4">Target Audience</label>
          <div className="audience-dropdown p-2">
            <select
              className="form-select"
              value={selectedList}
              onChange={(e) => setSelectedList(e.target.value)}
            >
              <option value="">Select an email list</option>
              {emailLists.map((list, i) => (
                <option key={i} value={list.name}>
                  {list.name} — {list.recipients} contacts
                </option>
              ))}
            </select>
          </div>

          {/* NEXT BUTTON */}
          <button className="btn btn-primary w-100 mt-4" onClick={goNext}>
            Next →
          </button>

        </div>

        {/* RIGHT CARD – PREVIEW */}
        <div className="create-card right-card">

          <h5 className="fw-bold mb-2">Campaign Preview</h5>
          <p className="text-muted small">Review your campaign setup</p>

          {/* NAME */}
          <p className="fw-semibold small mt-3 mb-1">CAMPAIGN NAME</p>
          <p className="text-muted small">{campaignName || "Not entered"}</p>

          <hr />

          {/* AUDIENCE */}
          <p className="fw-semibold small mb-1">TARGET AUDIENCE</p>
          <p className="text-muted small">
            {selectedList ? (
              <>
                {selectedList}
                <br />
                <FaUsers size={12} />{" "}
                {emailLists.find((l) => l.name === selectedList)?.recipients} contacts
              </>
            ) : (
              "No list selected"
            )}
          </p>

          <hr />

          {/* PROGRESS */}
          <p className="fw-semibold small mb-1">PROGRESS</p>
          <p className="small text-muted">Step 1 of 3 — 33%</p>

          <div className="progress mb-3">
            <div className="progress-bar" style={{ width: "33%" }}></div>
          </div>

          {/* NEXT STEPS */}
          <p className="fw-semibold small mb-1">NEXT STEPS</p>

          <ul className="small text-muted ps-3">
            <li>Choose Your Approach</li>
            <li>Review & Launch</li>
          </ul>

        </div>

      </div>
    </div>
  );
}

export default Create;
