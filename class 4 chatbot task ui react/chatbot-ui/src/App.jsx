import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const sendMessage = async () => {

    if(message.trim()==="") return;

    const userMessage = { sender: "user", text: message };

    setChat([...chat, userMessage]);

    const res = await axios.post("http://127.0.0.1:8000/chatbot/chat", {
      message: message
    });

    const botMessage = { sender: "bot", text: res.data.reply };

    setChat(prev => [...prev, botMessage]);

    setMessage("");
  };

  return (

    <div className="chat-container">

      <h2>SARVAM AI </h2>

      <div className="chat-box">

        {chat.map((msg, index) => (

          <div key={index} className={msg.sender==="user" ? "user-msg" : "bot-msg"}>

            {msg.text}

          </div>

        ))}

      </div>

      <div className="input-area">

        <input
          value={message}
          onChange={(e)=>setMessage(e.target.value)}
          placeholder="Type a message..."
        />

        <button onClick={sendMessage}>Send</button>

      </div>

    </div>

  );
}

export default App;





































































































































































// import { useState } from "react";
// import './App.css';

// import Login from "./Pages/Login";
// import Register from "./Pages/Register";
// import { Route,Routes } from "react-router";

// function App() {
//   const [count,setCount]=useState(0)  
//   return(
//     <>
//     <Routes>
//     <Route element={<Login/>} path="/"/>
//     <Route element={<Register/>} path="/register"/>
//     </Routes>
//     </>
//   )
// }
//   export default App;


