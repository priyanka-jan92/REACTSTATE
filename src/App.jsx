
import React, { useState } from "react";
import "./App.css";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="card counter-card">
      <div className="card-icon">🔢</div>
      <h2>Counter Application</h2>
      <p className="description">Manage your numbers easily</p>

      <div className="count-display">
        {count}
      </div>

      <p className="count-label">Current Count</p>

      <div className="counter-buttons">
        <button
          className="btn decrement"
          onClick={() => setCount(c => c - 1)}
        >
          − Decrement
        </button>

        <button
          className="btn increment"
          onClick={() => setCount(c => c + 1)}
        >
          + Increment
        </button>
      </div>

      <button
        className="btn reset"
        onClick={() => setCount(0)}
      >
        ↻ Reset Counter
      </button>
    </div>
  );
}

function Password() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const requirements = [
    {
      label: "At least 6 characters",
      valid: password.length >= 6
    },
    {
      label: "One uppercase letter",
      valid: /[A-Z]/.test(password)
    },
    {
      label: "One lowercase letter",
      valid: /[a-z]/.test(password)
    },
    {
      label: "One number",
      valid: /[0-9]/.test(password)
    },
    {
      label: "One special character",
      valid: /[^A-Za-z0-9]/.test(password)
    }
  ];

  const allValid = requirements.every(item => item.valid);
  const completed = requirements.filter(item => item.valid).length;

  return (
    <div className="card password-card">
      <div className="card-icon">🔐</div>
      <h2>Password Validation</h2>
      <p className="description">
        Create a strong and secure password
      </p>

      <label className="input-label">Enter your password</label>

      <div className="password-input">
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Enter password..."
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="show-btn"
          type="button"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? "Hide" : "Show"}
        </button>
      </div>

      <div className="strength-section">
        <div className="strength-heading">
          <span>Password Strength</span>
          <span>
            {password.length === 0
              ? "Not entered"
              : allValid
              ? "Strong"
              : completed >= 3
              ? "Medium"
              : "Weak"}
          </span>
        </div>

        <div className="strength-bar">
          <div
            className={`strength-fill ${
              allValid ? "strong" : completed >= 3 ? "medium" : "weak"
            }`}
            style={{
              width: `${(completed / requirements.length) * 100}%`
            }}
          />
        </div>
      </div>

      <div className="requirements">
        <h3>Password Requirements</h3>

        {requirements.map((item, index) => (
          <div className="requirement" key={index}>
            <span className={item.valid ? "valid" : "invalid"}>
              {item.valid ? "✓" : "○"}
            </span>
            <span>{item.label}</span>
          </div>
        ))}
      </div>

      <div className={`password-message ${allValid ? "success" : ""}`}>
        {password.length === 0
          ? "Please enter a password"
          : allValid
          ? "✓ Strong Password!"
          : "Please complete all requirements"}
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>React Interactive Lab</h1>
        <p>Explore React State Management and Validation</p>
      </header>

      <main className="main-container">
        <Counter />
        <Password />
      </main>

      <footer>
        <p>Built with React & useState Hook</p>
      </footer>
    </div>
  );
}

export default App;
