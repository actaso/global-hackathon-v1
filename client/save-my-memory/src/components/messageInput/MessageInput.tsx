import React from "react";
import { BsCursorFill } from "react-icons/bs";
import "./MessageInput.css"
export function MessageInput() {
  return (
    <>
      <div className="message-input-conatiner">
        <input type="text" className="message-text-box" placeholder="Tell mewhat happened in your life...."/>
        <button className="send-button">
          <BsCursorFill />
        </button>
      </div>
    </>
  );
}

