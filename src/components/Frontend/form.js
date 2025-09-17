import React, {useState, useEffect} from 'react'
import axios from "axios";

const Form = () => {
  const [user,setUser]=useState([]);
  const [name,setName]=useState("");
  const [descr,setDescr]=useState("");
  const [date,setDate]=useState("");
  const [location,setLocation]=useState("");


  useEffect(()=>{
    fetchData();
    <h1>add succesfully</h1>
  },[]);


  const fetchData= async()=>{
    const res=await axios.get('/api/users');
    setUser(res.data);
    console.log(res.data);
  }

  const addUser=async()=>{
    await axios.post('/api/users',{
      name:name,descr:descr,date:date, location:location
    })
    setName('');
    setDate('');
    setDescr('');
    setLocation('');
    fetchData();
  }

  const deleteUser=async(id)=>{
    await axios.delete(`/api/users/${id}`);
    fetchData();
  }  
  return (
    <div style={{padding:"30px 50px"
    }}>
      <div className='Form'>
        <h1 style={{color:'white',fontSize:"30px"}}>Enter event details</h1>
        <form >
          <label>Event Name:    
            <input type="text" 
                  name="name" 
                  value={name} 
                  placeholder='Event' 
                  onChange={(e)=>setName(e.target.value)}
                  style={btn}
                  size="40" 
                  required/><br></br>
                  </label><br></br>
              <label>Event Description:  
            <input type="text"
                  name="descr" 
                  value={descr} 
                  onChange={(e)=>setDescr(e.target.value)} 
                  placeholder='Description'
                  size="40"
                  style={btn} required/>
                  </label><br></br><br></br>
              <label>Event Date:  
            <input type="text"
                  name="date" 
                  value={date} 
                  onChange={(e)=>setDate(e.target.value)} 
                  placeholder='DD-MM-YYYY'
                  style={btn} required/>
                  </label>
                  <br></br><br></br>
              <label>Event Location:  
            <input type="text"
                  name="location" 
                  value={location} 
                  onChange={(e)=>setLocation(e.target.value)} 
                  placeholder='Location'
                  style={btn} required/>
                  </label>
                  <br></br><br></br>
              <button style={{
                width:"100px",
                marginLeft:"600px",
                padding:"10px",
                borderRadius:"15px",
                backgroundColor:"#888888",
                color:"white",
                cursor:"pointer"
      
              }}type="button" onClick={addUser}>Add</button>
              <ul>
        {user.map((u) => (
          <li key={u.id}>
            {u.name}{" "}
            <button onClick={() => deleteUser(u.id)}>Delete</button>
          </li>
        ))}
      </ul>

        </form>
        </div>
      
    </div>
  )
}
const btn={
  borderRadius:'15px',
  padding:'10px',
  width:'900px',
  marginLeft:'40px'
}
export default Form
