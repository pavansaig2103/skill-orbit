import { useState } from "react";
import { motion } from "framer-motion";

function AIChat({ repos, darkMode }) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { role: "user", text: input }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: input,
          repos: repos || [],
        }),
      });

      const data = await res.json();

      setMessages([
        ...newMessages,
        { role: "ai", text: data.reply },
      ]);
    } catch {
      setMessages([
        ...newMessages,
        { role: "ai", text: "⚠️ Server error" },
      ]);
    }

    setLoading(false);
  };

  return (
    <div
      className={`mt-10 p-6 rounded-2xl border backdrop-blur-md transition-all ${
        darkMode
          ? "bg-black/40 border-red-700 text-white"
          : "bg-white/40 border-purple-300 text-gray-900"
      }`}
    >
      <h2 className="text-xl font-bold mb-4">🤖 AI Assistant</h2>

      {/* CHAT AREA */}
      <div className="h-64 overflow-y-auto mb-4 space-y-3 pr-2">
        {messages.map((msg, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-3 rounded-xl max-w-xs ${
              msg.role === "user"
                ? "ml-auto bg-indigo-500 text-white"
                : darkMode
                ? "bg-red-900/40"
                : "bg-gray-200"
            }`}
          >
            {msg.text}
          </motion.div>
        ))}

        {loading && (
          <p className="text-sm animate-pulse">🤖 Thinking...</p>
        )}
      </div>

      {/* INPUT */}
      <div className="flex gap-3">
        <input
          className={`flex-1 px-4 py-2 rounded-xl border ${
            darkMode
              ? "bg-black/30 border-red-500 text-white"
              : "bg-white border-gray-300"
          }`}
          placeholder="Ask something about the profile..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />

        <button
          onClick={sendMessage}
          className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-5 py-2 rounded-xl hover:scale-105 transition"
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default AIChat;