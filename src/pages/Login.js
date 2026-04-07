import React, { useState } from "react";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailEntered, setEmailEntered] = useState(false);

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);

    // Enable password only if email is entered
    if (value.trim() !== "") {
      setEmailEntered(true);
    } else {
      setEmailEntered(false);
      setPassword("");
    }
  };

  const handleLogin = () => {
    if (!email || !password) {
      alert("Enter email and password");
      return;
    }

    // simple login success
    onLogin();
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Enter Gmail"
          value={email}
          onChange={handleEmailChange}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={!emailEntered}   // 🔥 important condition
        />

        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}