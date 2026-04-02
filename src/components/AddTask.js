import React, { useState } from "react";
import axios from "axios";
import BackButton from "./BackButton";
function AddTask(){

const [title,setTitle] = useState("");
const [type,setType] = useState("");
const [deadline,setDeadline] = useState("");
const [priority, setPriority] = useState("");
const handleAdd = async (e)=>{
e.preventDefault();

if(!title || !type || !deadline){
  alert("Fill all fields");
  return;
}

await axios.post(`${process.env.REACT_APP_API_URL}/addTask`,{
  title,
  type,
  deadline,
  priority,
  userId: localStorage.getItem("userId")
});

alert("Task Added");

setTitle("");
setType("");
setDeadline("");
};

return(

<div style={{
  minHeight:"100vh",
  display:"flex",
  justifyContent:"center",
  alignItems:"center",
  //background:"linear-gradient(135deg,#0f2027,#203a43,#2c5364)"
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
Add Study Task
</h2>

<form onSubmit={handleAdd} style={{display:"flex", flexDirection:"column"}}>

<input 
placeholder="Subject / Topic"
value={title}
onChange={(e)=>setTitle(e.target.value)}
style={{
  padding:"12px",
  margin:"10px 0",
  borderRadius:"8px",
  border:"none"
}}
/>

<select 
value={type} 
onChange={(e)=>setType(e.target.value)}
style={{
  padding:"12px",
  margin:"10px 0",
  borderRadius:"8px",
  border:"none"
}}
>
<option value="">Select Task Type</option>
<option>Exam Preparation</option>
<option>Assignment</option>
<option>Homework</option>
<option>Project</option>
<option>Practice</option>
<option>Revision</option>
</select>

<select
value={priority}
onChange={(e)=>setPriority(e.target.value)}
style={{
  padding:"12px",
  margin:"10px 0",
  borderRadius:"8px",
  border:"none"
}}
required
>
  <option value="">Select Priority</option>
  <option value="High">High 🔴</option>
  <option value="Medium">Medium 🟠</option>
  <option value="Low">Low 🟢</option>
</select>

<input
type="datetime-local"
value={deadline}
onChange={(e)=>setDeadline(e.target.value)}
style={{
  padding:"12px",
  margin:"10px 0",
  borderRadius:"8px",
  border:"none"
}}
/>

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
Add Task
</button>

</form>

</div>

</div>

);

}

export default AddTask;