import { useState } from "react";
import API from "../services/api";
import "../styles/reg.css";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const validateForm = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!username || !email || !password) {
      alert("All fields are required");
      return false;
    }
    if (username.length < 3) {
      alert("Username must be at least 3 characters");
      return false;
    }
    if (!emailRegex.test(email)) {
      alert("Enter a valid email");
      return false;
    }
    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return false;
    }
    if (!/[A-Z]/.test(password)) {
      alert("Password must include at least 1 uppercase letter");
      return false;
    }
    if (!/[0-9]/.test(password)) {
      alert("Password must include at least 1 number");
      return false;
    }
    return true;
  };

  const register = async () => {
    if (!validateForm()) return;

    try {
      const res = await API.post("auth/register/", { username, email, password });
      alert("REGISTER SUCCESS");
      window.location.href = "/login";
    } catch (err) {
      console.log(err.response?.data);
      // Show backend error messages
      const errors = err.response?.data;
      if (errors) {
        let messages = Object.values(errors).flat().join("\n");
        alert(messages);
      } else {
        alert("REGISTER FAILED");
      }
    }
  };

  return (
    <div className="register-container">
      <h2>Register</h2>
      <input placeholder="Username" onChange={e => setUsername(e.target.value)} /><br/>
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} /><br/>
      <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} /><br/>
      <button onClick={register}>Register</button>
    </div>
  );
}
