import React, { useState, useEffect, useRef } from "react";
import { FiRefreshCw, FiMic, FiSend, FiVolume2 } from "react-icons/fi";
import { Link } from "react-router-dom";

const Chatbot = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const recognitionRef = useRef(null);
  const timerRef = useRef(null);

  // ✅ Ministers list
  const ministers = [
    { name: "Minister Daniel", number: "447309455508" }, // UK number
    { name: "Minister Kumasi", number: "2348038307675" }, // Nigeria number
    { name: "Minister Timothy", number: "2347038669369" }, // Nigeria number
  ];

  // ✅ Welcome message
  useEffect(() => {
    setMessages([
      {
        sender: "bot",
        text: "👋 Welcome to K.E.M Digital Missionary! How can I help you today?",
      },
    ]);
  }, []);

  // ✅ Refresh clears all messages
  const handleRefresh = () => {
    setMessages([
      {
        sender: "bot",
        text: "Hi there👋, I am Evangelist Paul, the K.E.M Digital Evangelist. How may I help you today?",
      },
    ]);
    setInput("");
  };

  // ✅ Send user message
  // const handleSend = async () => {
  //   if (!input.trim()) return;
  //   const userMessage = { sender: "user", text: input };
  //   setMessages((prev) => [...prev, userMessage]);
  //   setInput("");
  //   setIsLoading(true);

  //   try {
  //     const res = await fetch("https://chat-g6tnpcdwbq-uc.a.run.app", {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify({ message: input }),
  //     });

  //     const data = await res.json();
  //     const botMessage = {
  //       sender: "bot",
  //       text: data.answer || "⚠️ No response from server.",
  //     };
  //     setMessages((prev) => [...prev, botMessage]);

  //     // ✅ Escalation
  //     if (data.escalate) {
  //       setMessages((prev) => [
  //         ...prev,
  //         {
  //           sender: "system",
  //           text: "🙏 Would you like to connect with a minister now?",
  //           action: "connectMinister",
  //         },
  //       ]);
  //     }
  //   } catch (err) {
  //     setMessages((prev) => [
  //       ...prev,
  //       { sender: "bot", text: "⚠️ Error connecting to server." },
  //     ]);
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  // ✅ Send user message
const handleSend = async () => {
  if (!input.trim()) return;
  const userMessage = { sender: "user", text: input };
  setMessages((prev) => [...prev, userMessage]);
  setInput("");
  setIsLoading(true);

  const API_URL = "https://chat-g6tnpcdwbq-uc.a.run.app";

  try {
    // ✅ Retry wrapper
    const fetchWithRetry = async (url, options, retries = 2) => {
      try {
        const res = await fetch(url, options);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return await res.json();
      } catch (err) {
        if (retries > 0) {
          console.warn(`⚠️ Retry due to error: ${err.message}`);
          return fetchWithRetry(url, options, retries - 1);
        }
        throw err;
      }
    };

    const data = await fetchWithRetry(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: input }),
    });

    const botMessage = {
      sender: "bot",
      text: data.answer || "⚠️ No response from server.",
    };
    setMessages((prev) => [...prev, botMessage]);

    // ✅ Escalation
    if (data.escalate) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "system",
          text: "🙏 Would you like to connect with a minister now?",
          action: "connectMinister",
        },
      ]);
    }
  } catch (err) {
    console.error("❌ Chat error:", err);
    setMessages((prev) => [
      ...prev,
      {
        sender: "bot",
        text: "⚠️ Unable to reach the server right now. Please try again later 🙏",
      },
    ]);
  } finally {
    setIsLoading(false);
  }
};


  // ✅ Voice recording
  const handleMic = () => {
    if (isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
      clearInterval(timerRef.current);
      setRecordingTime(0);
    } else {
      const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;

      if (!SpeechRecognition) {
        alert("Your browser does not support speech recognition.");
        return;
      }

      const recognition = new SpeechRecognition();
      recognition.lang = "en-US";
      recognition.interimResults = false;
      recognition.continuous = false;

      recognition.onstart = () => {
        setIsRecording(true);
        setRecordingTime(0);
        timerRef.current = setInterval(
          () => setRecordingTime((t) => t + 1),
          1000
        );
      };

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
      };

      recognition.onend = () => {
        setIsRecording(false);
        clearInterval(timerRef.current);
      };

      recognitionRef.current = recognition;
      recognition.start();
    }
  };

  // ✅ TTS
  const handlePlayVoice = (text) => {
    if (!window.speechSynthesis) {
      alert("Your browser does not support text-to-speech.");
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    window.speechSynthesis.speak(utterance);
  };

  // ✅ Suggested questions
  const suggestedQuestions = [
    "What is the mission of K.E.M?",
    "What does the Church of Christ believe?",
    "How can I join a prayer community?",
  ];

  return (
    <div className="flex flex-col h-screen">
      {/* ✅ Header */}
      <header className="flex items-center justify-between bg-blue-900 text-white p-4">
        <Link to="/">
          <div className="text-xl font-bold">K.E.M</div>
        </Link>
        <button onClick={handleRefresh}>
          <FiRefreshCw className="w-6 h-6" />
        </button>
      </header>

      {/* ✅ Chat area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-100">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`p-4 rounded-xl max-w-2xl ${
              msg.sender === "user"
                ? "bg-blue-600 text-white ml-auto"
                : "bg-white border border-gray-300 text-gray-800"
            }`}
          >
            <span>{msg.text}</span>

            {/* ✅ Escalation with WhatsApp */}
            {msg.action === "connectMinister" && (
              <div className="mt-3 space-y-2">
                <p className="text-gray-700 font-medium">
                  🙏 You may reach one of our ministers directly on WhatsApp:
                </p>

                <div className="flex flex-wrap gap-2">
                  {ministers.map((minister, idx) => {
                    const lastUserMessage = messages
                      .filter((m) => m.sender === "user")
                      .pop();
                    const question = lastUserMessage
                      ? encodeURIComponent(lastUserMessage.text)
                      : "";
                    return (
                      <button
                        key={idx}
                        onClick={() =>
                          window.open(
                            `https://wa.me/${minister.number}?text=Hello ${minister.name}, I need guidance on: ${question}`,
                            "_blank"
                          )
                        }
                        className="bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-600"
                      >
                        💬 WhatsApp {minister.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ✅ Bot messages have TTS */}
            {msg.sender === "bot" && (
              <div className="mt-2 flex justify-end">
                <button
                  onClick={() => handlePlayVoice(msg.text)}
                  className="text-gray-600 hover:text-blue-600 flex items-center"
                >
                  <FiVolume2 className="w-5 h-5 mr-1" /> Listen
                </button>
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="text-gray-500 text-sm animate-pulse">
            ⏳ Generating response...
          </div>
        )}

        {/* Suggested Questions */}
        {messages.length === 1 && (
          <div className="mt-4">
            <p className="text-gray-600 font-medium mb-2">
              💡 Try asking one of these:
            </p>
            <div className="flex flex-wrap gap-2">
              {suggestedQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => setInput(q)}
                  className="px-3 py-2 text-sm bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ✅ Input area */}
      <div className="flex items-center p-3 border-t bg-white">
        <button
          onClick={handleMic}
          className={`p-2 rounded-full ${
            isRecording ? "bg-red-500 text-white" : "bg-gray-200"
          }`}
        >
          <FiMic className="w-6 h-6" />
        </button>

        {isRecording && (
          <span className="ml-2 text-sm text-red-600">
            Recording... {recordingTime}s
          </span>
        )}

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 ml-3 p-2 border rounded-lg"
          placeholder="Type or speak your question..."
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button
          onClick={handleSend}
          className="ml-2 bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center"
        >
          <FiSend className="w-4 h-4 mr-1" /> Send
        </button>
      </div>
    </div>
  );
};

export default Chatbot;


