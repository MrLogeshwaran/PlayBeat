import React from 'react'
import './SP.css'
import logoInfo from '../../assets/Playbeat.png'
import spb from '../../assets/image/SP.jpg'
import music1 from '../../assets/audio/SPB/Antha-Nilavathan-MassTamilan.io.mp3'
import music2 from '../../assets/audio/SPB/Hello-Doctor.mp3'
import music3 from '../../assets/audio/SPB/Kalluri-Salai.mp3'
import music4 from '../../assets/audio/SPB/Mustafa-Mustafa.mp3'
import music5 from '../../assets/audio/SPB/Oh-Vennila.mp3'
import slide from '../../assets/left_arrow.png'
import { Link } from 'react-router-dom'

const SP = () => {
  return (
    <div className='vijayBG'>
      <div className="VijayInfos">
        <div className="logoInfo">
          <img height={70} src={logoInfo} alt="" />
          <h1>PlayBeat</h1>
        </div>
        <div className="infos">
          <div className="info">
            <img className='act_Side' height={200} src={spb} alt="" />
          </div>
          <div className="info">
          <p className='vijay_Para'>SPB, or S. P. Balasubrahmanyam, was a legendary Indian playback singer, music director, actor, and producer known for recording over 40,000 songs in 16 Indian languages, including Telugu, Tamil, Kannada, Hindi, and Malayalam. A recipient of the Padma Shri and Padma Bhushan honors, he held a Guinness World Record for the highest number of songs recorded by a singer and was recognized for his prolific body of work and unique voice. He passed away in 2020 from post-COVID complications in Chennai.</p>
          </div>
        </div>
        <div className="vijay_Audio">
        <table className='tables'>
          <tr>
            <td><label htmlFor="">Antha-Nilavathan-MassTamilan.io</label></td>
            <td><audio className='' controls src={music1}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Hello-Doctor</label></td>
            <td><audio className='' controls src={music2}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Kalluri-Salai</label></td>
            <td><audio className='' controls src={music3}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Mustafa-Mustafa</label></td>
            <td><audio className='' controls src={music4}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Oh-Vennila</label></td>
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

export default SP
