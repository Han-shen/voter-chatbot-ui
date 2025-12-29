export default function VoterForm(){

  return(
    <div className="page">

<div className="glass">

  <h2 className="title">Verify Your Identity 🪪</h2>

  <p>Please enter your voter details to continue.</p>

  <div className="form">

    <label>Full Name</label>
    <input placeholder="Enter your full name" />

    <label>Voter ID</label>
    <input placeholder="Enter Voter ID" />

    <label>Date of Birth</label>
    <input type="date" />

    <label>State / District</label>
    <input placeholder="State / District" />

  </div>

  <a href="/otp">
    <button className="btn-blue">
      Continue ➜ OTP Verification
    </button>
  </a>

</div>


    </div>
  );
}
