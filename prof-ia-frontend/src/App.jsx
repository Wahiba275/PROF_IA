import axios from "axios";
import ReactMarkdown from "react-markdown";
import { useState, useEffect, useRef } from "react";
import "./output.css"; 

export default function App() {
  const [msg, setMsg] = useState("");
  const [code, setCode] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat, loading]);

  const send = async () => {
    if (!msg && !code) return;

    setLoading(true);

    setChat((prev) => [
      ...prev,
      { sender: "user", text: msg }
    ]);

    const res = await axios.post("http://localhost:8000/chat", {
      message: msg,
      code: code ? code : null,
    });

  
    setChat((prev) => [
      ...prev,
      { sender: "bot", text: res.data.response }
    ]);

    setMsg("");
    setCode("");
    setLoading(false);
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-gray-100">

  
      <header className="p-4 bg-white shadow text-xl font-bold w-full">
        Prof IA – Chatbot Technique
      </header>

      <div className="flex-1 w-full overflow-y-auto p-6 space-y-4">
        {chat.length === 0 && !loading && (
          <div className="flex justify-center items-center h-full text-gray-400 text-xl">
            💬 Commence une discussion avec Prof IA !
          </div>
        )}

        {chat.map((c, i) => (
          <div
            key={i}
            className={`flex ${c.sender === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-3xl p-3 rounded-2xl shadow text-sm leading-relaxed ${
                c.sender === "user"
                  ? "bg-blue-600 text-white rounded-br-none"
                  : "bg-white text-gray-900 rounded-bl-none"
              }`}
            >
              <ReactMarkdown>{c.text}</ReactMarkdown>
            </div>
          </div>
        ))}

      
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white text-gray-500 p-3 rounded-2xl shadow italic">
              Prof IA écrit...
            </div>
          </div>
        )}

        <div ref={chatEndRef}></div>
      </div>


      <div className="p-4 bg-white border-t flex flex-col gap-2">
        <textarea
          className="border p-2 rounded-lg w-full"
          rows="2"
          placeholder="Pose ta question…"
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
        />

        <textarea
          className="border p-2 rounded-lg w-full"
          rows="2"
          placeholder="Colle ton code ici (optionnel)"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />

        <button
          onClick={send}
          className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg font-semibold w-full"
        >
          Envoyer
        </button>
      </div>

    </div>
  );
}
