import { createContext, useState } from "react";
import { marked } from "marked";

export const Context = createContext();

const ContextProvider = (props) => {
  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:3001";

  const [input, setInput] = useState("");
  const [recentPrompt, setRecentPrompt] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [allChats, setAllChats] = useState([]);

  // Function to save the current chat and start a new one
  const newChat = () => {
    if (chatHistory.length > 0) {
      const chatTitle = chatHistory[0].parts[0].text.substring(0, 25) + "...";
      setAllChats(prev => [...prev, { title: chatTitle, history: chatHistory }]);
    }
    setLoading(false);
    setShowResults(false);
    setChatHistory([]);
    setResultData("");
    setInput("");
  };
  
  // Function to load a selected chat from the sidebar
  const loadChat = (chat) => {
    setChatHistory(chat.history);
    setShowResults(true);
  };

  const onSent = async (prompt) => {
    setResultData("");
    setLoading(true);
    setShowResults(true);
    
    const message = prompt || input;
    setRecentPrompt(message);
    setInput("");

    const currentChatHistory = [...chatHistory, { role: "user", parts: [{ text: message }] }];
    setChatHistory(currentChatHistory);

    try {
      const response = await fetch(`${BACKEND_URL}/api/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          prompt: message,
          history: chatHistory // Send history *before* the current prompt
        }),
      });

      const data = await response.json();
      const text = data.text || "No response from backend.";
      const formattedText = marked(text);
      setResultData(formattedText);

      // Update history with the model's response
      setChatHistory(prev => [...prev, { role: "model", parts: [{ text }] }]);

    } catch (err) {
      console.error("Error sending prompt:", err);
      setResultData("Error sending prompt. Check console.");
    } finally {
      setLoading(false);
    }
  };

  const contextValue = {
    onSent,
    setRecentPrompt,
    recentPrompt,
    showResults,
    loading,
    resultData,
    input,
    setInput,
    newChat,
    allChats,
    loadChat,
    chatHistory,
    setChatHistory,
  };

  return <Context.Provider value={contextValue}>{props.children}</Context.Provider>;
};

export default ContextProvider;