import { useState,useEffect, use } from "react";


export default function TodoApp() {
    const [input,setInput]=useState("")
    const [tasks,setTasks]=useState(()=>{
        const saved=localStorage.getItem("tasks");
        return saved?JSON.parse(saved):[]
    })
    useEffect(()=>{localStorage.setItem("tasks",JSON.stringify(tasks));},[tasks]);
const addTask=()=>{
    if(input===""){
        return;
    }
    setTasks([...tasks,input]);
    setInput("");
}
const deleteTask = (indexToDelete) => {
    setTasks(tasks.filter((_, index) => index !== indexToDelete));
  };

  return (
    <div className="container">
     <h1>Todo App</h1> 
     <div className="head">
     <input value={input} onChange={(e)=>
        setInput(e.target.value)
     }></input>
      <button className="addBtn" onClick={addTask}>Add Task</button>
    </div>
    <div className="box">
      {tasks.map((t,index)=>(<div className="line" key={index} >
        <p  className="lists" onClick={()=>setInput("")}>{t}</p>
       
        <button className="deleteBtn"  onClick={() => deleteTask(index)}>Delete</button>
        </div>))}
    </div>
    </div>
  )
}
