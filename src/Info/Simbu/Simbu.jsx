import React from 'react'
import './Simbu.css'
import logoInfo from '../../assets/Playbeat.png'
import simbus from '../../assets/image/simbu.jpg'
import music1 from '../../assets/audio/Simbu/Alai Adikkuthu.mp3'
import music2 from '../../assets/audio/Simbu/En Ragasiya Kanavugal.mp3'
import music3 from '../../assets/audio/Simbu/Nee Oru Desam.mp3'
import music4 from '../../assets/audio/Simbu/Paiyya Paiyya.mp3'
import music5 from '../../assets/audio/Simbu/Solakkaattu Bommai.mp3'
import slide from '../../assets/left_arrow.png'
import { Link } from 'react-router-dom'

const Simbu = () => {
  return (
    <div className='vijayBG'>
      <div className="VijayInfos">
        <div className="logoInfo">
          <img height={70} src={logoInfo} alt="" />
          <h1>PlayBeat</h1>
        </div>
        <div className="infos">
          <div className="info">
            <img className='act_Side' height={200} src={simbus} alt="" />
          </div>
          <div className="info">
          <p className='vijay_Para'>Simbu, or Silambarasan T. R., is an Indian actor, director, singer, and producer in the Tamil film industry. He started his career as a child actor in films by his father, T. Rajendar, making his lead debut in Kadhal Azhivathillai (2002). Simbu is known for hits like Manmadhan (2004) and Maanadu (2021), and has also recently ventured into film production.  </p>
          </div>
        </div>
        <div className="vijay_Audio">
        <table className='tables'>
          <tr>
            <td><label htmlFor="">Alai Adikkuthu</label></td>
            <td><audio className='' controls src={music1}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">En Ragasiya Kanavugal</label></td>
            <td><audio className='' controls src={music2}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Nee Oru Desam</label></td>
            <td><audio className='' controls src={music3}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Paiyya Paiyya</label></td>
            <td><audio className='' controls src={music4}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Solakkaattu Bommai</label></td>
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

export default Simbu
