import { FaCloudUploadAlt } from "react-icons/fa";
import { useState } from "react";
import { Link } from "react-router-dom";


export default function EmailLists() {
  const [view, setView] = useState("grid");

  const lists = [
    { name: "final test", valid: 5, openRate: "0%", status: "active", quality: "poor" },
    { name: "madhu", valid: 24, openRate: "0%", status: "active", quality: "poor" },
    { name: "test vercel", valid: 24, openRate: "0%", status: "active", quality: "poor" }
  ];

  return (
    <div className="p-4">

      {/* HEADER + BUTTONS */}
      <div className="d-flex justify-content-between align-items-center mb-2 flex-wrap">
        <div>
          <h2 className="fw-bold m-0">Email Lists</h2>
          <p className="text-muted small m-0">Welcome back, ravi! Manage your email campaigns</p>
        </div>

        <div className="d-flex gap-2 mt-2 mt-md-0">
          <button className="btn btn-outline-secondary">Refresh</button>
          <Link to="/email-lists/upload" className="btn btn-primary d-flex align-items-center gap-2">
            <FaCloudUploadAlt size={18} /> Upload Email List
          </Link>

        </div>
      </div>

      {/* STATS BOXES */}
      <div className="d-flex gap-3 flex-wrap mb-4">
        <div className="info-box blue"><h6 className="fw-bold m-0">Total Lists</h6><p className="m-0 small text-muted">7 Active campaigns</p></div>
        <div className="info-box green"><h6 className="fw-bold m-0">Total Contacts</h6><p className="m-0 small text-muted">74 Valid contacts</p></div>
        <div className="info-box purple"><h6 className="fw-bold m-0">This Month</h6><p className="m-0 small text-muted">+55 New additions</p></div>
        <div className="info-box yellow"><h6 className="fw-bold m-0">Avg. Quality</h6><p className="m-0 small text-muted">40% Data quality score</p></div>
        <div className="info-box red"><h6 className="fw-bold m-0">Open Rate</h6><p className="m-0 small text-muted">0% Average opens</p></div>
        <div className="info-box cyan"><h6 className="fw-bold m-0">Click Rate</h6><p className="m-0 small text-muted">0% Average clicks</p></div>
      </div>

      {/* SEARCH + STATUS + FILTER + GRID/LIST (SAME LINE) */}
<div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">

  {/* LEFT SIDE: SEARCH */}
  <input
    type="text"
    className="form-control search-bar"
    placeholder="Search lists by name, description, or tags..."
  />

  {/* RIGHT SIDE: STATUS + FILTER + GRID/LIST */}
  <div className="d-flex align-items-center gap-2">

    {/* ALL STATUS */}
    <select className="form-select status-dropdown">
      <option>All Status</option>
      <option>Active</option>
      <option>Inactive</option>
    </select>

    {/* FILTER BUTTON */}
    <button className="btn btn-light border filter-btn">Filters</button>

    {/* SPACE BEFORE GRID/LIST */}
    <div className="vr mx-1 d-none d-md-block"></div>

    {/* GRID BUTTON */}
    <button
      className={`toggle-btn ${view === "grid" ? "active" : ""}`}
      onClick={() => setView("grid")}
    >
      Grid
    </button>

    {/* LIST BUTTON */}
    <button
      className={`toggle-btn ${view === "list" ? "active" : ""}`}
      onClick={() => setView("list")}
    >
      List
    </button>

  </div>
</div>


      {/* EMAIL LIST CARDS */}
      <div className="row g-4">
        {lists.map((list, i) => (
          <div key={i} className="col-md-4">
            <div className="emailListCard">
              <div className="gradient-border"></div>

              <div className="p-3">
                <div className="d-flex justify-content-between">
                  <span className="status-badge active">{list.status}</span>
                  <span className="status-badge poor">{list.quality}</span>
                </div>

                <h5 className="mt-3 fw-semibold">{list.name}</h5>
                <p className="text-muted small">No description provided</p>

                <div className="d-flex justify-content-between pt-2">
                  <div>
                    <h6 className="fw-bold m-0">{list.valid}</h6>
                    <small className="text-muted">Valid Contacts</small>
                  </div>

                  <div>
                    <h6 className="fw-bold m-0">{list.openRate}</h6>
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
