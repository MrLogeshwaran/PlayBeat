import React from 'react'
import './Na_Muthukumar.css'
import logoInfo from '../../assets/Playbeat.png'
import parupathi from '../../assets/image/parupathi.jpg'
import music1 from '../../assets/audio/Na_Muthukumar/Chinna-Chinna-Asai.mp3'
import music2 from '../../assets/audio/Na_Muthukumar/Kannalanae Enadhu.mp3'
import music3 from '../../assets/audio/Na_Muthukumar/Kannathil-MuthamittalF.mp3'
import music4 from '../../assets/audio/Na_Muthukumar/Poovukkul.mp3'
import music5 from '../../assets/audio/Na_Muthukumar/Urvashi-Urvashi-MassTamilan.dev.mp3'
import slide from '../../assets/left_arrow.png'
import { Link } from 'react-router-dom'

const Na_Muthukumar = () => {
  return (
    <div className='vijayBG'>
      <div className="VijayInfos">
        <div className="logoInfo">
          <img height={70} src={logoInfo} alt="" />
          <h1>PlayBeat</h1>
        </div>
        <div className="infos">
          <div className="info">
            <img className='act_Side' height={200} src={parupathi} alt="" />
          </div>
          <div className="info">
          <p className='vijay_Para'>Na. Muthukumar was a highly respected and emotionally resonant lyricist in Tamil cinema, known for his heartfelt lyrics and poetic elegance. Born on July 12, 1975, in Kanchipuram, he held a deep love for Tamil literature and began his career as a writer before entering the film industry. He started out working as an assistant to director Balu Mahendra, which gave him a solid foundation in storytelling and cinema. Muthukumar made his debut as a lyricist with the film Veera Nadai, but it was his work in movies like Thavamai Thavamirundhu, Vaaranam Aayiram, and Thanga Meengal that brought him widespread acclaim. His lyrics often touched on love, life, pain, family, and human values, striking a chord with listeners of all ages. He was praised for his ability to blend simplicity with deep meaning, creating songs that stayed in the hearts of people. Muthukumar collaborated with leading music composers like Yuvan Shankar Raja, G.V. Prakash, and A.R. Rahman. He won multiple National Film Awards and Filmfare Awards for his outstanding contributions. Apart from film songs, he was also an accomplished poet and writer. Despite his success, he remained humble and dedicated to his craft. His sudden passing in 2016 left a deep void in the Tamil music world. Even today, his songs continue to live on, remembered for their sincerity, soul, and poetic beauty.</p>
          </div>
        </div>
        <div className="vijay_Audio">
        <table className='tables'>
          <tr>
            <td><label htmlFor="">Chinna-Chinna-Asai</label></td>
            <td><audio className='' controls src={music1}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Kannalanae Enadhu</label></td>
            <td><audio className='' controls src={music2}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Kannathil-Muthamittal</label></td>
            <td><audio className='' controls src={music3}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Poovukkul</label></td>
            <td><audio className='' controls src={music4}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Urvashi-Urvashi-MassTamilan</label></td>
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

export default Na_Muthukumar
