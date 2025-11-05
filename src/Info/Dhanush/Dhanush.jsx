import React from 'react'
import './Dhanush.css'
import logoInfo from '../../assets/Playbeat.png'
import dhanushs from '../../assets/image/dhanush.jpg'
import music1 from '../../assets/audio/dhanush/Amma Amma.mp3'
import music2 from '../../assets/audio/dhanush/Megham-Karukatha-MassTamilan.dev.mp3'
import music3 from '../../assets/audio/dhanush/Thaai-Kelavi-MassTamilan.dev.mp3'
import music4 from '../../assets/audio/dhanush/What A Karavad.mp3'
import music5 from '../../assets/audio/dhanush/Why This Kolaveri Di (The Soup of Love).mp3'
import slide from '../../assets/left_arrow.png'
import { Link } from 'react-router-dom'

const Dhanush = () => {
  return (
    <div className='vijayBG'>
      <div className="VijayInfos">
        <div className="logoInfo">
          <img height={70} src={logoInfo} alt="" />
          <h1>PlayBeat</h1>
        </div>
        <div className="infos">
          <div className="info">
            <img className='act_Side' height={200} src={dhanushs} alt="" />
          </div>
          <div className="info">
          <p className='vijay_Para'>Dhanush is a highly acclaimed Indian actor, director, producer, playback singer, and lyricist who primarily works in Tamil cinema. Born on July 28, 1983, in Chennai as Venkatesh Prabhu Kasthuri Raja, he is the son of filmmaker Kasthuri Raja and brother of director Selvaraghavan. Despite initial criticism for his unconventional looks, Dhanush quickly rose to stardom with his raw talent and versatile performances. He gained widespread recognition with films like Kadhal Kondein, Pudhupettai, Polladhavan, and Aadukalam, the latter earning him a National Film Award for Best Actor. His portrayal of emotionally complex characters has made him one of the most respected actors in Indian cinema. Dhanush also earned pan-Indian fame with the viral song "Why This Kolaveri Di," which became a cultural phenomenon. His Bollywood debut in Raanjhanaa showcased his acting prowess to a wider audience and brought him critical acclaim. He later appeared in international cinema through the English-language film The Extraordinary Journey of the Fakir and the Hollywood action-thriller The Gray Man. Apart from acting, he is a successful producer under his banner Wunderbar Films and has introduced fresh talents to the industry. Known for his passion and dedication, Dhanush constantly experiments with genres, from action to drama and even fantasy. His recent roles in films like Asuran, Karnan, and Captain Miller have further solidified his place as a powerhouse performer. Despite his success, he remains humble and grounded, admired by fans for both his simplicity and skill. Dhanush continues to be a driving force in Indian cinema, constantly redefining the boundaries of performance and storytelling.</p>
          </div>
        </div>
        <div className="vijay_Audio">
        <table className='tables'>
          <tr>
            <td><label htmlFor="">Why This Kolaveri Di</label></td>
            <td><audio className='' controls src={music5}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Megham-Karukatha</label></td>
            <td><audio className='' controls src={music2}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Thaai-Kelavi</label></td>
            <td><audio className='' controls src={music3}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">What A Karavad</label></td>
            <td><audio className='' controls src={music4}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Amma Amma</label></td>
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

export default Dhanush
