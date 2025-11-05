import React from 'react'
import './otp.css'
import logo from '../../assets/Playbeatlogo.png'
import { Link } from 'react-router-dom'

const otp = () => {
  return (
    <div className='Login-page'>
      <div className="login-p">
        <div className="from-containerr">
          <div className='log'>
            <div><img height={60}src={logo} alt="" /></div>
            <div className='title-nam'>PlayBeat</div>
          </div>
          <p className='titles'>OTP verifiation</p>
          {/* <form className="fromm" onSubmit={handleSumit}> */}
          <form className="fromm" >

            <div className="input-grouppp">
              <label htmlFor="email">Enter your OTP</label>
              {/* <input type="email" name='email' id='email' placeholder='' onChange={(e) => setEmail(e.target.value)} /> */}
              <input type="email" name='email' id='email' placeholder='' />
            </div>

            {/* <div className="input-groupp">
              <label htmlFor="password">Password</label> */}
              {/* <input type="password" name='password' id='password' placeholder='' onChange={(e) => setPassword(e.target.value)} /> */}
              {/* <input type="password" name='password' id='password' placeholder=''  />
              <div className="forgott">
                <a href="#">Forgot Password ?</a>
              </div>
            </div> */}
            <button className='Login'>
              <Link to='#' className='kup'>Verify</Link>
              </button>
          </form>
          {/* <div className="social-messagee">
            <div className="linee"></div>
            <p className="messagee">Login with social accounts</p>
            <div className="linee"></div>
          </div> */}
          <p className="sing">Back to 
            <Link to='/login'> login</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default otp
