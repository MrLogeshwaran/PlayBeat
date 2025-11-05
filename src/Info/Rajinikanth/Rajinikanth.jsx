import React from 'react'
import './Rajinikanth.css'
import logoInfo from '../../assets/Playbeat.png'
import Rajinikandhs from '../../assets/image/sai.jpg'
import music1 from '../../assets/audio/Rajinikandh/Hailessa.mp3'
import music2 from '../../assets/audio/Rajinikandh/Hey Minnale.mp3'
import music3 from '../../assets/audio/Rajinikandh/Malare-Ninne.mp3'
import music4 from '../../assets/audio/Rajinikandh/Rowdy-Baby-MassTamilan.org.mp3'
import music5 from '../../assets/audio/Rajinikandh/Yetho-Yetho-MassTamilan.fm.mp3'
import slide from '../../assets/left_arrow.png'
import { Link } from 'react-router-dom'

const Rajinikanth = () => {
  return (
    <div className='vijayBG'>
      <div className="VijayInfos">
        <div className="logoInfo">
          <img height={70} src={logoInfo} alt="" />
          <h1>PlayBeat</h1>
        </div>
        <div className="infos">
          <div className="info">
            <img className='act_Side' height={200} src={Rajinikandhs} alt="" />
          </div>
          <div className="info">
          <p className='vijay_Para'>Sai Pallavi Senthamarai Kannan is an Indian actress who primarily works in Telugu, Tamil and Malayalam films. Known for her portrayals of strong and challenged women, Pallavi has received numerous accolades, including six Filmfare Awards South and two SIIMA Awards. One of South India's highest-paid actresses, she was featured by Forbes magazine as one of India's 30 Under 30 in 2020. Pallavi's acting journey began with uncredited roles and dance show appearances, but her breakthrough came as Malar in the 2015 Malayalam film Premam. While a medical student, her acclaimed performance earned her a Filmfare Award for Best Female Debut – South, launching her into the South Indian film industry. In 2017, she ventured into Telugu cinema with Fidaa, winning the Filmfare Award for Best Actress – Telugu. Pallavi has starred in the films Kali (2016), Middle Class Abbayi (2017), Maari 2 (2018), Paava Kadhaigal (2020), Love Story (2021), Shyam Singha Roy (2021), Gargi (2022), Amaran (2024) and Thandel (2025). Her performances in Gargi and Love Story earned the Filmfare Award for Best Actress in Tamil and Telugu, respectively, while her work in Shyam Singha Roy and Virata Parvam (2022) gained her the Filmfare Critics Award for Best Actress – Telugu.</p>
          </div>
        </div>
        <div className="vijay_Audio">
        <table className='tables'>
          <tr>
            <td><label htmlFor="">Hailessa</label></td>
            <td><audio className='' controls src={music5}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Hey Minnale</label></td>
            <td><audio className='' controls src={music2}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Malare-Ninne</label></td>
            <td><audio className='' controls src={music3}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Rowdy-Baby</label></td>
            <td><audio className='' controls src={music4}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Yetho-Yetho</label></td>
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

export default Rajinikanth
