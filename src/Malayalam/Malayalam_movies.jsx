import React from 'react'
import './Malayalam_movies.css'
import loki from '../assets/Playbeat.png'
import { Link } from 'react-router-dom'
import iconss from '../assets/left_arrow.png'

const Malayalam = () => {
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
              <Link to='#'><div class="item iim1"></div></Link>
              <Link to='#'><div class="item iim2"></div></Link>
              <Link to='/malayalam/fahadh_fassil'><div class="item iim3"></div></Link>
              <Link to='#'><div class="item iim4"></div></Link>
              <Link to='#'><div class="item iim5"></div></Link>
            </div>
          </div>
        </div>
                <div className="acters">
          <div className="acter-names">
            <h1 className='act'>Directors</h1>
          </div>
          <div className="act-img">
            <div class="container">
              <Link to='/malayalam/basil_joseph'><div class="item iim11"></div></Link>
              <Link to='#'><div class="item iim22"></div></Link>
              {/* https://celebrityborns.com/admin/assets/images/people/khalid_rahman_390.jpg */}
              <Link to='#'><div class="item iim33"></div></Link>
              {/* https://images.filmibeat.com/webp/img/popcorn/profile_photos/gireeshad-20240227173437-43979.jpg */}
              <Link to='#'><div class="item iim44"></div></Link>
              {/* https://www.m9.news/wp-content/uploads/2025/01/director-chidambaram.jpg */}
              <Link to='#'><div class="item iim55"></div></Link>
              {/* https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTz_6BJhIMKMeiztj_Ouy-o13-Z5eoNhanC7g&s */}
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
                <Link to='/malayalam/horror'><div class="item iim66"></div></Link>
                {/* https://static.toiimg.com/photo/102820189.cms */}
                <div>Horror</div>
              </div>
              <div className='Action'>
                <Link to='#'><div class="item iim77"></div></Link>
                <div>Action</div>
              </div>
              <div className='Romance'>
                <Link to='#'><div class="item iim88"></div></Link>
                <div>Romance</div>
              </div>
              <div className='Comedy'>
                <Link to='#'><div class="item iim99"></div></Link>
                <div>Comedy</div>
              </div>
              <div className='science_fiction'>
                <Link to='#'><div class="item iim00"></div></Link>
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

export default Malayalam
