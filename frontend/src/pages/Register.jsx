import React, { useState } from "react";
import axios from "axios";

function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://127.0.0.1:5000/register",
        {
          full_name: fullName,
          email: email,
          password: password,
        }
      );

      alert(response.data.message);

      setFullName("");
      setEmail("");
      setPassword("");
    } catch (error) {
      if (error.response) {
        alert(error.response.data.message);
      } else {
        alert("Server Error");
      }
    }
  };
return (
  <div
    style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      background: "linear-gradient(135deg, #4facfe, #00f2fe)",
      fontFamily: "Arial, sans-serif",
    }}
  >
    <div
      style={{
        width: "380px",
        background: "rgba(255,255,255,0.95)",
        padding: "35px",
        borderRadius: "15px",
        boxShadow: "0px 10px 30px rgba(0,0,0,0.25)",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          color: "#2c3e50",
          fontSize:"40px",
          marginBottom: "5px",
        }}
      >
        AI Interview
      </h1>

      <p
        style={{
          textAlign: "center",
          color: "#666",
          marginBottom: "30px",
        }}
      >
        Create your account
      </p>

      <form onSubmit={handleRegister}>

        <input
          type="text"
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
          style={{
            width: "100%",
            padding: "14px",
            marginBottom: "18px",
            border: "1px solid #ddd",
            borderRadius: "8px",
            outline: "none",
            fontSize: "15px",
            boxSizing: "border-box",
          }}
        />

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{
            width: "100%",
            padding: "14px",
            marginBottom: "18px",
            border: "1px solid #ddd",
            borderRadius: "8px",
            outline: "none",
            fontSize: "15px",
            boxSizing: "border-box",
          }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{
            width: "100%",
            padding: "14px",
            marginBottom: "25px",
            border: "1px solid #ddd",
            borderRadius: "8px",
            outline: "none",
            fontSize: "15px",
            boxSizing: "border-box",
          }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "14px",
            background: "linear-gradient(90deg,#007bff,#00c6ff)",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            fontSize: "17px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Register
        </button>

      </form>

      <p
        style={{
          textAlign: "center",
          marginTop: "20px",
          color: "#555",
        }}
      >
        Already have an account?{" "}
        <a
          href="/login"
          style={{
            color: "#007bff",
            fontWeight: "bold",
            textDecoration: "none",
          }}
        >
          Login
        </a>
      </p>
    </div>
  </div>
);
}
export default Register;