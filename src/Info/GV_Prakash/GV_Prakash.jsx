import React from 'react'
import './GV_Prakash.css'
import logoInfo from '../../assets/Playbeat.png'
import GVs from '../../assets/image/GV.jpg'
import music1 from '../../assets/audio/G_V_Prakash/Adiye-MassTamilan.fm.mp3'
import music2 from '../../assets/audio/G_V_Prakash/Eena-Meena-Teeka.mp3'
import music3 from '../../assets/audio/G_V_Prakash/Hey Minnale.mp3'
import music4 from '../../assets/audio/G_V_Prakash/Pookal Pookum.mp3'
import music5 from '../../assets/audio/G_V_Prakash/Yathe-Yathe.mp3'
import slide from '../../assets/left_arrow.png'
import { Link } from 'react-router-dom'

const GV_Prakash = () => {
  return (
    <div className='vijayBG'>
      <div className="VijayInfos">
        <div className="logoInfo">
          <img height={70} src={logoInfo} alt="" />
          <h1>PlayBeat</h1>
        </div>
        <div className="infos">
          <div className="info">
            <img className='act_Side' height={200} src={GVs} alt="" />
          </div>
          <div className="info">
          <p className='vijay_Para'>G.V. Prakash Kumar is a talented Indian music composer, playback singer, actor, and producer who primarily works in Tamil cinema. Born on June 13, 1987, in Chennai, he is the nephew of legendary composer A.R. Rahman. He started his career in music at a young age and gained recognition with his debut as a composer in the film Veyil, which received critical acclaim. His breakthrough came with the film Aadukalam, which featured chart-topping songs and won national recognition. G.V. Prakash is known for his catchy tunes, youthful energy, and ability to mix folk, classical, and contemporary styles effortlessly. Apart from composing, he has lent his voice to many hit songs and is admired for his unique vocal texture. Expanding his talent beyond music, he made his acting debut with the film Darling and later starred in several successful movies like Trisha Illana Nayanthara, Naachiyaar, and Ayngaran. He has carved a distinct identity in both music and acting, gaining a loyal fan following. G.V. Prakash is appreciated for taking up socially relevant scripts and portraying intense characters with depth. He has also produced films under his home banner, showing his interest in nurturing new content. Despite juggling multiple roles in the industry, he continues to deliver fresh and engaging work. His passion, versatility, and youthful appeal make him one of the most dynamic personalities in Tamil cinema today.</p>
          </div>
        </div>
        <div className="vijay_Audio">
        <table className='tables'>
          <tr>
            <td><label htmlFor="">Adiye</label></td>
            <td><audio className='' controls src={music1}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Eena-Meena-Teeka</label></td>
            <td><audio className='' controls src={music2}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Hey Minnale</label></td>
            <td><audio className='' controls src={music3}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Pookal Pookum</label></td>
            <td><audio className='' controls src={music4}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Yathe-Yathe</label></td>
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

export default GV_Prakash
