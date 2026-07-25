import { FaSlack } from "react-icons/fa";
import "./Pomodoro.css";
import { useState, useEffect} from "react";

function Pomodoro(){
    const[timeLeft, setTimeLeft] = useState(25*60);
    const[isRunning, setIsRunning] = useState(false);
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    useEffect(()=>{
        let interval;

        if(isRunning && timeLeft > 0){
            interval = setInterval(()=>{
                setTimeLeft((previousTime)=> previousTime-1);
            },1000);
        }
        return ()=> clearInterval(interval);
    },[isRunning,timeLeft])
    
    const resetTimer = () =>{
        setIsRunning(false);
        setTimeLeft(25*60);
    }

    return(
        <div className="pomodoro-page">
            <h1>Pomodoro Timer</h1>
            <p>Stay focused and make every minute count.</p>

            <div className="timer-card">
                <h3>Focus Session</h3>

                <div className="timer">
                    {minutes}:{seconds.toString().padStart(2,"0")}
                </div>

                <div className="timer-buttons">
                    <button onClick={()=>setIsRunning(true)}>Start</button>
                    <button onClick={()=>setIsRunning(false)}>Pause</button>
                    <button onClick={resetTimer}>Reset</button>
                </div>
            </div>
  

        </div>
    );
}

export default Pomodoro;