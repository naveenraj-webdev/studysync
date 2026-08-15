import './App.css';
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Task from "./components/Task";
import Pomodoro from './components/Pomodoro';
import Notes from './components/Notes';
import { useState ,useEffect} from 'react';
import Habits from './components/Habits';
import Calendar from './components/Calendar';
import Settings from "./components/Settings";

function App() {

  const[activePage, setActivePage] = useState("dashboard");
  const[theme, setTheme] = useState(()=>{
    const savedTheme = localStorage.getItem("StudySyncTheme");
    return savedTheme || "light";
  });

  const[notifications, setNotifications] = useState(()=>{
    const savedNotifications = localStorage.getItem("StudysyncNotifications");
    return savedNotifications !== null ? JSON.parse(savedNotifications) : true;
  });

  useEffect(()=>{
    localStorage.setItem("StudySyncTheme", theme);
  },[theme])

  useEffect(()=>{
    localStorage.setItem("StudysyncNotifications",JSON.stringify(notifications));
  },[notifications]);
    return (   
    <div className={`app ${theme}`}>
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
       {activePage === "settings" && (<Settings
       theme = {theme} setTheme={setTheme}
       notifications = {notifications} setNotifications={setNotifications}/>)}
       
    </div>
  );
}

export default App;
