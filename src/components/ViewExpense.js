import React, { useEffect, useState } from "react";
import axios from "axios";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import BackButton from "./BackButton";
ChartJS.register(ArcElement, Tooltip, Legend);

function ViewExpenses(){

const [expenses,setExpenses] = useState([]);
const [budget, setBudget] = useState("");

useEffect(()=>{
  fetchExpenses();
},[]);

const fetchExpenses = async ()=>{
  const userId = localStorage.getItem("userId");
  const res = await axios.get(`${process.env.REACT_APP_API_URL}/expenses/${userId}`);
  setExpenses(res.data);
};

// delete
const deleteExpense = async (id) => {
  await axios.delete(`${process.env.REACT_APP_API_URL}/deleteExpense/${id}`);
  fetchExpenses();
};

// total
const total = expenses.reduce((sum, exp) => sum + Number(exp.amount), 0);
const remaining = budget - total;

// chart
const categoryData = {};

expenses.forEach(exp => {
  categoryData[exp.category] = 
    (categoryData[exp.category] || 0) + Number(exp.amount);
});

const data = {
  labels: Object.keys(categoryData),
  datasets: [
    {
      data: Object.values(categoryData),
      backgroundColor: [
        "#FF6384",
        "#36A2EB",
        "#FFCE56",
        "#4BC0C0",
        "#9966FF",
        "#FF9F40"
      ]
    }
  ]
};

const downloadPDF = () => {
  const { jsPDF } = require("jspdf");

  const doc = new jsPDF();

  // Title
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text("Expense Report", 80, 15);

  // Date
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text(`Generated: ${new Date().toLocaleDateString()}`, 140, 10);

  // Total
  doc.setFontSize(14);
 doc.text("Total Spent: Rs. " + total, 20, 30);

  // Table Header
  let y = 40;

  doc.setFont("helvetica", "bold");
  doc.setFillColor(255, 215, 0); // gold
  doc.rect(20, y - 5, 170, 10, "F");

  doc.setTextColor(0, 0, 0);
  doc.text("Title", 22, y);
  doc.text("Amount", 80, y);
  doc.text("Category", 120, y);
  doc.text("Date", 160, y);

  y += 10;

  // Table Rows
  doc.setFont("helvetica", "normal");
  doc.setTextColor(0, 0, 0);

  expenses.forEach((exp, index) => {

    // Alternate row background
    if (index % 2 === 0) {
      doc.setFillColor(240, 240, 240);
      doc.rect(20, y - 5, 170, 10, "F");
    }

    doc.text(String(exp.title), 22, y);
    doc.text(`Rs.${exp.amount}`, 80, y);
    doc.text(String(exp.category), 120, y);
    doc.text(String(exp.date), 160, y);

    y += 10;

    // New page if overflow
    if (y > 270) {
      doc.addPage();
      y = 20;
    }
  });

  // Footer
  doc.setFontSize(10);
  doc.setTextColor(150);
  doc.text("Student Wallet - Expense Tracker", 60, 290);

  doc.save("Expense_Report.pdf");
};
return(

<div style={{padding:"40px", color:"inherit"}}>

  <BackButton />

<h2 style={{color:"#FFD700", textAlign:"center"}}>
  YOUR EXPENSES
</h2>

{/* 🔥 NEW BUDGET SECTION */}
<div style={{textAlign:"center", marginTop:"20px"}}>

<input
type="number"
placeholder="Enter Budget"
value={budget}
onChange={(e)=>setBudget(e.target.value)}
style={{
  padding:"10px",
  marginRight:"10px",
  borderRadius:"6px",
  border:"none"
}}
/>

<h3 style={{marginTop:"15px"}}>
Total Spent: ₹{total}
</h3>

<h3 style={{
  color: remaining < 0 ? "red" : "green"
}}>
Remaining: ₹{remaining}
</h3>

</div>

<div style={{textAlign:"center", marginTop:"20px"}}>

<button
onClick={downloadPDF}
style={{
  padding:"10px 20px",
  background:"#FFD700",
  border:"none",
  borderRadius:"8px",
  cursor:"pointer",
  fontWeight:"bold"
}}
>
Download Report 📄
</button>

</div>

{/* chart */}
<div style={{width:"300px", margin:"20px auto"}}>
  <Pie data={data} />
</div>

{/* table */}
<table style={{
width:"100%",
marginTop:"30px",
borderCollapse:"collapse",
textAlign:"left"
}}>

<thead>
<tr style={{background:"#fcdb1e", color:"black"}}>
<th style={{padding:"12px"}}>Title</th>
<th style={{padding:"12px"}}>Amount</th>
<th style={{padding:"12px"}}>Category</th>
<th style={{padding:"12px"}}>Date</th>
<th style={{padding:"12px"}}>Action</th>
</tr>
</thead>

<tbody>

{expenses.map((exp,index)=>(
<tr key={index} style={{borderBottom:"1px solid #131212"}}>

<td style={{padding:"12px"}}>{exp.title}</td>
<td style={{padding:"12px"}}>₹{exp.amount}</td>
<td style={{padding:"12px"}}>{exp.category}</td>
<td style={{padding:"12px"}}>{exp.date}</td>

<td style={{padding:"12px"}}>
  <button 
    onClick={()=>deleteExpense(exp.id)}
    style={{
      background:"red",
      color:"white",
      border:"none",
      padding:"5px 10px",
      cursor:"pointer"
    }}
  >
    Delete
  </button>
</td>

</tr>
))}

</tbody>

</table>

</div>

);

}

export default ViewExpenses;