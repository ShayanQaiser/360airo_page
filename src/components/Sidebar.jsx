import { AiOutlineHome, AiOutlineMail } from "react-icons/ai";
import { PiUsersThreeDuotone } from "react-icons/pi";
import { TbSend } from "react-icons/tb";
import { MdOutlineAnalytics } from "react-icons/md";
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import './Sidebar.css'
export default function Sidebar() {
  const { pathname } = useLocation();
  const [expanded, setExpanded] = useState(false);

  const menu = [
    { icon: <AiOutlineHome size={20} />, link: "/", label: "Dashboard" },
    { icon: <PiUsersThreeDuotone size={20} />, link: "/email-lists", label: "Email Lists" },
    { icon: <AiOutlineMail size={20} />, link: "/email-accounts", label: "Email Accounts" },
    { icon: <TbSend size={20} />, link: "/campaigns", label: "Email Campaign" },
    { icon: <MdOutlineAnalytics size={20} />, link: "/analytics", label: "Analytics" },
  ];

  return (
    <div
      className={`sidebar ${expanded ? "expanded" : ""}`}
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
    >
      <div className="sidebar-logo">{expanded ? "360airo" : "📧"}</div>

      <div className="sidebar-menu">
        {menu.map((m, i) => (
          <Link
            key={i}
            to={m.link}
            className={`sidebar-item ${pathname === m.link ? "active" : ""}`}
          >
            <div className="sidebar-icon">{m.icon}</div>

            {expanded && <span className="sidebar-label">{m.label}</span>}

            {pathname === m.link && <div className="active-dot"></div>}
          </Link>
        ))}
      </div>
    </div>
  );
}
