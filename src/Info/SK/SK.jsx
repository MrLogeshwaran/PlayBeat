import React from 'react'
import './SK.css'
import logoInfo from '../../assets/Playbeat.png'
import SKs from '../../assets/image/SK.jpg'
import music1 from '../../assets/audio/SK/Bae-MassTamilan.dev.mp3'
import music2 from '../../assets/audio/SK/Chellamma-MassTamilan.fm.mp3'
import music3 from '../../assets/audio/SK/Ethir-Neechal.mp3'
import music4 from '../../assets/audio/SK/Senjitaley.mp3'
import music5 from '../../assets/audio/SK/Sirikkadhey.mp3'
import slide from '../../assets/left_arrow.png'
import { Link } from 'react-router-dom'

const SK = () => {
  return (
     <div className='vijayBG'>
      <div className="VijayInfos">
        <div className="logoInfo">
          <img height={70} src={logoInfo} alt="" />
          <h1>PlayBeat</h1>
        </div>
        <div className="infos">
          <div className="info">
            <img className='act_Side' height={200} src={SKs} alt="" />
          </div>
          <div className="info">
          <p className='vijay_Para'>Sivakarthikeyan is a prominent actor, producer, singer, and television presenter in the Tamil film industry. Born on February 17, 1985, in Singampunari, Tamil Nadu, he started his career as a stand-up comedian and gained popularity through television shows on Vijay TV, such as *Kalakka Povathu Yaaru* and *Athu Ithu Ethu*. His charm and humor quickly made him a household name. He made his film debut in 2012 with *Marina* and gained recognition with films like *Ethir Neechal* and *Varuthapadatha Valibar Sangam*. His success continued with box office hits such as *Remo*, *Doctor*, *Don*, and *Maaveeran*. Sivakarthikeyan is known for his comic timing, emotional performances, and ability to connect with family audiences. He has sung several songs and written lyrics for films, showcasing his multi-talented nature. In 2018, he launched his own production house, Sivakarthikeyan Productions, to support emerging talent. His film *Don* and war biopic *Amaran* were critical and commercial successes. He has received multiple awards, including the prestigious Kalaimamani. Beyond cinema, he is admired for his humility and charitable work. Sivakarthikeyan often supports fellow artists and contributes to social causes. His rise from TV anchor to leading actor is inspiring. Fans admire his grounded nature and hardworking attitude. With several exciting films lined up, he continues to be a strong force in Tamil cinema.</p>
          </div>
        </div>
        <div className="vijay_Audio">
        <table className='tables'>
          <tr>
            <td><label htmlFor="">Bae-MassTamilan</label></td>
            <td><audio className='' controls src={music1}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Chellamma</label></td>
            <td><audio className='' controls src={music2}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Ethir-Neechal</label></td>
            <td><audio className='' controls src={music3}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Senjitaley</label></td>
            <td><audio className='' controls src={music4}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Sirikkadhey</label></td>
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

export default SK
