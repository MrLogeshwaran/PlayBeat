import React from 'react'
import './Sriram.css'
import logoInfo from '../../assets/Playbeat.png'
import srirams from '../../assets/image/sriram.jpg'
import music1 from '../../assets/audio/Sriram/Ennodu-Nee-Irundhal.mp3'
import music2 from '../../assets/audio/Sriram/Kadhaippoma-MassTamilan.io.mp3'
import music3 from '../../assets/audio/Sriram/Mudhal-Nee-Mudivum-Nee-Title-Track-MassTamilan.io.mp3'
import music4 from '../../assets/audio/Sriram/Thaarame-Thaarame-MassTamilan.io.mp3'
import music5 from '../../assets/audio/Sriram/Yean-Ennai-Pirindhaai-MassTamilan.org.mp3'
import slide from '../../assets/left_arrow.png'
import { Link } from 'react-router-dom'

const Sriram = () => {
  return (
    <div className='vijayBG'>
      <div className="VijayInfos">
        <div className="logoInfo">
          <img height={70} src={logoInfo} alt="" />
          <h1>PlayBeat</h1>
        </div>
        <div className="infos">
          <div className="info">
            <img className='act_Side' height={200} src={srirams} alt="" />
          </div>
          <div className="info">
          <p className='vijay_Para'>Sid Sriram is a renowned Indian-American playback singer, Carnatic vocalist, music producer, and songwriter known for his unique blend of classical and contemporary styles. Born on May 19, 1990, in Chennai and raised in California, he began learning Carnatic music at the age of three under his mother, Latha Sriram. Growing up, he was equally influenced by R\&B, soul, and gospel music, which shaped his distinctive sound. He studied music production and engineering at the prestigious Berklee College of Music. Sid gained widespread recognition with his debut song "Adiye" in the Tamil film *Kadal*, composed by A. R. Rahman. Since then, he has delivered numerous chart-topping hits in Tamil, Telugu, and other South Indian languages, including “Ennodu Nee Irundhaal,” “Thalli Pogathey,” “Samajavaragamana,” and “Srivalli.” His voice is known for its emotional depth and ability to move listeners with raw, soulful expression. Sid’s music often combines intricate Carnatic ornamentation with modern rhythm and texture. He has received several Filmfare Awards and is one of the most sought-after singers in Indian cinema. In addition to film songs, he has released independent English albums like *Entropy* and *Sidharth*, which showcase his genre-blending artistry. His global performances, including at NPR’s Tiny Desk and Coachella, reflect his growing international reach. Despite fame, he remains grounded and sees music as a spiritual experience. Sid Sriram continues to break boundaries, inspiring millions with his authentic voice and cross-cultural musical vision.</p>
          </div>
        </div>
        <div className="vijay_Audio">
        <table className='tables'>
          <tr>
            <td><label htmlFor="">Ennodu-Nee-Irundhal</label></td>
            <td><audio className='' controls src={music5}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Kadhaippoma</label></td>
            <td><audio className='' controls src={music2}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Mudhal-Nee-Mudivum-Nee-Title-Track</label></td>
            <td><audio className='' controls src={music3}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Thaarame-Thaarame</label></td>
            <td><audio className='' controls src={music4}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Yean-Ennai-Pirindhaai</label></td>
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

export default Sriram
