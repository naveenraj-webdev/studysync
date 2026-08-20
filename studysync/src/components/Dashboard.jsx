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
        localStorage.getItem("tasks") || "[]"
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
        localStorage.getItem("studySyncEvents")  || "[]" );
    
    const events = savedEvents.map((event)=>({
        ...event,date: new Date(event.date)
    }));
    
    const upcomingEvents = events.filter((event) => event.date >= new Date()).sort((a, b) => a.date - b.date);



    //===========
    //Habit Data
    //===========

    const savedHabits = JSON.parse(
        localStorage.getItem("habits") || "[]"
    ) ;

    const completedHabits = savedHabits.filter((habit)=> habit.completed).length;



    //===========
    //Dashboard UI
    //===========
   
    return(
        <div className="dashboard">
           <div className="header">
            <h1>Good Morning, {userName}</h1>
            <p>Stay focused, Stay productive.</p>
           </div>

           <div className="cards">
              <div className="card">
                <div className="card-icon">
                    <FaTasks/>
                </div>
                <h3>Tasks</h3>
                <h2>{pendingTasks}</h2>
                <p>Pending</p>
              </div>

              <div className="card">
                <div className="card-icon">
                    <FaClock/>
                </div>
                <h3>Study Hours</h3>
                <h2>{((sessions * 25)/60).toFixed(1)}</h2>
                <p>Today</p>
              </div>

              <div className="card">
                <div className="card-icon">
                    <FaChartLine/>
                </div>
                <h3>Progres</h3>
                <h2>{progress}%</h2>
                <p>Completed</p>
              </div>

              <div className="card">
                <div className="card-icon">
                    <FaBullseye/>
                </div>
                <h3>Goal</h3>
                <h2>{completedHabits}</h2>
                <p>Daily</p>
              </div>
           </div>

        <div className="dashboard-main">
            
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