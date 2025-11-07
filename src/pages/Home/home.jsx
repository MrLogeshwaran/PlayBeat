import React from 'react'
import './home.css'
import logo from '../../assets/Playbeatlogo.png'
import { Link } from 'react-router-dom'

const home = () => {
  return (
    <div className='Home'>
      <div className="homes">
        <div className="home-logo">
        <div><img height={70} src={logo} alt="" /></div>
        <div className='home-title'>PalyBeat.</div>
        </div>
      </div>
      <div className="center">
       <Link to='/audio'><div className='adutos'></div></Link> 
        <Link to='/video'><div className='videos'></div></Link>
      </div>
      
    </div>
  )
}

export default home
