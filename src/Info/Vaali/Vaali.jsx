import React from 'react'
import './Vaali.css'
import logoInfo from '../../assets/Playbeat.png'
import Vaalis from '../../assets/image/vaali.jpg'
import music1 from '../../assets/audio/Vaali/Athiradee-Kaalam.mp3'
import music2 from '../../assets/audio/Vaali/Mukkala-Mukkabala-MassTamilan.dev.mp3'
import music3 from '../../assets/audio/Vaali/Munbe Vaa.mp3'
import music4 from '../../assets/audio/Vaali/Rakkama-Kaiya-Thattu.mp3'
import music5 from '../../assets/audio/Vaali/Secret-Of-Succes.mp3'
import slide from '../../assets/left_arrow.png'
import { Link } from 'react-router-dom'

const Vaali = () => {
  return (
    <div className='vijayBG'>
      <div className="VijayInfos">
        <div className="logoInfo">
          <img height={70} src={logoInfo} alt="" />
          <h1>PlayBeat</h1>
        </div>
        <div className="infos">
          <div className="info">
            <img className='act_Side' height={200} src={Vaalis} alt="" />
          </div>
          <div className="info">
          <p className='vijay_Para'>Vaali was one of the most legendary and prolific lyricists in Tamil cinema, known for his poetic brilliance, versatility, and ability to connect with audiences across generations. Born as T.S. Rangarajan in 1931, he adopted the pen name Vaali and entered the film industry in the 1950s. His breakthrough came with the song "Sorgame Endralum" in the film Sumaithaangi, and from then on, he became an irreplaceable force in Tamil songwriting. Vaali wrote lyrics for more than 15,000 songs over a career spanning five decades, working with several generations of music directors and actors. His lyrics ranged from classical and philosophical to playful and romantic, always reflecting deep understanding and emotion. He was known for his collaborations with composers like M.S. Viswanathan, Ilaiyaraaja, and later A.R. Rahman. Vaali had a unique talent for using simple yet powerful words that resonated with people from all walks of life. His songs have been featured in timeless films such as Billa, Sathya, Aboorva Sagodharargal, and Sivaji. Even in his later years, he adapted effortlessly to changing trends and remained relevant in modern cinema. Apart from film lyrics, he also wrote poetry, books, and dialogues, showcasing his literary depth. Vaali was honored with numerous awards, including the Padma Shri, for his contribution to arts and literature. His legacy lives on through his unforgettable songs that continue to move, inspire, and entertain.</p>
          </div>
        </div>
        <div className="vijay_Audio">
        <table className='tables'>
          <tr>
            <td><label htmlFor="">Athiradee-Kaalam</label></td>
            <td><audio className='' controls src={music1}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Mukkala-Mukkabala</label></td>
            <td><audio className='' controls src={music2}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Munbe Vaa</label></td>
            <td><audio className='' controls src={music3}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Rakkama-Kaiya-Thattu</label></td>
            <td><audio className='' controls src={music4}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Secret-Of-Succes</label></td>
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

export default Vaali
