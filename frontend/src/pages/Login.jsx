import { useState } from "react";
import API from "../services/api";
import "../styles/auth.css";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const validateForm = () => {
    if (!username || !password) {
      alert("Both username and password are required");
      return false;
    }
    return true;
  };

  const login = async () => {
    if (!validateForm()) return;

    try {
      const res = await API.post("auth/login/", {
        username,
        password,
      });

      // Save access token
      localStorage.setItem("access", res.data.access);

      alert("LOGIN SUCCESS");
      window.location.href = "/dashboard";
    } catch (err) {
      console.log(err.response?.data);

      // Backend error handling
      const errors = err.response?.data;
      if (errors) {
        // Example: {"non_field_errors": ["Unable to log in with provided credentials."]}
        let messages = Object.values(errors).flat().join("\n");
        alert(messages);
      } else {
        alert("LOGIN FAILED");
      }
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>

      <input
        placeholder="Username"
        value={username}
        onChange={e => setUsername(e.target.value)}
      /><br/>

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      /><br/>

      <button onClick={login}>Login</button>
    </div>
  );
}
