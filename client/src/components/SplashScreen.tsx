import React from "react";
import TriplyLogo from "./TriplyLogo";
import "./splash.css";

export default function SplashScreen() {
  return (
    <div className="splash">
      <div className="logo">
        <TriplyLogo />
      </div>

      <h1>Triply</h1>
      <p>Building your smart trip...</p>
    </div>
  );
}