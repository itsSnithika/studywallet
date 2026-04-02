import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";
import AddExpense from "./components/AddExpense";
import ViewExpense from "./components/ViewExpense";
import AddTask from "./components/AddTask";
import ViewTasks from "./components/ViewTasks";

import "./App.css";

function App() {

const [darkMode, setDarkMode] = useState(true);

// load theme
useEffect(()=>{
  const saved = localStorage.getItem("theme");
  if(saved) setDarkMode(saved === "dark");
},[]);

// save theme
useEffect(()=>{
  localStorage.setItem("theme", darkMode ? "dark" : "light");
},[darkMode]);

// apply theme globally
useEffect(()=>{
  document.body.className = darkMode ? "dark" : "light";
},[darkMode]);

  return (

    <Router>

      <div className="main-container">

        {/* 🌙 DARK / LIGHT BUTTON */}
        <div style={{position:"absolute", top:"10px", right:"20px", zIndex:1000}}>
          <button
            onClick={()=>setDarkMode(!darkMode)}
            style={{
              padding:"8px 15px",
              border:"none",
              borderRadius:"6px",
              cursor:"pointer"
            }}
          >
            {darkMode ? "☀ Light" : "🌙 Dark"}
          </button>
        </div>

        {/* Floating Images */}
        <img className="float money" src="https://cdn-icons-png.flaticon.com/512/2331/2331941.png" alt="money"/>
        <img className="float books" src="https://cdn-icons-png.flaticon.com/512/3145/3145765.png" alt="books"/>
        <img className="float wallet" src="https://cdn-icons-png.flaticon.com/512/891/891419.png" alt="wallet"/>
        <img className="float timetable" src="https://cdn-icons-png.flaticon.com/512/747/747310.png" alt="calendar"/>
        <img className="float student" src="https://cdn-icons-png.flaticon.com/512/3135/3135755.png" alt="student"/>
        <img className="float bag" src="https://cdn-icons-png.flaticon.com/512/1046/1046857.png" alt="bag"/>

        <Routes>

          <Route path="/" element={<div className="card"><Login/></div>}/>
          <Route path="/register" element={<div className="card"><Register/></div>}/>

          {/* ✅ FIX: pass darkMode here */}
          <Route path="/dashboard" element={<Dashboard darkMode={darkMode}/>}/>

          <Route path="/addexpense" element={<AddExpense darkMode={darkMode}/>}/>
          <Route path="/expenses" element={<ViewExpense darkMode={darkMode}/>}/>
          <Route path="/addtask" element={<AddTask darkMode={darkMode}/>}/>
          <Route path="/viewtasks" element={<ViewTasks darkMode={darkMode}/>}/>

        </Routes>

      </div>

    </Router>

  );

}

export default App;