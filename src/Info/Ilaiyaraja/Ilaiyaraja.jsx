import React from 'react'
import './Ilaiyaraja.css'
import logoInfo from '../../assets/Playbeat.png'
import ilai from '../../assets/image/ilaiyaraja.jpg'
import music1 from '../../assets/audio/ilaiyajaja/Chinna-Ponnu-Selai-MassTamilan.io.mp3'
import music2 from '../../assets/audio/ilaiyajaja/Das-Das-Chinnappadas-MassTamilan.io.mp3'
import music3 from '../../assets/audio/ilaiyajaja/Ennai-Kaanavillaiye.mp3'
import music4 from '../../assets/audio/ilaiyajaja/Indira-Sundariye-MassTamilan.io.mp3'
import music5 from '../../assets/audio/ilaiyajaja/Kadhal-Oviyam-MassTamilan.io.mp3'
import slide from '../../assets/left_arrow.png'
import { Link } from 'react-router-dom'

const Ilaiyaraja = () => {
  return (
    <div className='vijayBG'>
      <div className="VijayInfos">
        <div className="logoInfo">
          <img height={70} src={logoInfo} alt="" />
          <h1>PlayBeat</h1>
        </div>
        <div className="infos">
          <div className="info">
            <img className='act_Side' height={200} src={ilai} alt="" />
          </div>
          <div className="info">
          <p className='vijay_Para'>Born and brought up in an obscure village near Kambam in Southern Tamil Nadu, Ilayaraja became the first Asian to score a symphony for the London Philharmonic Orchestra, besides scoring over 1000 feature films in a period of 38 years. Raja, as he is popularly known and affectionately called, comes from a family of musicians. His mother, a huge repository of Tamil folk songs, seems to be a very strong influence in his music. He learned to play the harmonium, the typical musical instrument used in street performances. The team of the brothers, the eldest being Pavalar Varadharajan, a poet, worked as a group of musicians traveling across the state, accompanying theater artists. Raja picked up most of his acumen for audience tastes during this period.</p>
          </div>
        </div>
        <div className="vijay_Audio">
        <table className='tables'>
          <tr>
            <td><label htmlFor="">Chinna-Ponnu-Selai</label></td>
            <td><audio className='' controls src={music1}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Das-Das-Chinnappadas</label></td>
            <td><audio className='' controls src={music2}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Ennai-Kaanavillaiye</label></td>
            <td><audio className='' controls src={music3}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Indira-Sundariye</label></td>
            <td><audio className='' controls src={music4}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Kadhal-Oviyam</label></td>
            <td><audio className='' controls src={music5}></audio></td>
          </tr>
        </table>
        </div>
        <div className="slied_Idon">
          <Link to="/audio" ><img height={50} src={slide} alt="" /></Link>
        </div>
      </div>
    </div>
  )
}

export default Ilaiyaraja
