import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";

import Home from "./components/Home";
import VoterForm from "./components/VoterForm";
import OTP from "./components/OTP";
import KnowledgeCheck from "./components/KnowledgeCheck";
import Biometric from "./components/Biometric";
import FraudAlert from "./components/FraudAlert";
import Result from "./components/Result";
import Chatbot from "./components/Chatbot";

function App() {
  return (
    <Router>

      {/* 🔵 NAVBAR */}
      <header className="navbar">
        <h2 className="logo">AI-Driven Voter Verification</h2>

        <nav>
          <Link to="/">Home</Link>
          <Link to="/verify">Verify</Link>
          <Link to="/otp">OTP</Link>
          <Link to="/kbv">KBV</Link>
          <Link to="/biometric">Biometric</Link>
          <Link to="/fraud">Fraud Check</Link>
          <Link to="/result">Result</Link>
          <Link to="/chatbot">Chatbot</Link>
        </nav>
      </header>


      {/* 🟣 MAIN CONTENT AREA */}
      <div className="page">

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/verify" element={<VoterForm />} />
          <Route path="/otp" element={<OTP />} />
          <Route path="/kbv" element={<KnowledgeCheck />} />
          <Route path="/biometric" element={<Biometric />} />
          <Route path="/fraud" element={<FraudAlert />} />
          <Route path="/result" element={<Result />} />
          <Route path="/chatbot" element={<Chatbot />} />
        </Routes>

      </div>

    </Router>
  );
}

export default App;
