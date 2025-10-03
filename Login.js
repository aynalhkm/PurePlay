// src/Login.js
import React from "react";
import { signInWithGoogle } from "./auth";

function Login() {
  const handleGoogleLogin = async () => {
    const user = await signInWithGoogle();
    if (user) {
      alert(`Welcome ${user.displayName}!`);
      // Optional: redirect to dashboard
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Login</h2>
      <button onClick={handleGoogleLogin} style={{ padding: "10px 20px", fontSize: "16px" }}>
        Sign in with Google
      </button>
    </div>
  );
}

export default Login;
