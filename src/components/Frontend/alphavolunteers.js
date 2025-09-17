import React, { useEffect, useState } from 'react'
import portrait from './portrait.png';

const Members=()=>{

  const [members,setMembers]=useState([]);


  const getUser=()=>{
    fetch('/api/users')
    .then(res=>res.json())
    .then(data=>setMembers(data));
  }

  useEffect(()=>{
    getUser()
  },[]);

  
  return (
    <div className='members' style={{backgroundColor:"#090909"}}>
      <h1 style={{color:"white", fontSize:30}}>Community Members</h1>
      <div className="box1">
      <div className="Mem">
        <div>
          <img style={imgStyle}src={portrait} alt=""></img>
          <h2>Akhil M</h2>
          <p>Alpha Volunteer<br></br>
          Event Coordination Team</p>
          
          <button onClick={onclick}>View Profile</button>
        </div>
      </div>
      <div className="Mem">
        <div>
         <img style={imgStyle}src={portrait} alt=""></img>
          <h2>Likitha R K</h2>
          <p>Alpha Volunteer<br></br>
          Design Team</p>
          
          <button onClick={onclick}>View Profile</button>
        </div>
      </div>
      <div className="Mem">
        <div>
          <img style={imgStyle}src={portrait} alt=""></img>
          <h2>Kokila K</h2>
          <p>Alpha Volunteer<br></br>
          Social Media Team</p>
          
          <button onClick={onclick}>View Profile</button>
        </div>
      </div>
      <div className="Mem">
        <div>
          <img style={imgStyle}src={portrait} alt=""></img>
          <h2>Veda</h2>
          <p>Alpha Volunteer<br></br>
          Research and innovative Team</p>
          
          <button onClick={onclick}>View Profile</button>
        </div>
      </div>
      </div>
      <div className="box2">
      <div className="Mem">
        <div>
          <img style={imgStyle}src={portrait} alt=""></img>
          <h2>Monika </h2>
          <p>Alpha Volunteer<br></br>
          Marketing Team</p>
          
          <button onClick={onclick}>View Profile</button>
        </div>
      </div>
      <div className="Mem">
        <div>
          <img style={imgStyle}src={portrait} alt=""></img>
          <h2>Moulica</h2>
          <p>Alpha Volunteer<br></br>
          Technical Team</p>
          
          <button onClick={onclick}>View Profile</button>
        </div>
      </div>
      
      </div>
    </div>
  );
};
const imgStyle={
          borderRadius:"50px" ,
          height:"90px",
          width:"90px"

          }
export default Members
