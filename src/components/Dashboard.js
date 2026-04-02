import React from "react";
import "./Dashboard.css";

function Dashboard({ darkMode }){

  return(

    <div style={{
      minHeight:"100vh",
      background: darkMode ? "#000" : "#f5f5f5",
      color: darkMode ? "white" : "black"
    }}>

      {/* 🔥 TOP BAR */}
      <div style={{
        position:"relative",
        width:"100%",
        padding:"20px 40px"
      }}>

        {/* 🔴 LOGOUT BUTTON */}
        <button
          onClick={()=>{
            localStorage.removeItem("userId");
            window.location.href="/";
          }}
          style={{
            position:"absolute",
            right:"40px",
            top:"20px",
            background:"red",
            color:"white",
            border:"none",
            padding:"10px 20px",
            borderRadius:"8px",
            cursor:"pointer",
            fontWeight:"bold"
          }}
        >
          Logout
        </button>

        {/* 🎯 TITLE */}
        <h1 style={{
          textAlign:"center",
          color:"#FFD700",
          margin:0
        }}>
          Student Wallet
        </h1>

      </div>

      {/* 🔥 CARDS */}
      <div className="dashboard-row">

        <div 
          className="dashboard-card"
          onClick={()=>window.location.href="/addexpense"}
        >
          💰
          <p>Add Expense</p>
        </div>

        <div 
          className="dashboard-card"
          onClick={()=>window.location.href="/expenses"}
        >
          📊
          <p>View Expenses</p>
        </div>

        <div 
          className="dashboard-card"
          onClick={()=>window.location.href="/addtask"}
        >
          📚
          <p>Add Study Task</p>
        </div>

        <div 
          className="dashboard-card"
          onClick={()=>window.location.href="/viewtasks"}
        >
          ✅
          <p>View Tasks</p>
        </div>

      </div>

    </div>

  );

}

export default Dashboard;