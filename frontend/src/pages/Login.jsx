import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://127.0.0.1:5000/login",
        {
          email: email,
          password: password,
        }
      );

      // Store JWT Token
    localStorage.setItem("token", response.data.token);
localStorage.setItem("user", JSON.stringify(response.data.user));

alert(response.data.message);

navigate("/Home");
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
          marginBottom: "15px",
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
        Welcome Back! Login to continue
      </p>

      <form onSubmit={handleLogin}>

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
            transition: "0.3s",
          }}
          onMouseOver={(e) =>
            (e.target.style.background =
              "linear-gradient(90deg,#0056b3,#0096c7)")
          }
          onMouseOut={(e) =>
            (e.target.style.background =
              "linear-gradient(90deg,#007bff,#00c6ff)")
          }
        >
          Login
        </button>

      </form>

      <p
        style={{
          textAlign: "center",
          marginTop: "20px",
          color: "#555",
        }}
      >
        Don't have an account?{" "}
        <a
          href="/register"
          style={{
            color: "#007bff",
            fontWeight: "bold",
            textDecoration: "none",
          }}
        >
          Register
        </a>
      </p>
    </div>
  </div>
);
}

export default Login;