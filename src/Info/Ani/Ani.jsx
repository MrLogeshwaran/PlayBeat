import React from 'react'
import './Ani.css'
import logoInfo from '../../assets/Playbeat.png'
import Anis from '../../assets/image/Ani.jpg'
import music1 from '../../assets/audio/Ani/Hukum---Thalaivar-Alappara-MassTamilan.dev.mp3'
import music2 from '../../assets/audio/Ani/Kaavaalaa-MassTamilan.dev.mp3'
import music3 from '../../assets/audio/Ani/Kanave-Kanave-MassTamilan.com.mp3'
import music4 from '../../assets/audio/Ani/Vaathi-Coming-MassTamilan.io.mp3'
import music5 from '../../assets/audio/Ani/Why This Kolaveri Di (The Soup of Love).mp3'
import slide from '../../assets/left_arrow.png'
import { Link } from 'react-router-dom'

const Ani = () => {
  return (
    <div className='vijayBG'>
      <div className="VijayInfos">
        <div className="logoInfo">
          <img height={70} src={logoInfo} alt="" />
          <h1>PlayBeat</h1>
        </div>
        <div className="infos">
          <div className="info">
            <img className='act_Side' height={200} src={Anis} alt="" />
          </div>
          <div className="info">
          <p className='vijay_Para'>Anirudh Ravichander is one of the most popular and influential music composers and playback singers in Indian cinema, especially known for his work in Tamil films. Born on October 16, 1990, in Chennai, he is the son of actor Ravi Raghavendra and the nephew of superstar Rajinikanth. He rose to instant fame with his debut composition "Why This Kolaveri Di" from the film 3, which became a global sensation and marked a new wave in Indian film music. Anirudh is known for his fresh sound, blending Indian classical elements with modern genres like EDM, pop, hip-hop, and rock. His ability to connect with youth and create chartbusters has made him a go-to composer in the industry. Some of his biggest hits include music from films like Vedalam, Thanga Magan, Master, Doctor, Vikram, and Jailer. He has also composed for Telugu and Hindi films, expanding his reach across India. Anirudh is not just a composer but also a talented singer, lending his energetic and emotional vocals to many of his own songs. His background in Western classical piano and Carnatic music gives his compositions both structure and soul. Despite his young age, he has worked with almost all top stars including Vijay, Rajinikanth, Kamal Haasan, and Shah Rukh Khan. His fanbase continues to grow with each release, making him a trendsetter in Indian film music. Known for his dedication, innovation, and stage presence, Anirudh has redefined the sound of modern South Indian cinema.</p>
          </div>
        </div>
        <div className="vijay_Audio">
        <table className='tables'>
          <tr>
            <td><label htmlFor="">Hukum---Thalaivar-Alappara</label></td>
            <td><audio className='' controls src={music1}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Kaavaalaa</label></td>
            <td><audio className='' controls src={music2}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Kanave-Kanave</label></td>
            <td><audio className='' controls src={music3}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Vaathi-Coming</label></td>
            <td><audio className='' controls src={music4}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Why This Kolaveri Di</label></td>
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

export default Ani
