import React from "react";
import "./BottomBar.css";
export const BottomBar = () => {
  return (
    <div>
      <div className="tabBar">
        <p className="tabBarButton">
          <span>Chat</span>
        </p>

        <p className="tabBarButton">
          <span>Memories</span>
        </p>
      </div>
    </div>
  );
};
