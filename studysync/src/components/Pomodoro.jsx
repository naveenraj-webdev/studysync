import { FaSlack } from "react-icons/fa";
import "./Pomodoro.css";
import { useState, useEffect} from "react";

function Pomodoro(){
    const[timeLeft, setTimeLeft] = useState(25*60);
    const[isRunning, setIsRunning] = useState(false);
    const[mode, setMode] = useState("focus");
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    const[sessions, setSessions] = useState(()=>{
        const savedSessions = localStorage.getItem("pomodoroSessions");

        return savedSessions ? Number(savedSessions) : 0;
    });

    useEffect(()=>{
        localStorage.setItem("pomodoroSessions",sessions);
    },[sessions]);

    useEffect(()=>{
        let interval;

        if(isRunning && timeLeft > 0){
            interval = setInterval(()=>{
                setTimeLeft((previousTime)=> previousTime-1);
            },1000);
        }

        if(timeLeft === 0){
            if(mode === "focus"){
                setSessions((previousSessions)=>previousSessions+1)
                setMode("break");
                setTimeLeft(5*60);
            }
            else{
                setMode("focus");
                setTimeLeft(25*60);
            }
        }
        return ()=> clearInterval(interval);
    },[isRunning,timeLeft,mode])
    
    const resetTimer = () =>{
        setIsRunning(false);
        setMode("focus");
        setTimeLeft(25*60);
    }

    return(
        <div className="pomodoro-page">
            <h1>Pomodoro Timer</h1>
            <p>Stay focused and make every minute count.</p>

            <div className="timer-card">
                <h3>{mode === "focus" ? "Focus Session" : "Short Break"}</h3>

                <div className="timer">
                    {minutes}:{seconds.toString().padStart(2,"0")}
                </div>

                <div className="timer-buttons">
                    <button onClick={()=>setIsRunning(true)}>Start</button>
                    <button onClick={()=>setIsRunning(false)}>Pause</button>
                    <button onClick={resetTimer}>Reset</button>
                </div>

                <p className="session-count">
                    Focus sessions completed : {sessions}
                </p>
            </div>
  

        </div>
    );
}

export default Pomodoro;