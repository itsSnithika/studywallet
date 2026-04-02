import React, { useEffect, useState } from "react";
import axios from "axios";
import BackButton from "./BackButton";
function ViewTasks(){

const [tasks,setTasks] = useState([]);
const [completed,setCompleted] = useState([]);

const userId = localStorage.getItem("userId");

useEffect(()=>{
  fetchTasks();
},[]);

const fetchTasks = async ()=>{
  const res1 = await axios.get(`${process.env.REACT_APP_API_URL}/tasks/${userId}`);
  const res2 = await axios.get(`${process.env.REACT_APP_API_URL}/completedTasks/${userId}`);

  setTasks(res1.data);
  setCompleted(res2.data);
};

// ✅ complete with animation delay
const completeTask = async(id)=>{
  document.getElementById("task-"+id).style.opacity = "0";
  setTimeout(async ()=>{
    await axios.put(`${process.env.REACT_APP_API_URL}/completeTask/${id}`);
    fetchTasks();
  },300);
};

const deleteTask = async(id)=>{
  document.getElementById("task-"+id).style.opacity = "0";
  setTimeout(async ()=>{
    await axios.delete(`${process.env.REACT_APP_API_URL}/deleteTask/${id}`);
    fetchTasks();
  },300);
};

const clearCompleted = async()=>{
  await axios.delete(`${process.env.REACT_APP_API_URL}/clearCompleted/${userId}`);
  fetchTasks();
};

// ✅ priority color
const getPriorityColor = (priority)=>{
  if(priority === "High") return "red";
  if(priority === "Medium") return "orange";
  return "green";
};

// ✅ countdown
const getCountdown = (deadline)=>{
  const now = new Date();
  const d = new Date(deadline);
  const diff = Math.ceil((d - now)/(1000*60*60*24));

  if(diff < 0) return "❌ Overdue";
  if(diff === 0) return "⚠️ Due today";
  if(diff === 1) return "⏳ 1 day left";
  return `⏳ ${diff} days left`;
};

// ✅ group by type
const groupedTasks = {};
tasks.forEach(t=>{
  if(!groupedTasks[t.type]) groupedTasks[t.type] = [];
  groupedTasks[t.type].push(t);
});

// ✅ progress
const totalTasks = tasks.length + completed.length;
const progress = totalTasks === 0 ? 0 : Math.round((completed.length / totalTasks) * 100);

return(

<div style={{
  padding:"40px",
  maxWidth:"1200px",
  margin:"auto",
  color:"white"
}}>

<BackButton />

<h2 style={{textAlign:"center", color:"#FFD700"}}>Your Tasks</h2>

{/* 🔥 Progress Bar */}
<div style={{margin:"20px 0"}}>
  <p>Completed: {completed.length} / {totalTasks}</p>
  <div style={{
    height:"10px",
    background:"#333",
    borderRadius:"10px"
  }}>
    <div style={{
      width: progress + "%",
      height:"100%",
      background:"#FFD700",
      borderRadius:"10px"
    }}></div>
  </div>
</div>

{/* 🔥 ACTIVE TASKS */}
{Object.keys(groupedTasks).map(type=>(
  <div key={type} style={{marginTop:"30px"}}>

    <h3 style={{color:"#FFD700"}}>{type}</h3>

    <div style={{
      display:"grid",
      gridTemplateColumns:"repeat(auto-fit, minmax(250px, 1fr))",
      gap:"20px"
    }}>

    {groupedTasks[type].map(t=>(
      <div 
      id={"task-"+t.id}
      key={t.id} 
      style={{
        background:"#1a1a1a",
        padding:"20px",
        borderRadius:"12px",
        boxShadow:"0 0 10px rgba(255,215,0,0.2)",
        borderLeft:`5px solid ${getPriorityColor(t.priority)}`,
        transition:"0.3s"
      }}
      onMouseEnter={e=>e.currentTarget.style.transform="scale(1.05)"}
      onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}
      >

      <h4 style={{color:"#FFD700"}}>{t.title}</h4>

      <p>📌 {t.type}</p>
      <p>{getCountdown(t.deadline)}</p>

      <p style={{color:getPriorityColor(t.priority)}}>
        {t.priority} Priority
      </p>

      <div style={{marginTop:"10px"}}>

      <button 
      onClick={()=>completeTask(t.id)}
      style={{
        background:"green",
        color:"white",
        border:"none",
        padding:"5px 10px",
        marginRight:"10px",
        cursor:"pointer"
      }}>
      Completed
      </button>

      <button 
      onClick={()=>deleteTask(t.id)}
      style={{
        background:"red",
        color:"white",
        border:"none",
        padding:"5px 10px",
        cursor:"pointer"
      }}>
      Quit
      </button>

      </div>

      </div>
    ))}

    </div>

  </div>
))}

{/* 🔥 COMPLETED */}
<div style={{marginTop:"50px"}}>

<h3 style={{color:"#FFD700"}}>Completed Tasks</h3>

<button 
onClick={clearCompleted}
style={{
  marginBottom:"20px",
  padding:"8px 15px",
  background:"#FFD700",
  border:"none",
  cursor:"pointer"
}}>
Clear All
</button>

<div style={{
  display:"grid",
  gridTemplateColumns:"repeat(auto-fit, minmax(250px, 1fr))",
  gap:"20px"
}}>

{completed.map(t=>(
  <div key={t.id} style={{
    background:"#111",
    padding:"20px",
    borderRadius:"12px",
    opacity:"0.6"
  }}>
    <h4>{t.title}</h4>
    <p>{t.type}</p>
    <p>{t.deadline}</p>
  </div>
))}

</div>

</div>

</div>

);

}

export default ViewTasks;