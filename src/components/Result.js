export default function Result(){

  return(
    <div className="page">

      <div className="glass">

        <h2 className="title">Verification Result ✅</h2>

        <div className="result-box">

          <div className="success-badge">
            ✔
          </div>

          <h3>Identity Verified Successfully</h3>

          <p className="result-text">
            Your identity has been successfully authenticated through
            multi-layer verification including OTP, Knowledge-based
            questions and Biometric authentication.
          </p>

          <p className="status">
            Status: <span className="ok">Eligible to Vote</span>
          </p>

          <button className="btn-green">
            Download Verification Receipt
          </button>

        </div>

      </div>

    </div>
  );
}
