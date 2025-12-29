export default function KnowledgeCheck(){

  return(
    <div className="page">

      <div className="glass">

        <h2 className="title">Knowledge-Based Verification 🧠</h2>

        <p>
          Answer the following security questions to verify your identity.
        </p>

        <div className="form">

          <label>What is your Father's First Name?</label>
          <input placeholder="Enter answer" />

          <label>In which year were you born?</label>
          <input placeholder="YYYY" />

          <label>Registered District</label>
          <input placeholder="Enter your district" />
          
        </div>

        <a href="/biometric">
          <button className="btn-blue" style={{marginTop:"15px"}}>
            Continue ➜ Biometric Verification
          </button>
        </a>

      </div>

    </div>
  );
}
