import './Dashboard.css'
import{
    FaTasks,
    FaClock,
    FaChartLine,
    FaBullseye,
} from "react-icons/fa";

const dashboardData = [
    {
        title:"Tasks",
        value:"5",
        subtitle:"Pending",
        icon:<FaTasks/>
    },
    {
        title:"Study Hours",
        value:"4.5",
        subtitle:"Today",
        icon:<FaClock/>
    },
    {
        title:"Progress",
        value:"65%",
        subtitle:"Completed",
        icon:<FaChartLine/>
    },
    {
        title:"Goal",
        value:"6",
        subtitle:"Daily",
        icon:<FaBullseye/>
    }
];

function Dashboard(){
    return(
        <div className="dashboard">
           <div className="header">
            <h1>Good Morning, Naveen</h1>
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

           </div>
        </div>
    
);
}

export default Dashboard;