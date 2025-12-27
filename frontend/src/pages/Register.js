import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../css/login.css";

function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^\d{10}$/;

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    // Frontend validation
    if (!emailRegex.test(email)) {
      setError("Invalid email format");
      return;
    }
    if (!phoneRegex.test(phone)) {
      setError("Phone number must be 10 digits");
      return;
    }

    setLoading(true);

    try {
      // Debugging log
      console.log("Sending data:", { name, email, phoneNumber: phone });

      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phoneNumber: phone }),
      });

      const data = await res.json();

      // Debug backend response
      console.log("Backend response:", data, "Status:", res.status);

      if (!res.ok) {
        // Show actual backend error message
        setError(data.message || "Registration failed");
      } else {
        alert("Registration successful! Please login.");
        navigate("/login");
      }
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Server error. Please check if backend is running.");
    }

    setLoading(false);
  };

  return (
    <div className="auth-container">
      <h2>Register</h2>
      <form onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="tel"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <p>
        Already registered? <Link to="/login">Login here</Link>
      </p>
    </div>
  );
}

export default Register;
