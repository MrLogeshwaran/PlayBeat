import React from 'react'
import './AR.css'
import logoInfo from '../../assets/Playbeat.png'
import ARs from '../../assets/image/AR.jpg'
import music1 from '../../assets/audio/AR/Azhagiye.mp3'
import music2 from '../../assets/audio/AR/Munbe Vaa.mp3'
import music3 from '../../assets/audio/AR/Muzumathi-MassTamilan.dev.mp3'
import music4 from '../../assets/audio/AR/Snehidhane.mp3'
import music5 from '../../assets/audio/AR/Vaseegara.mp3'
import slide from '../../assets/left_arrow.png'
import { Link } from 'react-router-dom'

const AR = () => {
  return (
   <div className='vijayBG'>
      <div className="VijayInfos">
        <div className="logoInfo">
          <img height={70} src={logoInfo} alt="" />
          <h1>PlayBeat</h1>
        </div>
        <div className="infos">
          <div className="info">
            <img className='act_Side' height={200} src={ARs} alt="" />
          </div>
          <div className="info">
          <p className='vijay_Para'>A.R. Rahman is one of the most iconic and respected music composers in the world, known for his soul-stirring melodies and groundbreaking fusion of Indian and Western music. Born on January 6, 1967, in Chennai as A.S. Dileep Kumar, he converted to Islam and took the name Allah Rakha Rahman. He began his career composing jingles for advertisements before making a stunning debut with the film Roja in 1992, which earned him national fame. Rahman’s unique sound, combining classical Indian instruments with electronic music and global influences, brought a new dimension to Indian film music. He has composed for numerous hit films in multiple languages, including Tamil, Hindi, Telugu, and English. Some of his most celebrated works include soundtracks for Bombay, Dil Se, Lagaan, Swades, Rockstar, and OK Kanmani. His international success peaked with the Oscar-winning score for the film Slumdog Millionaire, where he won two Academy Awards. Rahman is also a skilled singer, music producer, and philanthropist, and he runs his own music school in Chennai. His contributions to music have earned him the title “Mozart of Madras” and numerous national and international honors. He is known for his spiritual nature, humility, and constant innovation. Rahman's music continues to inspire millions across the world and has left an everlasting mark on the global music scene. His ability to blend emotion with technology makes him a timeless musical genius.</p>
          </div>
        </div>
        <div className="vijay_Audio">
        <table className='tables'>
          <tr>
            <td><label htmlFor="">Azhagiye</label></td>
            <td><audio className='' controls src={music1}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Munbe Vaa</label></td>
            <td><audio className='' controls src={music2}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Muzumathi</label></td>
            <td><audio className='' controls src={music3}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Snehidhane</label></td>
            <td><audio className='' controls src={music4}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Vaseegara</label></td>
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

export default AR
