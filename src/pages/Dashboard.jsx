import React from "react";
import "./Dashboard.css";
import { FaBullhorn, FaUsers, FaEye, FaMousePointer, FaDollarSign, FaTimesCircle } from "react-icons/fa";

export default function Dashboard() {
  return (
    <div className="dashboard-wrapper fade-page">

      {/* HEADER */}
      <h2 className="dash-title">Dashboard Overview</h2>
      <p className="dash-welcome">
        Welcome back, ravi! <span className="status-badge">🟢 All systems operational</span>
      </p>

      {/* TOP STATS BAR */}
      <div className="top-stats-row">
        <div className="top-stat-box">
          <h4>47</h4>
          <p>Campaigns</p>
        </div>

        <div className="top-stat-box">
          <h4>12.8K</h4>
          <p>Subscribers</p>
        </div>

        <div className="top-stat-box">
          <h4>28.4%</h4>
          <p>Open Rate</p>
        </div>

        <div className="top-stat-box">
          <h4>4.7%</h4>
          <p>Click Rate</p>
        </div>
      </div>

      {/* PERFORMANCE OVERVIEW */}
      <h3 className="section-title">Performance Overview</h3>
      <p className="section-subtitle">Track your email marketing metrics in real-time</p>

      <div className="metric-grid">

        {/* CARD 1 */}
        <div className="metric-card card-blue">
          <div className="metric-header">
            <div className="metric-icon blue-bg"><FaBullhorn /></div>
            <span className="metric-change text-success">+12</span>
          </div>
          <h2 className="metric-value">47</h2>
          <p className="metric-label">Active & completed</p>
          <div className="metric-progress">
            <div className="progress-bar blue-bar" style={{ width: "85%" }}></div>
          </div>
        </div>

        {/* CARD 2 */}
        <div className="metric-card card-purple">
          <div className="metric-header">
            <div className="metric-icon purple-bg"><FaUsers /></div>
            <span className="metric-change text-success">+234</span>
          </div>
          <h2 className="metric-value">12,847</h2>
          <p className="metric-label">Engaged users</p>
          <div className="metric-progress">
            <div className="progress-bar purple-bar" style={{ width: "92%" }}></div>
          </div>
        </div>

        {/* CARD 3 */}
        <div className="metric-card card-green">
          <div className="metric-header">
            <div className="metric-icon green-bg"><FaEye /></div>
            <span className="metric-change text-success">+2.1%</span>
          </div>
          <h2 className="metric-value">28.4%</h2>
          <p className="metric-label">Last 30 days</p>
          <div className="metric-progress">
            <div className="progress-bar green-bar" style={{ width: "78%" }}></div>
          </div>
        </div>

        {/* CARD 4 */}
        <div className="metric-card card-orange">
          <div className="metric-header">
            <div className="metric-icon orange-bg"><FaMousePointer /></div>
            <span className="metric-change text-danger">-0.3%</span>
          </div>
          <h2 className="metric-value">4.7%</h2>
          <p className="metric-label">Click Rate</p>
        </div>

        {/* CARD 5 */}
        <div className="metric-card card-green">
          <div className="metric-header">
            <div className="metric-icon green-bg"><FaDollarSign /></div>
            <span className="metric-change text-success">+1,247</span>
          </div>
          <h2 className="metric-value">$24,847</h2>
          <p className="metric-label">From campaigns</p>
        </div>

        {/* CARD 6 */}
        <div className="metric-card card-red">
          <div className="metric-header">
            <div className="metric-icon red-bg"><FaTimesCircle /></div>
            <span className="metric-change text-danger">-0.5%</span>
          </div>
          <h2 className="metric-value">2.3%</h2>
          <p className="metric-label">Bounce rate</p>
        </div>

      </div>
    </div>
  );
}
