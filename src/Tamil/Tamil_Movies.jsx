import React from 'react'
import './Tamil_Movies.css'
import loki from '../assets/Playbeat.png'
import { Link } from 'react-router-dom'
import iconss from '../assets/left_arrow.png'

const Tamil_Movies = () => {
  return (
    <div className='Tamil_back'>
      <div>
      <div className="tamils">
        <div><img height={90} src={loki} alt="" /></div>
        <div className='tamil_title'>PlayBeat</div>
      </div>
        <div className="acters">
          <div className="acter-names">
            <h1 className='actt'>Actor / Actress</h1>
          </div>
          <div className="act-img">
            <div class="containerr">
              <Link to='#'><div class="item immg1"></div></Link>
              <Link to='/tamil/chiyan'><div class="item immg2"></div></Link>
              <Link to='#'><div class="item immg3"></div></Link>
              <Link to='#'><div class="item immg4"></div></Link>
              <Link to='#'><div class="item immg5"></div></Link>
            </div>
          </div>
        </div>
                <div className="acters">
          <div className="acter-names">
            <h1 className='act'>Directors</h1>
          </div>
          <div className="act-img">
            <div class="container">
              <Link to='#'><div class="item immg11"></div></Link>
              <Link to='/tamil/atlee'><div class="item immg22"></div></Link>
              <Link to='#'><div class="item immg33"></div></Link>
              <Link to='#'><div class="item immg44"></div></Link>
              <Link to='#'><div class="item immg55"></div></Link>
            </div>
          </div>
        </div>
                <div className="acters">
          <div className="acter-names">
            <h1 className='act'>Genre</h1>
          </div>
          <div className="act-img">
            <div class="container">
              <div className='Horror'>
                <Link to='#'><div class="item immg66"></div></Link>
                <div>Horror</div>
              </div>
              <div className='Action'>
                <Link to='#'><div class="item immg77"></div></Link>
                <div>Action</div>
              </div>
              <div className='Romance'>
                <Link to='#'><div class="item immg88"></div></Link>
                <div>Romance</div>
              </div>
              <div className='Comedy'>
                <Link to='/tamil/comedy'><div class="item immg99"></div></Link>
                <div>Comedy</div>
              </div>
              <div className='science_fiction'>
                <Link to='#'><div class="item immg00"></div></Link>
                <div>Science Fiction</div>
              </div>
            </div>
          </div>
        </div>
        <div className="slied_Icon">
          <Link to="/video" ><img  height={10} src={iconss} alt="" /></Link>
        </div>
      </div>
    </div>
  )
}

export default Tamil_Movies
