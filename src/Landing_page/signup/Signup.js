import React, { useState } from "react";

const Signup = ({ onSignupSuccess }) => {
  const [userId, setUserId] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); // 👈 Show/Hide status track karne ke liye

  const handleSubmit = (e) => {
    e.preventDefault();

    if (userId && name && password) {
      const userData = { userId, name };

      localStorage.setItem("kite_user", JSON.stringify(userData));

      window.location.href = `http://localhost:3001?name=${encodeURIComponent(name)}&userId=${encodeURIComponent(userId)}`;
    }
  };

  return (
    <div style={styles.signupContainer}>
      <div style={styles.signupCard}>
        <img
          src="./media/images/logo.png"
          style={{ width: "80px" }}
          alt="Kite Logo"
        />
        <h3 style={{ color: "#444", marginBottom: "20px" }}>
          Open a New Account
        </h3>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            placeholder="Create User ID (e.g., AB1234)"
            value={userId}
            onChange={(e) => setUserId(e.target.value.toUpperCase())}
            style={styles.input}
            required
          />
          <input
            type="text"
            placeholder="Your Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={styles.input}
            required
          />

          {/* 👈 Password Container jisme Input aur Button dono saath rahenge */}
          <div style={styles.passwordContainer}>
            <input
              type={showPassword ? "text" : "password"} // 👈 Agar true hai to text dikhega, nahi to dots
              placeholder="Create Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.passwordInput}
              required
            />
            <button
              type="button" // 👈 Taki form submit na ho jaye click karne par
              onClick={() => setShowPassword(!showPassword)}
              style={{ ...styles.toggleButton, color: "#6c757d" }}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <button type="submit" style={styles.button}>
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  signupContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    backgroundColor: "#fbfbfb",
    fontFamily: "sans-serif",
  },
  signupCard: {
    background: "#fff",
    padding: "40px",
    borderRadius: "4px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    width: "350px",
    textAlign: "center",
    border: "1px solid #eee",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  input: {
    padding: "12px",
    fontSize: "14px",
    border: "1px solid #ccc",
    borderRadius: "4px",
    outline: "none",
  },
  // 👈 Naye styles password toggle ko align karne ke liye
  passwordContainer: {
    display: "flex",
    alignItems: "center",
    border: "1px solid #ccc",
    borderRadius: "4px",
    backgroundColor: "#fff",
  },
  passwordInput: {
    flex: 1,
    padding: "12px",
    fontSize: "14px",
    border: "none",
    borderRadius: "4px 0 0 4px",
    outline: "none",
  },
  toggleButton: {
    background: "none",
    border: "none",
    padding: "0 12px",
    fontSize: "12px",
    color: "#007bff",
    cursor: "pointer",
    fontWeight: "bold",
  },
  button: {
    backgroundColor: "#ff5722",
    color: "#fff",
    border: "none",
    padding: "12px",
    fontSize: "16px",
    fontWeight: "bold",
    borderRadius: "4px",
    cursor: "pointer",
  },
};

export default Signup;
