import PropTypes from 'prop-types'

const Header = ({title}) => {
  return (
   <header>
    <div className="container1">
        <div className="Homepage">
            <h1 style={{color:'#000089',
                marginTop:"150px"
                ,fontSize:"90px"
            }}>AINextGen</h1>
            <pre style={{marginTop:"-30px",
                fontSize:"15px",
                color:"white",
            }}>        A community of learners and innovators empowering the next generation in AI and technology. 
                <br></br>We connect students and professionals through workshops, events, and collaboration to turn ideas into impact.</pre>
        </div>
        </div>
   </header>
  )
}
Header.defaultProps={
    title:'Task-Tracker',
}
Header.propTypes={
    title: PropTypes.string.isRequired,
}


export default Header
