
import Header from './components/Frontend/header';
import Members from './components/Frontend/alphavolunteers';
import Form from './components/Frontend/form';
import BetaVolunteers from './components/Frontend/BetaVolunteers';
import {BrowserRouter,Routes,Route,Link} from 'react-router-dom';
import { hover } from '@testing-library/user-event/dist/hover';
function App() {
  return (
    <div className="container">

      <BrowserRouter>
      <div className="header">
        <h1>AiNextGen</h1>
        <input type="text" style={{marginTop:"10px"}} placeholder="  search for events,members..." className="search"/>
      <nav>
        <Link to="/"><button style={btnStyle} className="nav-btn">Home</button></Link>
        <Link to="/signup"><button style={btnStyle} className="nav-btn" >Add Event</button></Link>
      </nav>
      </div>
      <Routes>
        <Route path="/signup" element={<Form />}/>
        <Route path="/" element={
          <>
          <Header/>
          <BetaVolunteers/>
          <Members/>
          
          </>
        }/>
      </Routes>
      </BrowserRouter>

    </div>
  );
}
const btnStyle={
  padding:"10px",
          borderRadius:"20px",
          width:"90px",
          fontWeight:"bold",
          border:"2px solid darkblue",
          backgroundColor:"transparent",
          color:"white",
          marginRight:"10px",
          cursor:"pointer"

}
export default App;
