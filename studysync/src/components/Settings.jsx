import { useState } from "react";
import "./Settings.css";


function Settings({
    theme, setTheme,
    notifications, setNotifications,
    userName,setUserName
}){
    
    const[showConfirm, setShowConfirm] = useState(false);
    
    const clearData = () =>{
        localStorage.removeItem("StudySyncTheme");
        localStorage.removeItem("StudysyncNotifications");
        localStorage.removeItem("notes");
        localStorage.removeItem("habits");
        localStorage.removeItem("studySyncEvents");
        localStorage.removeItem("tasks");
        localStorage.removeItem("StudySyncUserName");
       

        window.location.reload();
    }
    return(
        <div className="settings-page">
            <h1>Settings</h1>
            <p>Customize your StudySync experience.</p>

            <div className="settings-section">
                <h2>Appearance</h2>
                <div className="settings-item">
                    <div>
                        <h3>Theme</h3>
                        <p>Choose StudySync looks.</p>
                    </div>
                    <select value={theme} onChange={(e)=>setTheme(e.target.value)}>
                        <option value="light">Light</option>
                        <option value="dark">Dark</option>
                    </select>

                    <div>
                        <h3>Notifications</h3>
                        <p>Allow StudySync Notifications.</p>
                    </div>

                    <input type="checkbox" checked={notifications} onChange={(e)=>setNotifications(e.target.checked)}/>
                </div>

                <h2>Data</h2>

                <div className="settings-item">
                    <div>
                        <h3>Clear application data</h3>
                        <p>Remove your saved StudySync data.</p>
                    </div>

                    <button className="clear-data-btn" onClick={()=>setShowConfirm(true)}>
                        Clear Data
                    </button>
                </div>

                <h2>Profile</h2>

                <div className="settings-item">
                    <div>
                        <h3>Your Name</h3>
                        <p>This name will appear on your dashboard</p>
                    </div>

                    <input type="text" value={userName} onChange={(e)=> setUserName(e.target.value)}
                    placeholder="Enter your name"/>
                </div>

                {showConfirm && (
                    <div className="confirm-box">
                        <h3>Are you sure?</h3>
                        <p>This will remove your stored StudySync data.</p>

                         <div className="confirm-btn">
                            <button onClick={()=> setShowConfirm(false)}>Cancel</button>
                            <button onClick={clearData}>Clear Data</button>
                         </div>
                    </div>

                   
                )}
            </div>
        </div>
    )
}

export default Settings;