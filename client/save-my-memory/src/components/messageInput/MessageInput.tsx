import React, { useState } from "react";
import { BsCursorFill } from "react-icons/bs";
import "./MessageInput.css";
import { useChatStore } from "../../store";
import type { userMessage } from "../../types/ChatTypes";
import { sendMessage } from "../../services";
export function MessageInput() {
    const [input, setInput] = useState("");
  const addMessage = useChatStore((state) => state.addMessage);
  const messages = useChatStore((state) => state.messages);

  const handleSend = () => {
    if (!input.trim()) return; 

    const message: userMessage = {
      userId: "amal-prasad", 
      message: input,
    //   role: "user",
    //   date: new Date(),
        isUser: true,
    };

    addMessage(message);
    console.log(messages);
    
    console.log("User Message:", );
    
    setInput("");
    sendMessage(message).then((response) => {
        console.log("Bot Response:", response,response?.reply );
        const botMessage: userMessage = {
            userId: "bot-123",
            message: response?.reply || "I am sorry, I didn't understand that.",
            isUser: false,};
        addMessage(botMessage);
    }).catch((error) => {
        console.error("Error sending message:", error);
    }
    );

  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };
  return (
    <>
      <div className="message-input-conatiner">
        <input type="text" className="message-text-box" placeholder="Tell mewhat happened in your life...."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyPress}
        />
        <button className="send-button" onClick={handleSend} title="Send Message">
          <BsCursorFill />
        </button>
      </div>
    </>
  );
}

