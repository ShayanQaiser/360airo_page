import React, { useState } from "react";
import "./SelectTargetAudience.css";
import { Link,useNavigate } from "react-router-dom";

function SelectTargetAudience() {
  const [selected, setSelected] = useState([1, 2, 3, 4, 5]);
  const navigate = useNavigate(); 

  const contacts = [
    {
      id: 1,
      name: "Ashley Powers",
      email: "ashley.leadflux@outlook.com",
      company: "Douglass Colony Group",
      job: "Chief Financial Officer",
      location: "Commerce City CO",
      phone: "Jaci Powers",
      potential: "6 fields",
    },
    {
      id: 2,
      name: "Christopher Gerry",
      email: "christopher.leadflux@outlook.com",
      company: "R. P. Marzilli & Company, Inc.",
      job: "Chief Financial Officer",
      location: "Medway MA",
      phone: "Paula Gerry",
      potential: "6 fields",
    },
    {
      id: 3,
      name: "Emily Hasegawa",
      email: "emily.leadflux@outlook.com",
      company: "ELS Architecture & Urban Design",
      job: "Principal, Chief Design Officer",
      location: "Berkeley CA",
      phone: "Kenneth Hasegawa",
      potential: "6 fields",
    },
    {
      id: 4,
      name: "Michael King",
      email: "michael.leadflux@outlook.com",
      company: "Schlouch Incorporated",
      job: "CFO",
      location: "Blandon PA",
      phone: "Rich King",
      potential: "6 fields",
    },
    {
      id: 5,
      name: "Sarah Hallquist",
      email: "sarah.leadflux@outlook.com",
      company: "HPM, Inc.",
      job: "Chief Executive Officer",
      location: "Englewood CO",
      phone: "Ray Hallquist",
      potential: "6 fields",
    },
  ];

  const toggleSelect = (id) => {
    setSelected((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="target-wrapper">

      {/* Back Link */}
      <Link to="/campaign/ai-personalized/configure" className="back-link">
        ← Back to AI Configuration
      </Link>

      {/* Page Title */}
      <h2 className="page-title">Select Target Audience</h2>
      <p className="page-subtitle">Choose contacts for AI personalization</p>

      {/* Top Pills */}
      <div className="top-info">

        <div className="pill">
          <label>Campaign</label>
          <span>land scaping</span>
        </div>

        <div className="pill">
          <label>Email List</label>
          <span>test360marco — Connected</span>
        </div>

        <div className="pill">
          <label>Available Contacts</label>
          <span>5 contacts</span>
        </div>

        <div className="pill purple-pill">
          <label>Selected</label>
          <span className="purple-text fw-bold">{selected.length} contacts</span>
        </div>

      </div>

      {/* Search + Filters Row */}
      <div className="toolbar">

        <input type="text" placeholder="Search contacts..." className="search-input" />

        <select className="status-select">
          <option>All Statuses</option>
        </select>

        <button className="btn-light" onClick={() => setSelected(contacts.map(c => c.id))}>
          Select All
        </button>

        <button className="btn-light" onClick={() => setSelected([])}>
          Deselect All
        </button>

        <button className="continue-btn" onClick={() => navigate("/campaign/ai-personalized/preview", { 
          state: { selected } 
        })}>
          Continue with {selected.length} contacts →
        </button>

      </div>

      {/* Table */}
      <div className="table-container">

        <table>
          <thead>
            <tr>
              <th></th>
              <th>Name ↑↓</th>
              <th>Email ↑↓</th>
              <th>Company ↑↓</th>
              <th>Job Title ↑↓</th>
              <th>Location ↑↓</th>
              <th>Phone</th>
              <th>AI Potential</th>
            </tr>
          </thead>

          <tbody>
            {contacts.map((c) => (
              <tr key={c.id}>
                <td>
                  <input
                    type="checkbox"
                    checked={selected.includes(c.id)}
                    onChange={() => toggleSelect(c.id)}
                  />
                </td>

                <td>
                  <div className="person-cell">
                    <div className="avatar">{c.name[0]}{c.name.split(" ")[1][0]}</div>
                    {c.name}
                  </div>
                </td>

                <td className="email">{c.email}</td>
                <td>{c.company}</td>
                <td>{c.job}</td>
                <td>{c.location}</td>
                <td>{c.phone}</td>

                <td className="potential">✔ {c.potential}</td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </div>
  );
}

export default SelectTargetAudience;
