import './Sidebar.css'

import{
    FaHome,
    FaTasks,
    FaClock,
    FaStickyNote,
    FaCalendarAlt,
    FaChartLine,
    FaCog,
    FaFire,
} from "react-icons/fa";




function Sidebar({activePage,setActivePage}){
    return(
        <div className="sidebar">
            <div className="logo">
               <FaFire className="logo-icon"/>  
               <h2>StudySync</h2>
            </div>
            <ul>
                <li className={activePage === "dashboard" ? "active" : ""} 
                onClick={()=>setActivePage("dashboard")}>
                    <FaHome/>
                    Dashboard
                </li>
                <li className={activePage === "tasks" ? "active" : ""} 
                onClick={()=>setActivePage("tasks")}>
                    <FaTasks/>
                    Tasks
                </li>
                <li className={activePage === "pomodoro" ? "active" : ""}
                onClick={()=>setActivePage("pomodoro")}>
                    <FaClock/>
                    Pomodoro
                </li>
                <li className={activePage === "notes" ? "active" : ""}
                onClick={()=>setActivePage("notes")}>
                    <FaStickyNote/>
                    Notes
                </li>
                <li className={activePage === "calendar" ? "active" : ""}
                onClick={()=>setActivePage("calendar")}>
                    <FaCalendarAlt/>
                    Calender
                </li>
                <li className={activePage === "habits" ? "active" : ""}
                onClick={()=>setActivePage("habits")}>
                    <FaTasks/>
                    Habits
                </li>
                <li>
                    <FaChartLine/>
                    Progress
                </li>
                <li className={activePage === "settings" ? "active" : ""}
                onClick={()=>setActivePage("settings")}>
                    <FaCog/>
                    Settings
                </li>
            </ul>

            <div className="profile">
                <div className="avatar">
                    N
                </div>

                <div>
                    <h4>Naveen Raj</h4>
                    <p>Keep Learning</p>
                </div>
            </div>
        </div>
    );
}

export default Sidebar;