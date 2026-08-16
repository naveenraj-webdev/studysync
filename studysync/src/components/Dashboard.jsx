import { data } from 'react-router-dom';
import './Dashboard.css'
import{
    FaTasks,
    FaClock,
    FaChartLine,
    FaBullseye,
} from "react-icons/fa";

function Dashboard({userName, setActivePage}){
    
    //==========
    //Task Data
    //==========
    
    const savedTasks = JSON.parse(
        localStorage.getItem("tasks") || []
    );

    const pendingTasks = savedTasks.filter((task)=> !task.completed).length;

     const completedTasks = savedTasks.filter((task)=> task.completed).length;

    const progress = savedTasks.length > 0 ?
       Math.round((completedTasks / savedTasks.length) * 100) : 0;

    
    //===========
    //Pomodoro Data
    //===========   

    const sessions = Number(
        localStorage.getItem("pomodoroSessions")
    ) || 0;

    const studyHours = ((sessions*25)/ 60).toFixed(1);

    const savedEvents = JSON.parse(
        localStorage.getItem("studySyncEvents")) || [];
    
    const events = savedEvents.map((event)=>({
        ...event,date: new Date(event.date)
    }));
    
    const upcomingEvents = events.filter((event) => event.date >= new Date()).sort((a, b) => a.date - b.date);



    //===========
    //Habit Data
    //===========

    const savedHabits = JSON.parse(
        localStorage.getItem("habits")
    ) || [];

    const completedHabits = savedHabits.filter((habit)=> habit.completed).length;



    //===========
    //Dashboard UI
    //===========

    const dashboardData = [
    {
        title:"Tasks",
        value: pendingTasks,
        subtitle:"Pending",
        icon:<FaTasks/>
    },
    {
        title:"Study Hours",
        value: studyHours,
        subtitle:"Today",
        icon:<FaClock/>
    },
    {
        title:"Progress",
        value: `${progress}%`,
        subtitle:"Completed",
        icon:<FaChartLine/>
    },
    {
        title:"Goal",
        value: completedHabits,
        subtitle:"Daily",
        icon:<FaBullseye/>
    }
];
   
    return(
        <div className="dashboard">
           <div className="header">
            <h1>Good Morning, {userName}</h1>
            <p>Stay focused, Stay productive.</p>
           </div>

           <div className="cards">
            {dashboardData.map((item, index)=>(
               <div className="card" key={item.title}>
                 <div className="card-icon">
                    {item.icon}
                 </div>
                 <h3>{item.title}</h3>
                 <h2>{item.value}</h2>
                 <p>{item.subtitle}</p>
            </div>
            ))}

            <div className="dashboard-progress">
                <div className="progress-header">
                    <h2>Today's Progress</h2>
                    <span>{progress} %</span>
                </div>

                <div className="progress-bar">
                    <div className="progress-fill" style={{width: `${progress}%`}}></div>
                </div>

                <p>Keep going! You're Doing great.</p>
            </div>

            <div className="upcoming-events">

                 <h2>Upcoming Events</h2>

                {upcomingEvents.length > 0 ? (
                   upcomingEvents.slice(0, 3).map((event) => (
                    <div className="upcoming-event" key={event.id || event.date.getTime()}>

                        <div>
                            <h3>{event.text}</h3>

                            <p>
                               {event.date.toLocaleDateString("en-IN", {
                               day: "numeric",
                               month: "long",
                               year: "numeric"
                               })}
                            </p>
                        </div>

                    </div>
               ))
               ) : (
                    <p>No upcoming events.</p>
                )}

            </div>
            
            </div>

            <div className="quick-action">
                <h2>Quick Actions</h2>
                <div className="quick-action-btn">
                    <button onClick={()=>setActivePage("tasks")}>
                        + Add Task
                    </button>

                    <button onClick={()=> setActivePage("pomodoro")}>
                        {">"} Start Pomodoro
                    </button>

                    <button onClick={()=>setActivePage("notes")}>
                        + Add Note
                    </button>
                </div>
            </div>
        </div>
    
);
}

export default Dashboard;