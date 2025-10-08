import React, { useState, useEffect, useRef } from "react";

export default function Chatbox() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [inputText, setInputText] = useState("");
  const chatRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    chatRef.current?.scrollTo(0, chatRef.current.scrollHeight);
  }, [messages, loading]);

  async function handleImageChange(e) {
    const file = e.target.files[0];
    if (file) {
      setMessages((msgs) => [
        ...msgs,
        { from: "user", type: "img", content: URL.createObjectURL(file) },
      ]);
      setLoading(true);

      const formData = new FormData();
      formData.append("image", file);

      try {
        const res = await fetch("YOUR_BACKEND_URL/analyze", {
          method: "POST",
          body: formData,
        });
        const data = await res.json();
        setMessages((msgs) => [
          ...msgs,
          { from: "ai", type: "txt", content: data.reply },
        ]);
      } catch {
        setMessages((msgs) => [
          ...msgs,
          { from: "ai", type: "txt", content: "Error analyzing image. Please try again." },
        ]);
      }
      setLoading(false);
      e.target.value = "";
    }
  }

  function handleSendMessage() {
    if (inputText.trim()) {
      setMessages((msgs) => [
        ...msgs,
        { from: "user", type: "txt", content: inputText },
      ]);
      setLoading(true);
      
      // Simulate AI response
      setTimeout(() => {
        setMessages((msgs) => [
          ...msgs,
          { from: "ai", type: "txt", content: "I'm ready to analyze your satellite images and space-related queries. Please upload an image or ask me about space exploration!" },
        ]);
        setLoading(false);
      }, 1000);
      
      setInputText("");
    }
  }

  function handleKeyPress(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  }

  return (
    <div className="flex flex-col h-full pt-16">
      {/* Chat Messages Area */}
      <div
        className="flex-1 overflow-y-auto px-4 py-6 space-y-4"
        ref={chatRef}
      >
        {/* Welcome message if no messages */}
        {messages.length === 0 && (
          <div className="flex justify-center">
            <div className="bg-blue-100/80 rounded-lg p-6 max-w-sm text-center">
              <div className="text-3xl mb-3">🛰️</div>
              <div className="text-xl font-bold text-gray-800 mb-2">Satellite Vision AI</div>
              <div className="text-gray-600 text-sm">
                Welcome! Upload satellite images or ask me about space exploration and Earth observation.
              </div>
            </div>
          </div>
        )}
        
        {messages.map((m, i) => (
          <div
            key={i}
            className={
              m.from === "user" ? "flex justify-end" : "flex justify-start"
            }
          >
            <div
              className={
                m.from === "user"
                  ? "bg-blue-500 text-white rounded-lg p-3 max-w-xs shadow-md"
                  : "bg-white/90 rounded-lg p-3 max-w-xs text-gray-800 border shadow-md"
              }
            >
              {m.type === "img" ? (
                <img
                  src={m.content}
                  alt="user upload"
                  className="w-full max-w-48 rounded-md shadow"
                />
              ) : (
                <div className="text-sm leading-relaxed">{m.content}</div>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white/90 rounded-lg p-3 max-w-xs border shadow-md">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                <span className="text-sm text-gray-600 ml-2">Analyzing...</span>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Input Area */}
      <div className="p-4 bg-white/30 backdrop-blur-sm border-t border-white/20">
        <div className="flex items-end space-x-3">
          {/* Text Input */}
          <div className="flex-1">
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message about satellite imagery or space exploration..."
              className="w-full px-4 py-3 bg-white/95 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm leading-relaxed"
              rows="3"
              style={{ minHeight: '80px', maxHeight: '120px' }}
            />
            <div className="text-xs text-white/70 mt-1 px-1">
              Press Enter to send, Shift+Enter for new line
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex flex-col space-y-2">
            {/* Image Upload Button */}
            <button
              onClick={() => fileInputRef.current?.click()}
              className="p-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all transform hover:scale-105 shadow-lg"
              title="Upload Image"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </button>
            
            {/* Send Button */}
            <button
              onClick={handleSendMessage}
              disabled={!inputText.trim()}
              className="p-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all transform hover:scale-105 shadow-lg"
              title="Send Message"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </div>
        
        {/* Hidden File Input */}
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          accept="image/*"
          onChange={handleImageChange}
        />
      </div>
    </div>
  );
}
