import React from 'react'
import './English_movies.css'
import loki from '../assets/Playbeat.png'
import { Link } from 'react-router-dom'
import iconss from '../assets/left_arrow.png'

const English_movies = () => {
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
                  <Link to='#'><div class="item iimg1"></div></Link>
                  <Link to='#'><div class="item iimg2"></div></Link>
                  <Link to='#'><div class="item iimg3"></div></Link>
                  <Link to='#'><div class="item iimg4"></div></Link>
                  <Link to='/english/RDJ'><div class="item iimg5"></div></Link>
                </div>
              </div>
            </div>
                    <div className="acters">
              <div className="acter-names">
                <h1 className='act'>Directors</h1>
              </div>
              <div className="act-img">
                <div class="container">
                  <Link to='/english/christopher_nolan'><div class="item iimg11"></div></Link>
                  <Link to='#'><div class="item iimg22"></div></Link>
                  <Link to='#'><div class="item iimg33"></div></Link>
                  <Link to='#'><div class="item iimg44"></div></Link>
                  <Link to='#'><div class="item iimg55"></div></Link>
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
                    <Link to='#'><div class="item iimg66"></div></Link>
                    <div>Horror</div>
                  </div>
                  <div className='Action'>
                    <Link to='#'><div class="item iimg77"></div></Link>
                    <div>Action</div>
                  </div>
                  <div className='Romance'>
                    <Link to='/english/romance'><div class="item iimg88"></div></Link>
                    <div>Romance</div>
                  </div>
                  <div className='Comedy'>
                    <Link to='#'><div class="item iimg99"></div></Link>
                    <div>Comedy</div>
                  </div>
                  <div className='science_fiction'>
                    <Link to='#'><div class="item iimg00"></div></Link>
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

export default English_movies
