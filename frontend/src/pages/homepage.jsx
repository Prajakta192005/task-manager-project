import { Link } from "react-router-dom";
import "../styles/home.css";


export default function Home() {
  return (
    <div className="home-container">
      
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">TaskManager</h2>
        <div className="nav-links">
          <Link to="/login">Login</Link>
          <Link to="/register" className="btn-register">Register</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="hero">
        <div className="hero-text">
          <h1>Manage Your Tasks Easily</h1>
          <p>
            A simple and powerful task management application to help you
            organize your daily work, track progress, and stay productive.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="primary-btn">
              Get Started
            </Link>
            <Link to="/login" className="secondary-btn">
              Login
            </Link>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://img.icons8.com/?size=96&id=t5LSVwaomF6K&format=png"
               alt="Task Management"
               
          />
        </div>
      </div>
    </div>
  );
}
