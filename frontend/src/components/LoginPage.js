import React, { useState } from "react";

const ADMIN_USER = "admin";
const ADMIN_PASS = "password";

const LoginPage = ({ onLogin }) => {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (user === ADMIN_USER && pass === ADMIN_PASS) {
      onLogin();
    } else {
      setError("Invalid credentials");
    }
  };

  return (

<div
  style={{
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    background: "rgba(0, 0, 0, 0.3)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 9999
  }}
>
  <form
    onSubmit={handleSubmit}
    style={{
      backgroundColor: "#ffffff",
      padding: "2rem",
      border: "2px solid #ccc",
      borderRadius: "8px",
      minWidth: "35vw",
     // minHeight: "200px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      display: "flex",
      flexDirection: "column",
      gap: "1rem" // adds space between form elements
    }}
  >
 <input
    type="text"
    value={user}
    onChange={(e) => setUser(e.target.value)}
    placeholder="Username"
    style={{
      padding: "0.75rem 1rem",
      fontSize: "1rem",
      width: "100%"
    }}
  />
  <input
    type="password"
    value={pass}
    onChange={(e) => setPass(e.target.value)}
    placeholder="Password"
    style={{
      padding: "0.75rem 1rem",
      fontSize: "1rem",
      width: "100%"
    }}
  />




  <button className="btn btn-primary"
    type="submit">
    Login
  </button>
  {error && <div style={{ color: "red" }}>{error}</div>}
</form>

</div>

    
  );
};

export default LoginPage;