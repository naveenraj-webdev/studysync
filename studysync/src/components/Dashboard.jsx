import './Dashboard.css'
import{
    FaTasks,
    FaClock,
    FaChartLine,
    FaBullseye,
} from "react-icons/fa";

function Dashboard(){
    return(
        <div className="dashboard">
           <div className="header">
            <h1>Good Morning, Naveen</h1>
            <p>Stay focused,Stay productive.</p>
           </div>

           <div className="cards">
            <div className="card">
                <FaTasks className="card-icon"/>
                <h3>Tasks</h3>
                <h2>5</h2>
                <p>pending</p>
            </div>

            <div className="card">
                <FaClock className="card-icon"/>
                <h3>Study Hours</h3>
                <h2>4.5</h2>
                <p>Today</p>
            </div>
            <div className="card">
                <FaChartLine className="card-icon"/>
                <h3>Progress</h3>
                <h2>65%</h2>
                <p>Completed</p>
            </div>
            <div className="card">
                <FaBullseye className="card-icon"/>
                <h3>Goal</h3>
                <h2>6</h2>
                <p>Daily</p>
            </div>
            
           </div>
        </div>
    );
}

export default Dashboard;