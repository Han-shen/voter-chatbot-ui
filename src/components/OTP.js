import { useState, useRef, useEffect } from "react";

const SECRET = "MYDEMOSECRET123";

function generateOTP(){

  let time = Math.floor(Date.now() / 30000);
  let hash = 0;

  for(let i = 0; i < SECRET.length; i++){
    hash += SECRET.charCodeAt(i) * time;
  }

  return (hash % 1000000).toString().padStart(6,"0");
}

export default function OTP(){

  const [code,setCode] = useState(generateOTP());

  useEffect(()=>{
    const timer = setInterval(()=>{
      setCode(generateOTP());
    },1000);

    return ()=>clearInterval(timer);
  },[]);


  const inputs = useRef([]);
  const [otp, setOtp] = useState(new Array(6).fill(""));

  const handleChange = (value, index) => {

    if(isNaN(value)) return;

    let newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if(value && index < 5){
      inputs.current[index + 1].focus();
    }
  };

  const handleKey = (e, i) => {
    if(e.key === "Backspace" && i > 0){
      inputs.current[i - 1].focus();
    }
  };

  return(
    <div className="page">

      <div className="glass">

        <h2 className="title">OTP Verification 🔐</h2>

        <p>Enter the authenticator-generated OTP below.</p>

        <p style={{opacity:0.8}}>
          Demo Authenticator Code (changes every 30 sec):
        </p>

        <h2 style={{color:"#38bdf8"}}>
          {code}
        </h2>

        <div className="otp-box">

          {otp.map((d,i)=>(
            <input
              key={i}
              maxLength={1}
              value={d}
              ref={(el)=>inputs.current[i]=el}
              onChange={(e)=>handleChange(e.target.value,i)}
              onKeyDown={(e)=>handleKey(e,i)}
            />
          ))}

        </div>

        <a href="/kbv">
          <button className="btn-blue">
            Verify OTP ➜ Continue
          </button>
        </a>

      </div>

    </div>
  );
}
