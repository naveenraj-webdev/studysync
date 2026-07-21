import "./Task.css";
import { useState } from "react";

function Task(){

    const[tasks, setTasks] = useState([]);
    const[newTask, setNewTask] = useState("");

    const addTask = () =>{
        if(newTask.trim() === "") return;
        setTasks([...tasks, newTask]);
        setNewTask("");
    }

    return(
        <div className="task-page">
            <h1>Tasks</h1>
            <p>Manage your daily tasks efficiently.</p>

            <div className="task-input">
                <input type="text" 
                placeholder="Enter a task..."
                value={newTask}
                onChange={(e)=> setNewTask(e.target.value)}/>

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
                            {task}
                        </div>
                    ))}
                </div>
            )}   
            
           
        </div>
    );
}

export default Task;