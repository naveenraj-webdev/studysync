import { useState,useEffect } from "react";
import { FaTrash } from "react-icons/fa";
import "./Habits.css"

function Habits(){
    
    const[newHabit, setNewHabit] = useState("");
    const[habits, setHabits] = useState(()=>{
        const savedHabits = localStorage.getItem("habits");

        return savedHabits ? JSON.parse(savedHabits) :[];
    });
    
    const addHabit = () =>{
        if(newHabit.trim() === "") return;

        const habit = {
            name: newHabit,
            completed: false
        };

        setHabits([...habits, habit]);
        setNewHabit("");
    }

    const toggleHabit = (index) =>{
        const updatedHabits = habits.map((habit, i)=>
        i === index ? {...habit,completed: !habit.completed} : habit);
        setHabits(updatedHabits);
    }

    const deleteHabit = (index) =>{
        setHabits(
            habits.filter((habit, i)=> i !== index)
        )
    }

    useEffect(()=>{
        localStorage.setItem("habits",JSON.stringify(habits))
    },[habits]);

    const completedHabits = habits.filter((habit)=> habit.completed).length;

    return(
        <div className="habits-page">
            <h1>Habits</h1>
            <p>Build consistency one day at a time.</p>

            <div className="habit-input">
                <input type="text" placeholder="Enter a new habit..." value={newHabit}
                onChange={(e)=>setNewHabit(e.target.value)}
                onKeyDown={(e)=>{
                    if(e.key === "Enter"){
                        addHabit();
                    }
                }}/>

                <button onClick={addHabit}>+ Add Habit</button>
            </div>

            <div className="habit-progress">
                <h3>Completed Today:{completedHabits}/{habits.length}</h3>
            </div>

            <div className="habit-list">
                {habits.map((habit, index)=>(
                    <div className="habit-item" key={index}>
                        
                        <input type="checkbox" checked={habit.completed}
                        onChange={()=>toggleHabit(index)} />
                        
                        <span style={{textDecoration: habit.completed ? "line-through" : "none"}}>
                            {habit.name}
                        </span>
                        <button className="delete-btn" onClick={()=>deleteHabit(index)}>
                            <FaTrash/>
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Habits;