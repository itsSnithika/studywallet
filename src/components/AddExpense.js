import React, { useState } from "react";
import axios from "axios";
import BackButton from "./BackButton";

function AddExpense() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");

  const handleAddExpense = async (e) => {
    e.preventDefault();

    if (!title || !amount || !category || !date) {
      alert("Please fill all fields!");
      return;
    }

    try {
      const existingExpenses = JSON.parse(localStorage.getItem("expenses")) || [];
      const newExpense = {
        id: Date.now(),
        title,
        amount,
        category,
        date
      };
      existingExpenses.push(newExpense);
      localStorage.setItem("expenses", JSON.stringify(existingExpenses));
    } catch (err) {
      console.error("Failed to save locally:", err);
    }

    try {
      await axios.post(`${process.env.REACT_APP_API_URL}/addExpense`, {
        title,
        amount,
        category,
        date,
        userId: localStorage.getItem("userId")
      });
    } catch (err) {
      console.error("Backend save failed:", err);
    }

    alert("Expense Added Successfully!");

    setTitle("");
    setAmount("");
    setCategory("");
    setDate("");
  };

  return(

  <div style={{
    minHeight:"100vh",
    display:"flex",
    justifyContent:"center",
    alignItems:"center"
  }}>

  <BackButton />

  <div style={{
    background:"#0f0d0d",
    padding:"40px",
    borderRadius:"15px",
    width:"350px",
    boxShadow:"0 0 20px rgba(249, 212, 7, 0.3)",
    textAlign:"center"
  }}>

  <h2 style={{color:"#FFD700", marginBottom:"25px"}}>
    Add Expense
  </h2>

  <form onSubmit={handleAddExpense} style={{display:"flex", flexDirection:"column"}}>

  {/* 🔥 Title */}
  <div className="input-group">
    <input
      type="text"
      value={title}
      onChange={(e)=>setTitle(e.target.value)}
      required
    />
    <label>Title</label>
  </div>

  {/* 🔥 Amount */}
  <div className="input-group">
    <input
      type="number"
      value={amount}
      onChange={(e)=>setAmount(e.target.value)}
      required
    />
    <label>Amount</label>
  </div>

  {/* 🔥 Category */}
  <div className="input-group">
    <input
      type="text"
      value={category}
      onChange={(e)=>setCategory(e.target.value)}
      required
    />
    <label>Category</label>
  </div>

  {/* 🔥 Date */}
  <div className="input-group">
    <input
      type="date"
      value={date}
      onChange={(e)=>setDate(e.target.value)}
      required
    />
    <label>Date</label>
  </div>

  <button
    type="submit"
    style={{
      marginTop:"20px",
      padding:"12px",
      background:"#FFD700",
      border:"none",
      borderRadius:"8px",
      fontWeight:"bold",
      cursor:"pointer"
    }}
  >
    Add Expense
  </button>

  </form>

  </div>

  </div>

  );
}

export default AddExpense;