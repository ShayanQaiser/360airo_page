import React, { useState, useEffect } from "react";
import "./AiConfigure.css";
import { useNavigate } from "react-router-dom";
import { FaRobot } from "react-icons/fa";

function AiConfigure() {
  const navigate = useNavigate();

  // 8 Questions
  const questions = [
    "Hello! I'm excited to help you configure your email campaign. To get started, could you please share some details about your company or business? Specifically, what is your company name, and what do you specialize in?",
    "Thank you for sharing that detailed information about Whittlesey Landscape Supplies! Now, could you please describe the specific products or services that you will be promoting in this campaign?",
    "Great! It sounds like you offer a comprehensive range of landscaping supplies. Now, could you provide more details about your target audience? Specifically, what are the characteristics of the landscaping contractors you aim to reach, such as their location, size of their business, or any specific specialties they might have?",
    "Thank you for that information! Now, let's dive into the key pain points your target audience may be experiencing. What challenges do landscaping contractors, property managers, and homeowners typically face that your products and services can help address?",
    "Thank you for outlining those key pain points and the solutions you offer. Now, let's discuss the desired communication tone for your email campaign. How would you like the tone of your emails to come across? For example, should it be professional and formal, friendly and conversational, or perhaps something else?",
    "Understood! A formal yet friendly tone will be effective for building relationships. Now, what would you like the primary call-to-action (CTA) to be in your email campaign? For example, do you want recipients to schedule a consultation, request a quote, visit your website, or something else?",
    "Got it! Your primary call-to-action will encourage recipients to either send their supplies list for a quote or visit your office for lunch and review your offerings. Finally, can you please share your unique value proposition? What sets your company apart from competitors in the landscaping supplies market?",
    "Perfect! I have all the information needed. Your Al configuration is complete!"
  ];

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(Array(8).fill(""));

  const handleNext = () => {
    if (step < 7) {
      setStep(step + 1);
    }
  };

  const handleFinish = () => {
    navigate("/campaign/ai-personalized/configure", {
      state: { answers },
    });
  };

  return (
    <div className="ai-wrapper">
      <div className="ai-card">

        {/* HEADER */}
        <div className="ai-header">
          <div>
            <h5 className="text-white fw-bold">AI Email Strategist</h5>
            <p className="text-white small m-0">
              Creating 5 personalized emails
            </p>
          </div>

          <div className="close-btn">✕</div>
        </div>

        {/* PROGRESS BAR */}
        <div className="progress-container p-3">
          <p className="small fw-bold">Step {step + 1} of 8</p>
          <div className="progress">
            <div
              className="progress-bar"
              style={{ width: `${((step + 1) / 8) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* QUESTION BUBBLE */}
        <div className="ai-message">
          <div className="bot-icon">
            <FaRobot />
          </div>
          <p className="message-text">{questions[step]}</p>
        </div>

        {/* INPUT BOX — hidden for last message */}
        {step < 7 && (
          <div className="input-section">
            <textarea
              className="form-control ai-input"
              placeholder="Type your answer..."
              rows="3"
              value={answers[step]}
              onChange={(e) => {
                const updated = [...answers];
                updated[step] = e.target.value;
                setAnswers(updated);
              }}
            />

            <button
              className="btn send-btn"
              onClick={handleNext}
              disabled={!answers[step]}
            >
              Send →
            </button>
          </div>
        )}

        {/* LAST STEP: SHOW COMPLETION CARD */}
        {step === 7 && (
          <div className="text-center p-4">
            <img
              src="https://img.icons8.com/fluency/96/checked.png"
              alt="done"
              style={{ width: "70px" }}
            />
            <h4 className="fw-bold mt-3">Configuration Complete! 🎉</h4>
            <p className="text-muted small">
              Generating personalized emails...
            </p>

            <button className="btn btn-success mt-3" onClick={handleFinish}>
              Continue →
            </button>
          </div>
        )}

        {/* PAGE DOTS */}
        <div className="pagination-dots">
          {questions.map((_, i) => (
            <div key={i} className={`dot ${i === step ? "active" : ""}`}></div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AiConfigure;