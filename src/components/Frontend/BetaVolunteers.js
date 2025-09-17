import React, { useState, useEffect } from 'react'
import event from './banner.jpg';
import axios from "axios";

const BetaVolunteers = () => {

  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    const res = await axios.get('/api/users'); // fetching from your backend
    setEvents(res.data);
  }
  return (
    <div className='events'>
      <h1 style={{color:'white', fontSize:30}}>Events</h1>
      <div className="box1">
        {events.map((e) => (
          <div key={e.id} className="event-card">
            <img style={eStyle} src={event} alt="" />
            <h1>{e.name}</h1>
            <p>
              📅 {e.date}<br />
              📍 {e.location}<br />
              {e.descr}
            </p>
            <button className="register-btn">Register</button>
          </div>
        ))}
      </div>
    </div>
  )
}
const eStyle={
          width: "270px",
          height: "80px",
          borderRadius:"12px"

}

export default BetaVolunteers;

