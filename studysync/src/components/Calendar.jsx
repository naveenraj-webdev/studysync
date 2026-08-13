import "./Calendar.css";
import { useState } from "react";
import { useEffect } from "react";

function Calendar(){
    
    const [selectedDate, setSelectedDate] = useState(null);
    const [currentDate, setCurrentDate] = useState(new Date());
    const[eventText, setEventText] = useState("");
    const[events, setEvents] = useState(()=>{
        const savedEvents = localStorage.getItem("studySyncEvents");

        if(!savedEvents){
            return [];
        }

        const parsedEvents = JSON.parse(savedEvents);
        return parsedEvents.map((event)=>({
            ...event,date: new Date(event.date)
        }))
      
    });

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
        setSelectedDate(null);
    }

    const previousMonth = () =>{
        const newDate = new Date(currentDate);

        newDate.setMonth(currentDate.getMonth() - 1);

        setCurrentDate(newDate);
        setSelectedDate(null);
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

    const addEvent = () =>{
        if(eventText.trim() === "" || !selectedDate) return;

        const newEvent = {
            date : selectedDate,
            text : eventText
        };
        setEvents([...events,newEvent]);
        setEventText("");
    }
    const deleteEvent = (indexToDelete) =>{
        setEvents(
            events.filter((event, index)=> index !== indexToDelete)
        )
    }

    useEffect(()=>{
        localStorage.setItem("studySyncEvents", JSON.stringify(events));
    },[events])
  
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

                        const calendarDate = new Date(currentDate.getFullYear(),currentDate.getMonth(),day);
                        const hasEvent = events.some((event)=>{
                              return event.date.getTime() === calendarDate.getTime();
                        });

                        const isToday = day === today.getDate() && currentDate.getMonth() === today.getMonth() && currentDate.getFullYear()
                        === today.getFullYear();
                        return(
                            <div className={`calendar-day ${isToday ? "today" : ""}`} 
                            key={day} onClick={()=>setSelectedDate(new Date(currentDate.getFullYear(),currentDate.getMonth(),day))}>
                                   {day}
                                   {hasEvent && <span className="event-dot">.</span>}
                            </div>
                        );
                        <div className="calendar-day" key={day}>
                            {day}
                        </div>
                    })}
                </div>

                {selectedDate && (
                    <div className="selected-date"> Selected Date: {" "} {selectedDate.getDate()}{" "} 
                    
                    {months[selectedDate.getMonth()]}{" "} {selectedDate.getFullYear()}  
                    </div>
                )}

                {selectedDate && (
                    <div className="event-form">
                        <input type="text" placeholder="Enter an event..." 
                        value={eventText} onChange={(e)=> setEventText(e.target.value)} />

                        <button onClick={addEvent}> + Add Event</button>
                    </div>
                )}

                {selectedDate && (
                    <div className="event-list">
                        {events.filter((event)=>
                        event.date.getTime() === selectedDate.getTime()).map((event, index)=>(
                            <div className="event-item" key={index}>
                                {event.text}

                                <button onClick={()=> deleteEvent(index)}> Delete </button>
                                
                            </div>

                            
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Calendar;