import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../auth.css";
import { login } from "../services/auth";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await login(form.username, form.password);

    if (res.success) {
      navigate("/elections");
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>

      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <div className="input-field">
          <input
            type="text"
            name="username"
            placeholder="Enter username"
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-field">
          <input
            type="password"
            name="password"
            placeholder="Enter password"
            onChange={handleChange}
            required
          />
        </div>

        <button className="btn" type="submit">
          Login
        </button>
      </form>

      <p className="link">
        Don’t have an account? <a href="/register">Register</a>
      </p>
    </div>
  );
}

export default Login;
