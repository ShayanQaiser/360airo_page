import { IoMdNotificationsOutline } from "react-icons/io";

export default function Topbar() {
  return (
    <div className="topbar">
      <div>
        <h2 className="fw-bold m-0">Dashboard Overview</h2>
        <p className="text-muted small m-0">
          Welcome back, ravi! <span className="text-success fw-semibold">All systems operational</span>
        </p>
      </div>

      <div className="d-flex align-items-center gap-4">
        <div className="d-flex gap-4 align-items-center top-stats-box">
          <div className="text-center">
            <h6 className="fw-bold m-0">47</h6>
            <small>Campaigns</small>
          </div>

          <div className="text-center">
            <h6 className="fw-bold m-0">12.8K</h6>
            <small>Subscribers</small>
          </div>

          <div className="text-center">
            <h6 className="fw-bold text-success m-0">28.4%</h6>
            <small>Open Rate</small>
          </div>
        </div>

        {/* Notifications */}
        <div className="position-relative">
          <IoMdNotificationsOutline size={24} />
          <span className="badge bg-danger position-absolute top-0 start-100 translate-middle p-1"></span>
        </div>

        {/* Profile circle */}
        <div className="user-circle">R</div>
      </div>
    </div>
  );
}
