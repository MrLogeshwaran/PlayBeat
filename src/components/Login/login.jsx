import React, { useState } from 'react'
import './login.css'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import logo from '../../assets/Playbeatlogo.png'



const login = ({onLogin}) => {
     const [username, setUsername] = useState("");
     const [password, setPassword] = useState("");

     const validUser = { username: "admin", password: "1234" };

     const handleSumbit = (e) => {
      e.preventDefault();
      if(username === validUser.username && password === validUser.password)
      {
        onLogin(username);
      } else {
        alert("Invalid username or password!")
      }
     };

  return (
    <div className='Login-page'>
      <div className="login-p">
        <div className="from-containerr">
          <div className='log'>
            <div><img height={60}src={logo} alt="" /></div>
            <div className='title-nam'>PlayBeat</div>
          </div>
          <p className='titles'>Login</p>         
          <form onSubmit={handleSumbit} className="fromm" >
            <div className="input-groupp">
              <label htmlFor="username">Username</label>
              <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required />
            </div>
            <div className="input-groupp">
              <label htmlFor="password">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              <div className="forgott">
                <Link to='/otp'>Forgot Password ?</Link>
              </div>
              <p id='error'></p>
            </div>
            <button type='submit' className='Login'>
              Login
              </button>
          </form>
          <div className="social-messagee">
            <div className="linee"></div>
            <p className="messagee">OR</p>
            <div className="linee"></div>
          </div>
          <p className="sing">Don't have an account?
            <Link to='/signup'> Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default login

