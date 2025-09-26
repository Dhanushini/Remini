import { useContext } from "react";
import { marked } from "marked";
import { assets } from "../../assets/assets";
import "./main.css";
import { Context } from "../../context/Context";

const Main = () => {
  const {
    onSent,
    showResults,
    loading,
    setInput,
    input,
    chatHistory,
  } = useContext(Context);

  const handleCardClick = (promptText) => {
    setInput(promptText);
  };

  return (
    <div className="main">
      <div className="nav">
        <p>Remini</p>
        <img src={assets.user_icon} alt="user" />
      </div>
      <div className="main-container">
        {!showResults ? (
          <>
            <div className="greet">
              <p><span>Hello, Dev</span></p>
              <p>How Can I Help You Today?</p>
            </div>
            <div className="cards">
              {/* Card examples remain the same */}
              <div className="card" onClick={() => handleCardClick("Suggest Some Place To Visit In India.")}>
                <p>Suggest Some Place To Visit In India.</p>
                <img src={assets.compass_icon} alt="" />
              </div>
              <div className="card" onClick={() => handleCardClick("Explain the process of photosynthesis in simple terms")}>
                <p>Explain the process of photosynthesis in simple terms</p>
                <img src={assets.message_icon} alt="" />
              </div>
              <div className="card" onClick={() => handleCardClick("How do you create a responsive navbar using CSS and JavaScript?")}>
                <p>How do you create a responsive navbar using CSS and JavaScript?</p>
                <img src={assets.bulb_icon} alt="" />
              </div>
              <div className="card" onClick={() => handleCardClick("What are some essential skills for becoming a front-end developer?")}>
                <p>What are some essential skills for becoming a front-end developer?</p>
                <img src={assets.code_icon} alt="" />
              </div>
            </div>
          </>
        ) : (
          <div className="result">
            {/* This is the single, unified rendering loop */}
            {chatHistory.map((item, index) => (
              <div key={index}>
                {/* Render the user's prompt */}
                {item.role === "user" && (
                  <div className="result-title">
                    <img src={assets.user_icon} alt="" />
                    <p>{item.parts[0].text}</p>
                  </div>
                )}
                {/* Render the model's response */}
                {item.role === "model" && (
                  <div className="result-data">
                    <img src={assets.gemini_icon} alt="" />
                    <p dangerouslySetInnerHTML={{ __html: marked(item.parts[0].text) }}></p>
                  </div>
                )}
              </div>
            ))}
            
            {/* Display the loading animation only when loading is true */}
            {loading && (
              <div className="result-data">
                <img src={assets.gemini_icon} alt="" />
                <div className="loader">
                  <hr /><hr /><hr />
                </div>
              </div>
            )}
          </div>
        )}

        <div className="main-bottom">
          <div className="search-box">
            <input
              onChange={(e) => setInput(e.target.value)}
              value={input}
              type="text"
              placeholder="Enter a prompt here"
              onKeyDown={(e) => e.key === "Enter" && onSent()}
            />
            <div>
              <img src={assets.gallery_icon} alt="" />
              <img src={assets.mic_icon} alt="" />
              {input && <img onClick={() => onSent()} src={assets.send_icon} alt="send" style={{ cursor: "pointer" }} />}
            </div>
          </div>
          <div className="bottom-info">
            <p>Gemini may display inaccurate info, so double-check its responses. Your privacy and Gemini Apps</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Main;