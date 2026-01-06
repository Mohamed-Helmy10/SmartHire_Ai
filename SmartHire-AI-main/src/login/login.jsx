import React from "react";
import HeroText from "../sign-up/HeroText";
import FormCard from "./FormCard";

export default function Login({ setUser }) {
  return (
    <div className="login-page-container">
      <div className="login-layout">
        <div className="login-hero-section">
          <HeroText />
        </div>
        <div className="login-form-section">
          <FormCard setUser={setUser} />
        </div>
      </div>
    </div>
  );
}
