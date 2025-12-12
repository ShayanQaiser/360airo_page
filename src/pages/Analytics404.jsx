import React from "react";
import { useNavigate } from "react-router-dom";
import { MdOutlineAnalytics } from "react-icons/md";

export default function Analytics404() {
  const navigate = useNavigate();

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
      color: "#fff",
      textAlign: "center",
      padding: "20px",
      fontFamily: "'Arial', sans-serif",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Animated background icon */}
      <MdOutlineAnalytics
        size={300}
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          opacity: 0.05,
          animation: "rotate 20s linear infinite",
        }}
      />

      <h1 style={{
        fontSize: "8rem",
        margin: 0,
        animation: "fadeIn 1.5s ease-in-out",
      }}>404</h1>

      <p style={{
        fontSize: "1.8rem",
        margin: "20px 0 40px",
        animation: "fadeIn 2s ease-in-out",
      }}>
        Oops! Analytics page not found.
      </p>

      <button
        onClick={() => navigate("/")}
        style={{
          padding: "15px 30px",
          fontSize: "1rem",
          backgroundColor: "#00ffcc",
          border: "none",
          borderRadius: "50px",
          cursor: "pointer",
          color: "#000",
          fontWeight: "bold",
          transition: "all 0.3s ease",
        }}
        onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"}
        onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
      >
        Go Back to Dashboard
      </button>

      {/* Animations */}
      <style>
        {`
          @keyframes rotate {
            from { transform: translate(-50%, -50%) rotate(0deg); }
            to { transform: translate(-50%, -50%) rotate(360deg); }
          }
          @keyframes fadeIn {
            0% { opacity: 0; transform: translateY(-20px); }
            100% { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </div>
  );
}
