import React from 'react'
import './audio.css'
import logo from '../../assets/Playbeat.png'
import { Link } from 'react-router-dom'
import slidee from '../../assets/left_arrow.png'

const audio = () => {
  return (
    <div className='audios'>
      <div className="audio">
        <div className="home-logo">
          <div><img height={90} src={logo} alt="" /></div>
          <div className='home-title'>PalyBeat</div>
        </div>
        <div className="acters">
          <div className="acter-names">
            <h1 className='act'>Actor / Actress</h1>
          </div>
          <div className="act-img">
            <div class="container">
              <Link to='/audio/vijay'><div class="item img1"></div></Link>
              <Link to='/audio/ajith'><div class="item img2"></div></Link>
              <Link to='/audio/sk'><div class="item img3"></div></Link>
              <Link to='/audio/rajinikanth'><div class="item img4"></div></Link>
              <Link to='/audio/Samantha'><div class="item img5"></div></Link>
            </div>
          </div>
        </div>
        <div className="acters">
          <div className="acter-names">
            <h1 className='act'>Playback Singer</h1>
          </div>
          <div className="act-img">
            <div class="container">
              <Link to='/audio/Vijay_Antony'><div class="item img6"></div></Link>
              <Link to='/audio/Sriram'><div class="item img7"></div></Link>
              <Link to='/audio/Shruti_Haasan'><div class="item img8"></div></Link>
              <Link to='/audio/Simbu'><div class="item img9"></div></Link>
              <Link to='/audio/Dhanush'><div class="item img0"></div></Link>
            </div>
          </div>
        </div>
        <div className="acters">
          <div className="acter-names">
            <h1 className='act'>Music Director</h1>
          </div>
          <div className="act-img">
            <div class="container">
              <Link to='/audio/aniruth'><div class="item img11"></div></Link>
              <Link to='/audio/ar_rahman'><div class="item img22"></div></Link>
              <Link to='/audio/gv_prakash'><div class="item img33"></div></Link>
              <Link to='/audio/u1'><div class="item img44"></div></Link>
              <Link to='/audio/adhi'><div class="item img55"></div></Link>
            </div>
          </div>
        </div>
        <div className="acters">
          <div className="acter-names">
            <h1 className='act'>Lyricist</h1>
          </div>
          <div className="act-img">
            <div class="container">
              <Link to='/audio/vairamuthu'><div class="item img66"></div></Link>
              <Link to='/audio/vaali'><div class="item img77"></div></Link>
              <Link to='/audio/sp'><div class="item img88"></div></Link>
              <Link to='/audio/na_muthukumar'><div class="item img99"></div></Link>
              <Link to='/audio/ilaiyaraja
              '><div class="item img00"></div></Link>
            </div>
          </div>
        </div>
        <div className="slied_Ido">
         <Link to="/home" ><img  height={10} src={slidee} alt="" /></Link>
        </div>
      </div>
    </div>
  )
}

export default audio
