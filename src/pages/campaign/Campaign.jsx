import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaPlus } from "react-icons/fa";
import {
  FaBullseye,
  FaRegEdit,
  FaRobot,
  FaUserFriends,
  FaEnvelopeOpenText,
  FaMousePointer
} from "react-icons/fa";

import './Campaign.css'

function Campaign() {
  const [view, setView] = useState("grid");

  const campaigns = [
    { name: "test final", recipients: 5, openRate: "0%", status: "draft" },
    { name: "madhu hero", recipients: 5, openRate: "0%", status: "draft" },
    { name: "ravi kojja", recipients: 5, openRate: "120%", status: "completed" },
  ];

  return (
    <div className="p-4">

      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center">
        <div>
          <h2 className="fw-bold">Email Campaigns</h2>
          <p className="text-muted">Create, manage, and track your campaigns</p>
        </div>

        <div className="d-flex gap-2">
          <button className="btn btn-outline-secondary">Refresh</button>

          <Link to="/campaigns/create" className="btn btn-primary d-flex align-items-center gap-2">
            <FaPlus /> New Campaign
          </Link>
        </div>
      </div>

      {/* STATS BOXES */}
<div className="stat-box stat-blue">
  <div className="left">
    <div className="stat-title">Total Campaigns</div>
    <div className="stat-value">11</div>
    <div className="stat-subtext">All campaigns</div>
  </div>
  <FaBullseye className="stat-icon" />
</div>

<div className="stat-box stat-green">
  <div className="left">
    <div className="stat-title">Manual Campaigns</div>
    <div className="stat-value">0</div>
    <div className="stat-subtext">User created</div>
  </div>
  <FaRegEdit className="stat-icon" />
</div>

<div className="stat-box stat-purple">
  <div className="left">
    <div className="stat-title">AI Campaigns</div>
    <div className="stat-value">11</div>
    <div className="stat-subtext">AI personalized</div>
  </div>
  <FaRobot className="stat-icon" />
</div>

<div className="stat-box stat-orange">
  <div className="left">
    <div className="stat-title">Total Recipients</div>
    <div className="stat-value">55</div>
    <div className="stat-subtext">Email contacts</div>
  </div>
  <FaUserFriends className="stat-icon" />
</div>

<div className="stat-box stat-pink">
  <div className="left">
    <div className="stat-title">Open Rate</div>
    <div className="stat-value">60%</div>
    <div className="stat-subtext">Opens (events)</div>
  </div>
  <FaEnvelopeOpenText className="stat-icon" />
</div>

<div className="stat-box stat-cyan">
  <div className="left">
    <div className="stat-title">Click Rate</div>
    <div className="stat-value">0%</div>
    <div className="stat-subtext">Average clicks</div>
  </div>
  <FaMousePointer className="stat-icon" />
</div>


      {/* SEARCH + FILTER ROW */}
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">

        <input
          type="text"
          className="form-control search-bar"
          placeholder="Search campaigns by name, description, or email list..."
        />

        <div className="d-flex gap-2">
          <select className="form-select">
            <option>All Status</option>
            <option>Draft</option>
            <option>Completed</option>
          </select>

          <select className="form-select">
            <option>All Types</option>
            <option>Manual</option>
            <option>AI</option>
          </select>

          <button className="btn btn-light border">Filters</button>

          <button onClick={() => setView("grid")} className={`toggle-btn ${view === "grid" ? "active" : ""}`}>
            Grid
          </button>

          <button onClick={() => setView("list")} className={`toggle-btn ${view === "list" ? "active" : ""}`}>
            List
          </button>
        </div>
      </div>

      {/* CAMPAIGN CARDS */}
      <div className="row g-4">
        {campaigns.map((c, i) => (
          <div key={i} className="col-md-4">
            <div className="emailListCard">
              <div className="gradient-border"></div>
              <div className="p-3">
                <span className="status-badge">{c.status}</span>

                <h5 className="fw-semibold mt-2">{c.name}</h5>
                <p className="text-muted small">No description available</p>

                <div className="d-flex justify-content-between mt-3">
                  <div>
                    <h6 className="fw-bold m-0">{c.recipients}</h6>
                    <small className="text-muted">Recipients</small>
                  </div>
                  <div>
                    <h6 className="fw-bold m-0">{c.openRate}</h6>
                    <small className="text-muted">Open Rate</small>
                  </div>
                </div>

              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Campaign;
