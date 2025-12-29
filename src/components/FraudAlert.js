export default function FraudAlert(){

  return(
    <div className="page">

      <div className="glass">

        <h2 className="title">⚠ Security Alert</h2>

        <div className="fraud-box">

          <div className="danger-badge">
            !
          </div>

          <h3>Suspicious Activity Detected</h3>

          <p className="fraud-text">
            Your verification attempt has been flagged as suspicious.
            For your security, this session has been temporarily blocked.
          </p>

          <p className="fraud-sub">
            Please contact the election authority or try again later.
          </p>

          <a href="/verify">
            <button className="btn-red">
              Start New Verification
            </button>
          </a>

        </div>

      </div>

    </div>
  );
}
