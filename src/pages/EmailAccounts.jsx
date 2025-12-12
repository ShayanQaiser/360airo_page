import { FaPlus } from "react-icons/fa";
import { MdDelete, MdOutlineModeEditOutline } from "react-icons/md";
import { BsGraphUp } from "react-icons/bs";

export default function EmailAccounts() {
  const accounts = [
    {
      email: "madhu.k@globopersona.com",
      type: "SMTP/IMAP",
      sent: "0/100 sent today",
      status: "Active",
      verified: true,
      lastUsed: "today"
    },
    {
      email: "test@globopersona.com",
      type: "SMTP/IMAP",
      sent: "0/100 sent today",
      status: "Active",
      verified: true,
      lastUsed: "today"
    },
    {
      email: "kotlamadhu0614@gmail.com",
      type: "OAuth",
      sent: "0/100 sent today",
      status: "Active",
      verified: true,
      lastUsed: "9/15/2025"
    }
  ];

  return (
    <div className="p-4">

      {/* HEADER */}
      <div className="d-flex align-items-center justify-content-between mb-2">
        <div>
          <h2 className="fw-bold">Email Configuration</h2>
          <span className="badge bg-success">Online</span>
          <p className="text-muted small mt-2">Manage your email accounts and SMTP settings</p>
        </div>

        <div className="d-flex gap-2">
          <button className="btn btn-outline-secondary">Refresh</button>
          <button className="btn btn-primary d-flex align-items-center gap-2">
            <FaPlus /> Add Email Account
          </button>
        </div>
      </div>

      {/* STATS ROW */}
      <div className="row g-4 mb-4">

        <div className="col-md-3">
          <div className="stat-small-card card-green text-center">
            <h6 className="fw-bold m-0">Active Accounts</h6>
            <p className="m-0 small">3 of 3 total</p>
          </div>
        </div>

        <div className="col-md-3">
          <div className="stat-small-card card-blue text-center">
            <h6 className="fw-bold m-0">Daily Limit</h6>
            <p className="m-0 small">300 emails per day</p>
          </div>
        </div>

        <div className="col-md-3">
          <div className="stat-small-card card-purple text-center">
            <h6 className="fw-bold m-0">Sent Today</h6>
            <p className="m-0 small">0 across all accounts</p>
          </div>
        </div>

        <div className="col-md-3">
          <div className="stat-small-card card-orange text-center">
            <h6 className="fw-bold m-0">Utilization</h6>
            <p className="m-0 small">0% of daily capacity</p>
          </div>
        </div>

      </div>

      {/* EMAIL ACCOUNTS LIST */}
      <div className="mt-3">
        {accounts.map((acc, i) => (
          <div key={i} className="email-account-card">

            <div className="d-flex align-items-center gap-3">

              {/* ICON */}
              <div className="email-icon">📧</div>

              <div style={{ flex: 1 }}>
                <h6 className="fw-bold m-0">{acc.email}</h6>
                <p className="text-muted small m-0">
                  {acc.type} • {acc.sent}
                </p>
              </div>

              {/* STATUS */}
              <span className="badge bg-success">{acc.status}</span>

              {/* VERIFIED */}
              {acc.verified && (
                <span className="badge bg-primary">Verified</span>
              )}

              {/* ACTIONS */}
              <div className="d-flex align-items-center gap-3 ms-3">
                <BsGraphUp className="action-icon text-primary" size={20} />
                <MdOutlineModeEditOutline className="action-icon text-success" size={20} />
                <MdDelete className="action-icon text-danger" size={20} />
              </div>

            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
