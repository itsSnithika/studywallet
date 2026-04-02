import React, { useState } from "react";
import axios from "axios"; 

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    // ✅ Basic validation
    if (!name.trim() || !email.trim() || !password.trim()) {
      alert("Please fill in all fields!");
      return; // stop submission
    }

    // ✅ Optional: simple email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address!");
      return;
    }

    try {
      const res = await axios.post(`${process.env.REACT_APP_API_URL}/register`, {
        name: name,
        email: email,
        password: password
      });

      alert(res.data);

      if (res.data === "Registration Successful") {
        window.location.href = "/"; // redirect to login
      }

    } catch (error) {
      console.error(error);
      alert("Registration Failed. Try again!");
    }
  };

  return (
    <div className="form-container">
      <h2>Create Account</h2>

      <form onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Register</button>

        <p style={{ color: "white", marginTop: "10px" }}>
          Already have an account?
          <span
            style={{ color: "#FFD700", cursor: "pointer", fontWeight: "bold" }}
            onClick={() => window.location.href = "/"}
          >
            {" "}Login
          </span>
        </p>
      </form>
    </div>
  );
}

export default Register;