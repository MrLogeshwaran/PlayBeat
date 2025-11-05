import React from 'react'
import './UOne.css'
import logoInfo from '../../assets/Playbeat.png'
import u1 from '../../assets/image/u1.jpg'
import music1 from '../../assets/audio/U1/En-Kadhal-Solla.mp3'
import music2 from '../../assets/audio/U1/Ennai-Vittu-MassTamilan.dev.mp3'
import music3 from '../../assets/audio/U1/Loosu-Penne-MassTamilan.org.mp3'
import music4 from '../../assets/audio/U1/Oru Naalil - It All Comes Down To This!.mp3'
import music5 from '../../assets/audio/U1/Saachitale-MassTamilan.dev.mp3'
import slide from '../../assets/left_arrow.png'
import { Link } from 'react-router-dom'

const UOne = () => {
  return (
    <div className='vijayBG'>
      <div className="VijayInfos">
        <div className="logoInfo">
          <img height={70} src={logoInfo} alt="" />
          <h1>PlayBeat</h1>
        </div>
        <div className="infos">
          <div className="info">
            <img className='act_Side' height={200} src={u1} alt="" />
          </div>
          <div className="info">
          <p className='vijay_Para'>Yuvan Shankar Raja is a renowned Indian music composer, playback singer, and songwriter, widely celebrated for his work in Tamil cinema. Born on August 31, 1979, in Chennai, he is the son of legendary composer Ilaiyaraaja and the youngest composer to have scored music for films in the South Indian industry. He made his debut at the age of 16 with the film Aravindhan and quickly rose to fame with his fresh, youthful sound. Yuvan is known for blending western musical elements like hip-hop, R\&B, and electronic music with traditional Indian melodies, creating a unique and trendsetting style. His background scores and emotional ballads have earned him a strong fan base among young audiences. Some of his most iconic works include films like 7G Rainbow Colony, Manmadhan, Pudhupettai, Billa, and Paruthiveeran. He is often praised for his soulful melodies, innovative arrangements, and strong collaborations with directors like Selvaraghavan and Venkat Prabhu. Apart from composing, Yuvan has also sung many of his own songs and has delivered several chartbusters with his distinctive voice. Despite being part of a musical dynasty, he has carved his own path and identity in the industry. His music often reflects deep emotions, introspection, and urban energy, making him a favorite among both critics and fans. Yuvan's live performances and background scores have a cult following, and he is credited with changing the soundscape of modern Tamil music. His dedication, creativity, and evolution over the years make him a vital force in Indian film music.</p>
          </div>
        </div>
        <div className="vijay_Audio">
        <table className='tables'>
          <tr>
            <td><label htmlFor="">En-Kadhal-Solla</label></td>
            <td><audio className='' controls src={music1}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Ennai-Vittu</label></td>
            <td><audio className='' controls src={music2}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Loosu-Penne</label></td>
            <td><audio className='' controls src={music3}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Oru Naalil - It All Comes Down To This!</label></td>
            <td><audio className='' controls src={music4}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Saachitale</label></td>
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

export default UOne
