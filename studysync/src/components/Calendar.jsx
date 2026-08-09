import "./Calendar.css";
import { useState } from "react";

function Calendar(){
    
    const [selectedDate, setSelectedDate] = useState(null);
    const [currentDate, setCurrentDate] = useState(new Date());
    const months = [
        "January",
        "February",
        "March","April",
        "May","June",
        "July","August",
        "September","Octobar",
        "November","December",
    ];

    const nextMonth = () =>{
        const newDate = new Date(currentDate);

        newDate.setMonth(currentDate.getMonth() + 1);

        setCurrentDate(newDate);
    }

    const previousMonth = () =>{
        const newDate = new Date(currentDate);

        newDate.setMonth(currentDate.getMonth() - 1);

        setCurrentDate(newDate);
    }

    const daysInMonth = new Date(currentDate.getFullYear(),currentDate.getMonth() + 1,0).getDate()
    const dates = Array.from(
        {length : daysInMonth},
        (_, index)=> index + 1
    )

    const firstDay = new Date(currentDate.getFullYear(),currentDate.getMonth(),1);
    const emptyDays = Array.from(
        {length: firstDay.getDay()}
    )                   
    const today = new Date();
    return(
        <div className="calendar-page">
            <h1>Calendar</h1>
            <p>Plan your schedule and stay organized.</p>

            <div className="calendar-card">
                <div className="calendar-header">
                    <button onClick={previousMonth}>{"<"}</button>

                    <h2>{months[currentDate.getMonth()]}  {currentDate.getFullYear()}</h2>

                    <button onClick={nextMonth}>{">"}</button>
                </div>

                <div className="weekdays">
                    <div>Sun</div>
                    <div>Mon</div>
                    <div>Tue</div>
                    <div>Wed</div>
                    <div>Thu</div>
                    <div>Fri</div>
                    <div>Sat</div>
                </div>

                <div className="calendar-grid">
                    {emptyDays.map((_,index)=>(
                        <div className="calendar-day empty" key={`empty-${index}`}>

                        </div>
                    ))}
                    {dates.map((day)=>{

                        const isToday = day === today.getDate() && currentDate.getMonth() === today.getMonth() && currentDate.getFullYear()
                        === today.getFullYear();
                        return(
                            <div className={`calendar-day ${isToday ? "today" : ""}`} 
                            key={day} onClick={()=>setSelectedDate(new Date(currentDate.getFullYear(),currentDate.getMonth(),day))}>
                                   {day}
                            </div>
                        );
                        <div className="calendar-day" key={day}>
                            {day}
                        </div>
                    })}
                </div>

                {selectedDate && (
                    <div className="selected-date"> Selected Date: {" "} {selectedDate.getDate()}{" "} 
                    
                {months[selectedDate.getMonth()]}{" "} {selectedDate.getFullYear()}    </div>
                )}
            </div>
        </div>
    );
}

export default Calendar;