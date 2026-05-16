import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { Send, MessageCircle, Trash2, Lightbulb } from "lucide-react";
import { useAIChat } from "../hooks/useAPI";

function AIAssistant() {
  const { theme } = useTheme();
  const { user } = useAuth();
  const { sendMessage, getSuggestions, loading } = useAIChat();
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: `Hi ${user}! 👋 I'm your AI Career Coach. I can help you with career guidance, skill recommendations, project ideas, interview prep, and more. What would you like to discuss?`,
      sender: "ai",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const messagesEndRef = useRef(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  useEffect(() => {
    const loadSuggestions = async () => {
      const result = await getSuggestions();
      if (result.success) {
        setSuggestions(result.data);
      }
    };
    loadSuggestions();
  }, [getSuggestions]);

  const handleSendMessage = useCallback(
    async (e) => {
      if (e?.preventDefault) e.preventDefault();
      if (!inputValue.trim()) return;

      const userMessage = {
        id: messages.length + 1,
        text: inputValue,
        sender: "user",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMessage]);
      setInputValue("");

      const response = await sendMessage(inputValue);
      if (response.success) {
        const aiMessage = {
          id: messages.length + 2,
          text: response.data.message,
          sender: "ai",
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, aiMessage]);
      } else {
        const errorMessage = {
          id: messages.length + 2,
          text: "Sorry, I couldn't process that. Could you rephrase your question?",
          sender: "ai",
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, errorMessage]);
      }
    },
    [inputValue, messages.length, sendMessage]
  );

  const handleSuggestedTopic = useCallback((topic) => {
    setInputValue(topic);
  }, []);

  const handleClearChat = useCallback(() => {
    setMessages([
      {
        id: 1,
        text: `Hi ${user}! 👋 I'm your AI Career Coach. I can help you with career guidance, skill recommendations, project ideas, interview prep, and more. What would you like to discuss?`,
        sender: "ai",
        timestamp: new Date(),
      },
    ]);
  }, [user]);

  return (
    <div className={`min-h-screen flex ${theme.bg} transition-all duration-300`}>
      <Sidebar />

      <div className="flex-1 flex flex-col h-screen">
        <div className="p-8 pb-0">
          <Header
            title="AI Career Coach"
            subtitle="Get personalized guidance for your tech career"
          />
        </div>

        {/* Messages Area */}
        <div className={`flex-1 overflow-y-auto p-8 space-y-6`}>
          <AnimatePresence mode="popLayout">
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className={`flex ${
                  message.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-md px-6 py-4 rounded-2xl ${
                    message.sender === "user"
                      ? `bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-br-none`
                      : `${theme.bgSecondary} ${theme.text} border ${theme.border} rounded-bl-none`
                  }`}
                >
                  {message.sender === "ai" && (
                    <p className={`text-xs font-semibold ${theme.accentText} mb-2 flex items-center gap-1`}>
                      <MessageCircle className="w-3 h-3" />
                      AI Coach
                    </p>
                  )}
                  <p className="text-sm leading-relaxed">{message.text}</p>
                  <p
                    className={`text-xs mt-2 ${
                      message.sender === "user"
                        ? "text-blue-100"
                        : theme.textTertiary
                    }`}
                  >
                    {message.timestamp.toLocaleTimeString()}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {loading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-start"
            >
              <div className={`px-6 py-4 rounded-2xl ${theme.bgSecondary} border ${theme.border}`}>
                <div className="flex gap-2">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      animate={{ y: [0, -8, 0] }}
                      transition={{
                        duration: 0.6,
                        delay: i * 0.1,
                        repeat: Infinity,
                      }}
                      className={`w-2 h-2 rounded-full bg-blue-500`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Topics */}
        {messages.length === 1 && suggestions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="px-8 pb-4"
          >
            <p className={`text-xs font-semibold ${theme.textSecondary} mb-3 flex items-center gap-2`}>
              <Lightbulb className="w-4 h-4" />
              Quick Topics
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {suggestions.slice(0, 4).map((topic, idx) => (
                <motion.button
                  key={idx}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleSuggestedTopic(topic)}
                  className={`px-3 py-2 rounded-lg text-xs font-medium ${theme.bgSecondary} ${theme.text} border ${theme.border} hover:${theme.bgTertiary} transition-all`}
                >
                  {topic}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Input Area */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSendMessage}
          className={`p-6 border-t ${theme.border}`}
        >
          <div className="max-w-7xl mx-auto flex gap-3">
            <motion.input
              whileFocus={{ scale: 1.02 }}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask me anything about your career..."
              className={`flex-1 px-4 py-3 rounded-lg border ${theme.border} ${theme.bgSecondary} ${theme.text} placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all`}
              disabled={loading}
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              disabled={loading || !inputValue.trim()}
              className={`p-3 ${theme.accent} text-white rounded-lg hover:opacity-90 transition-all disabled:opacity-50`}
            >
              <Send className="w-5 h-5" />
            </motion.button>
            {messages.length > 1 && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={handleClearChat}
                className={`p-3 ${theme.bgSecondary} ${theme.text} rounded-lg hover:${theme.bgTertiary} transition-all`}
              >
                <Trash2 className="w-5 h-5" />
              </motion.button>
            )}
          </div>
        </motion.form>
      </div>
    </div>
  );
}

export default AIAssistant;