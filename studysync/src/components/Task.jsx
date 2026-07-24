import "./Task.css";
import { useState,useEffect } from "react";
import { FaTrash } from "react-icons/fa";

function Task(){

    const[tasks, setTasks] = useState(()=>{
        const savedTasks = localStorage.getItem("tasks");

        return savedTasks ? JSON.parse(savedTasks) : [];
    });
    const[newTask, setNewTask] = useState("");

    const addTask = () =>{
        if(newTask.trim() === "") return;
        setTasks([
            ...tasks,
            {
                text: newTask,
                completed: false
            }
        ]);
        setNewTask("");
    }

    const toggleTask = (index) =>{
        const updatedTasks = [...tasks];
        updatedTasks[index].completed =! updatedTasks[index].completed;
        setTasks(updatedTasks);
    }

    const deleteTask = (index)=>{
        const updatedTasks = tasks.filter((_,i)=> i!==index);
        setTasks(updatedTasks);
    }

    useEffect(()=>{
        localStorage.setItem("tasks",JSON.stringify(tasks));
    },[tasks])

    return(
        <div className="task-page">
            <h1>Tasks</h1>
            <p>Manage your daily tasks efficiently.</p>

            <div className="task-input">
                <input type="text" 
                placeholder="Enter a task..."
                value={newTask}
                onChange={(e)=> setNewTask(e.target.value)}
                onKeyDown={(e)=>{
                    if (e.key === "Enter"){
                        addTask();
                    }
                }}/>

                <button className="add-btn" onClick={addTask}>
                + Add New Task
                </button>
            </div>

            {tasks.length === 0 ? (
                <div className="empty-state">
                   <h3>No tasks yet.</h3>
                   <p>Start by adding your first task!</p>
                </div>
            ) : (
                
                <div className="task-list">
                    {tasks.map((task, index) =>(
                        <div className="task-item" key={index}>

                           <div className="task-left">
                             <input type="checkbox" checked={task.completed}
                            onChange={()=>toggleTask(index)}
                            />
                           </div>
                           
                            
                            <span
                            style={{
                                textDecoration: task.completed ? "line-through":"none"
                            }}>
                                {task.text}
                            </span>
                            
                            <button className="delete-btn" onClick={()=>{deleteTask(index)}}>
                                <FaTrash/>
                            </button>


                        </div>
                    ))}
                </div>
            )} 

            
            
           
        </div>
    );
}

export default Task;