import './App.css';
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Task from "./components/Task";
import Pomodoro from './components/Pomodoro';
import { useState } from 'react';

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
       
    </div>
  );
}

export default App;
