import React from 'react'
import './Adhi.css'
import logoInfo from '../../assets/Playbeat.png'
import hiphop from '../../assets/image/hiphop.jpg'
import music1 from '../../assets/audio/Adhi/Adiye-Sakkarakatti-MassTamilan.com.mp3'
import music2 from '../../assets/audio/Adhi/Breakup-Song-MassTamilan.io.mp3'
import music3 from '../../assets/audio/Adhi/Enna-Nadanthalum-MassTamilan.com.mp3'
import music4 from '../../assets/audio/Adhi/Single-Pasanga-MassTamilan.org.mp3'
import music5 from '../../assets/audio/Adhi/Vaadi-Nee-Vaadi-MassTamilan.com.mp3'
import slide from '../../assets/left_arrow.png'
import { Link } from 'react-router-dom'

const Adhi = () => {
  return (
    <div className='vijayBG'>
      <div className="VijayInfos">
        <div className="logoInfo">
          <img height={70} src={logoInfo} alt="" />
          <h1>PlayBeat</h1>
        </div>
        <div className="infos">
          <div className="info">
            <img className='act_Side' height={200} src={hiphop} alt="" />
          </div>
          <div className="info">
          <p className='vijay_Para'>Hiphop Adhi is a multi-talented Indian music director, rapper, lyricist, playback singer, and actor, best known for his work in Tamil cinema. He rose to fame as part of the musical duo Hiphop Tamizha, which he co-founded, pioneering the Tamil hip-hop genre. Born as Adhithya Ramachandran Venkatapathy, he began his journey by uploading independent music online, with tracks like "Club le Mabbu le" going viral and gaining massive popularity among youth. His official film debut as a composer was in the movie Aambala, which marked the beginning of a successful career in the film industry. Adhi is known for infusing Tamil culture and pride into his lyrics, mixing modern beats with local flavor. As an actor, he made his debut in Meesaya Murukku, a semi-autobiographical film that he also directed and composed music for. His other acting ventures like Natpe Thunai, Naan Sirithal, and Sivakumarin Sabadham were well-received for their youth appeal and social messages. Adhi’s style resonates with younger audiences due to his relatable lyrics and catchy tunes. He is also admired for promoting Tamil language and identity through his music and public appearances. His independent albums and film soundtracks often top music charts and have a strong fan following. Despite entering the industry without a film background, his hard work and passion have earned him a unique place in Kollywood. Adhi continues to evolve as a creator, balancing commercial success with cultural expression.</p>
          </div>
        </div>
        <div className="vijay_Audio">
        <table className='tables'>
          <tr>
            <td><label htmlFor="">Sakkarakatti</label></td>
            <td><audio className='' controls src={music1}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Breakup-Song</label></td>
            <td><audio className='' controls src={music2}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Enna-Nadanthalum</label></td>
            <td><audio className='' controls src={music3}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Single-Pasanga</label></td>
            <td><audio className='' controls src={music4}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Vaadi-Nee-Vaadi</label></td>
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

export default Adhi
