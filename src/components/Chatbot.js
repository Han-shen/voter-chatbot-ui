import { useState } from "react";

export default function Chatbot(){

  const [messages,setMessages] = useState([
    {from:"bot", text:"Hello! 👋 I am your voter verification assistant. How can I help you today?"}
  ]);

  const [input,setInput] = useState("");

  const sendMessage = () => {
    if(!input.trim()) return;

    setMessages([...messages, {from:"user", text:input}]);

    setTimeout(()=>{
      setMessages(prev=>[
        ...prev,
        {from:"bot", text:"Thanks for your message. Our system will guide you through secure verification 😊"}
      ]);
    },800);

    setInput("");
  };

  return(
    <div className="page">

      <div className="glass">

        <h2 className="title">Chatbot Assistant 🤖</h2>

        {/* CHAT AREA */}
        <div className="chat-window">

          {messages.map((m,i)=>(
            <div key={i}
              className={m.from==="user" ? "msg user" : "msg bot"}>
              {m.text}
            </div>
          ))}

        </div>

        {/* INPUT BAR */}
        <div className="chat-input">

          <input
            placeholder="Type your message..."
            value={input}
            onChange={e=>setInput(e.target.value)}
          />

          <button className="btn-blue" onClick={sendMessage}>
            Send
          </button>

        </div>

      </div>

    </div>
  );
}
