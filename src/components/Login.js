import React, { useState } from "react";
import axios from "axios"; 

function Login() {

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(`${process.env.REACT_APP_API_URL}/login`, {
        email,
        password
      });

      if(res.data){
        // 🔥 store userId
        localStorage.setItem("userId", res.data.id);

        window.location.href="/dashboard";
      } else {
        alert("Invalid Credentials");
      }

    } catch(error) {
      alert("Login Failed");
    }
  };

  return (
    <div className="form-container">

      <h2>$TUDENT WALLET</h2>

      <form onSubmit={handleLogin}>

        <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        />

        <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
        />

        <button type="submit">Login</button>

        <p style={{color:"white"}}>
          Don't have an account? 
          <span 
            style={{color:"#FFD700", cursor:"pointer", fontWeight:"bold"}}
            onClick={()=>window.location.href="/register"}
          >
            Register
          </span>
        </p>

      </form>

    </div>
  );
}

export default Login;