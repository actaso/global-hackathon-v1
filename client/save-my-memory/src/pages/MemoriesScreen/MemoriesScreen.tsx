import React from "react";
import { Card, NavigationBar } from "../../components";
import "./MemoriesScreen.css";
export function MemoriesScreen() {
  return (
    <>
      <div className="memory-screen">
        <div className="navigation-section">
          <NavigationBar />
        </div>
        <div className="card-section">
          <Card />
          <Card />
          <Card />
          <Card />
          <Card />
          <Card />
          <Card />
          <Card />
          <Card />
        </div>
      </div>
    </>
  );
}
