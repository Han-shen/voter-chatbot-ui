export default function Biometric(){

  return(
    <div className="page">

      <div className="glass">

        <h2 className="title">Biometric Verification 🔐</h2>

        <p>
          Please verify your identity using biometric authentication.
        </p>


        {/* 🔵 Fingerprint Box */}
        <div className="bio-box">

          <div className="fingerprint">
            🔵
          </div>

          <p className="scan-text">
            Place your finger on the scanner
          </p>

          <button className="btn-blue">
            Start Scan
          </button>

        </div>


        <a href="/result">
          <button className="btn-green" style={{marginTop:"15px"}}>
            Continue ➜ View Result
          </button>
        </a>

      </div>

    </div>
  );
}
