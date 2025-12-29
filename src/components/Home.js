import { FaRobot, FaFingerprint, FaCheckCircle, FaShieldAlt } from "react-icons/fa";

export default function Home(){

  return(
    <div className="page">

      {/* MAIN CARD */}
      <div className="home-hero">

        <div>
          <h2>Welcome Citizen 👋</h2>

          <p>
            This platform helps you securely verify your voter identity using
            AI-driven chatbot assistance, OTP authentication, and multi-layer verification.
          </p>

          <a href="/verify">
            <button className="btn primary">
              Start Verification
            </button>
          </a>
        </div>

        <div className="hero-bot">
          <FaRobot size={120} />
        </div>

      </div>



      {/* 3 FEATURE CARDS */}
      <div className="grid">

        <div className="card">
          <FaShieldAlt size={30} />
          <h3>Verify Your Identity</h3>
          <p>Secure voter verification process</p>
        </div>

        <div className="card">
          <FaFingerprint size={30} />
          <h3>Biometric Security</h3>
          <p>Advanced fingerprint / face verification</p>
        </div>

        <div className="card">
          <FaCheckCircle size={30} />
          <h3>Fraud Detection</h3>
          <p>AI-powered risk monitoring</p>
        </div>

      </div>



      {/* FAQ + Chatbot Row */}
<div className="row">

  <div className="card faq">
    <h3>📌 FAQs & Election Info</h3>
    <ul>
      <li>✔ How to verify voter identity</li>
      <li>✔ Election schedule</li>
      <li>✔ Update instructions</li>
    </ul>
  </div>

  <div className="card chatbot-mini">

    <h3>🤖 Chatbot Assistant</h3>

    <div className="chat-preview">
      <p><b>Bot:</b> Hello! I will guide you through secure voter verification 😊</p>
    </div>

    <a href="/chatbot">
      <button className="btn-blue">
        Open Chatbot
      </button>
    </a>

  </div>

</div>



{/* WORKFLOW CARD */}
<div className="card workflow">

  <h3>📊 System Workflow</h3>

  <p>
    Your identity is verified securely in multiple stages:
  </p>

  <ul>
    <li>Chatbot greets & explains process</li>
    <li>User enters voter details</li>
    <li>OTP authentication</li>
    <li>Knowledge-based verification</li>
    <li>Biometric verification</li>
    <li>Fraud detection & logging</li>
    <li>Result generated</li>
  </ul>

</div>


    </div>
  );
}
