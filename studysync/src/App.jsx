import './App.css';
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Task from "./components/Task";
import Pomodoro from './components/Pomodoro';
import Notes from './components/Notes';
import { useState } from 'react';
import Habits from './components/Habits';
import Calendar from './components/Calendar';

function App() {

  const[activePage, setActivePage] = useState("dashboard");
    return (   
    <div className="app">
       <Sidebar 
        activePage={activePage}
        setActivePage={setActivePage}
       />

       {activePage === "dashboard" && <Dashboard/>}
       {activePage === "tasks" && <Task/>}
       {activePage === "pomodoro" && <Pomodoro/>}
       {activePage === "notes" && <Notes/>}
       {activePage === "habits" && <Habits/>}
       {activePage === "calendar" && <Calendar/>}
       
    </div>
  );
}

export default App;
