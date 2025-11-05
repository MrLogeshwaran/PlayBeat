import React from 'react'
import './Vairamuthu.css'
import logoInfo from '../../assets/Playbeat.png'
import vairam from '../../assets/image/vairam.jpg'
import music1 from '../../assets/audio/Vairamuthu/Aanandha-Yazhai.mp3'
import music2 from '../../assets/audio/Vairamuthu/Azhagu-F.mp3'
import music3 from '../../assets/audio/Vairamuthu/Devathayai-Kanden.mp3'
import music4 from '../../assets/audio/Vairamuthu/Kan-Peasum-Varthaigal.mp3'
import music5 from '../../assets/audio/Vairamuthu/Veyilodu-Vilayadi.mp3'
import slide from '../../assets/left_arrow.png'
import { Link } from 'react-router-dom'

const Vairamuthu = () => {
  return (
    <div className='vijayBG'>
      <div className="VijayInfos">
        <div className="logoInfo">
          <img height={70} src={logoInfo} alt="" />
          <h1>PlayBeat</h1>
        </div>
        <div className="infos">
          <div className="info">
            <img className='act_Side' height={200} src={vairam} alt="" />
          </div>
          <div className="info">
          <p className='vijay_Para'>Vairamuthu is one of the most celebrated and influential lyricists in Tamil cinema, known for his poetic depth, philosophical reflections, and rich use of the Tamil language. Born on July 13, 1953, in a village called Mettur in Tamil Nadu, he developed a passion for literature and poetry from a young age. He began his film career in the early 1980s and made a powerful debut with the film Nizhalgal. His collaboration with composer Ilaiyaraaja produced several unforgettable songs that are still cherished by music lovers. Later, his partnership with A.R. Rahman in films like Roja, Bombay, and Alaipayuthey brought a new dimension to Tamil film lyrics. Vairamuthu’s writing is known for its elegance, literary quality, and ability to convey deep emotions in simple words. He often draws inspiration from nature, love, rural life, and social issues, making his songs relatable and meaningful. Over the years, he has written thousands of songs and earned numerous awards, including multiple National Film Awards. His contributions to Tamil literature extend beyond cinema, as he has authored several novels and poetry collections. Vairamuthu has also been recognized with the Padma Shri and Padma Bhushan for his literary achievements. His words have the power to evoke powerful imagery and stir the soul of the listener. Even after decades in the industry, he continues to influence generations of lyricists and poets with his timeless style.</p>
          </div>
        </div>
        <div className="vijay_Audio">
        <table className='tables'>
          <tr>
            <td><label htmlFor="">Aanandha-Yazhai</label></td>
            <td><audio className='' controls src={music1}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Azhagu-F</label></td>
            <td><audio className='' controls src={music2}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Devathayai-Kanden</label></td>
            <td><audio className='' controls src={music3}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Kan-Peasum-Varthaigal</label></td>
            <td><audio className='' controls src={music4}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Veyilodu-Vilayadi</label></td>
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

export default Vairamuthu
