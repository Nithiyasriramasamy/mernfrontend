import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handlelogin = () => {
    localStorage.setItem("user", email);  // store login
    navigate("/");                        // redirect to home
  };

  return (
    <div>
      <h2>Login</h2>

      <input 
        type="email" 
        placeholder="Enter email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <button onClick={handlelogin}>Login</button>
    </div>
  );
}
