import React from 'react'
import './VijayAntony.css'
import logoInfo from '../../assets/Playbeat.png'
import vijay from '../../assets/image/vijay-.jpg'
import music1 from '../../assets/audio/VijayAntony/Aathichudi-Bit.mp3'
import music2 from '../../assets/audio/VijayAntony/Dailamo-Dailamo.mp3'
import music3 from '../../assets/audio/VijayAntony/Mascara-Pottu.mp3'
import music4 from '../../assets/audio/VijayAntony/Naakka Mukka.mp3'
import music5 from '../../assets/audio/VijayAntony/Ussumu-Laresay.mp3'
import slide from '../../assets/left_arrow.png'
import { Link } from 'react-router-dom'

const VijayAntony = () => {
  return (
    <div className='vijayBG'>
      <div className="VijayInfos">
        <div className="logoInfo">
          <img height={70} src={logoInfo} alt="" />
          <h1>PlayBeat</h1>
        </div>
        <div className="infos">
          <div className="info">
            <img className='act_Side' height={200} src={vijay} alt="" />
          </div>
          <div className="info">
          <p className='vijay_Para'>Vijay Antony is a multi-talented artist in the Tamil film industry, known for his work as a music composer, playback singer, actor, producer, editor, and lyricist. Born on July 24, 1975, in Nagercoil, Tamil Nadu, he faced personal struggles early in life, including the loss of his father at a young age. He began his career as a sound engineer and gradually moved into music composition. His breakout moment came with the energetic song "Naaka Mukka," which became a massive hit and earned him national recognition. In 2012, he made his acting debut with the film *Naan*, where he played a dark and intense role that won audience attention. He continued to star in films like *Salim*, *Pichaikkaran*, *Yaman*, *Saithan*, and *Kolaigaran*, many of which he also composed music for. *Pichaikkaran* became a blockbuster, especially appreciated for its emotional depth and social message. Vijay Antony is known for choosing unconventional and challenging scripts that often explore psychological and social themes. He owns a production company called Vijay Antony Film Corporation and is deeply involved in all aspects of his films, including editing. In recent years, he has worked on movies like *Romeo* and *Maargan*, expanding his storytelling style and screen presence. Despite professional success, he has been open about facing financial hurdles and continues to work hard to balance quality filmmaking with commercial viability. His journey from behind the soundboard to the forefront of Tamil cinema is both inspiring and unique. Vijay Antony remains a symbol of perseverance, creativity, and quiet determination in the film industry.</p>
          </div>
        </div>
        <div className="vijay_Audio">
        <table className='tables'>
          <tr>
            <td><label htmlFor="">Aathichudi-Bit</label></td>
            <td><audio className='' controls src={music5}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Dailamo-Dailamo</label></td>
            <td><audio className='' controls src={music2}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Mascara-Pottu</label></td>
            <td><audio className='' controls src={music3}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Naakka Mukka</label></td>
            <td><audio className='' controls src={music4}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Ussumu-Laresay</label></td>
            <td><audio className='' controls src={music1}></audio></td>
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

export default VijayAntony
