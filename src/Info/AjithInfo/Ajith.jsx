import React from 'react'
import'./Ajith.css'
import logoInfo from '../../assets/Playbeat.png'
import AjithPic from '../../assets/image/Ajith.jpg'
import music1 from '../../assets/audio/ajith/Seval_Kodi.mp3'
import music2 from '../../assets/audio/ajith/Stylish_Thamizhachi.mp3'
import music3 from '../../assets/audio/ajith/Satham_Illatha_Thanimai_Ketean.mp3'
import music4 from '../../assets/audio/ajith/My_Name_Is_Billa.mp3'
import music5 from '../../assets/audio/ajith/Veeram.mp3'
import slide from '../../assets/left_arrow.png'
import { Link } from 'react-router-dom'

const Ajith = () => {
  return (
    <div className='vijayBG'>
      <div className="VijayInfos">
        <div className="logoInfo">
          <img height={70} src={logoInfo} alt="" />
          <h1>PlayBeat</h1>
        </div>
        <div className="infos">
          <div className="info">
            <img className='act_Side' height={200} src={AjithPic} alt="" />
          </div>
          <div className="info">
          <p className='vijay_Para'>Ajith Kumar Subramaniam (born 1 May 1971) is an Indian actor who works predominantly in Tamil cinema. To date, he has starred in over 63 films, and won four Vijay Awards, three Cinema Express Awards, three Filmfare Awards South and three Tamil Nadu State Film Awards. In addition to his acting career, Ajith is also an occasional racing driver and participated in the MRF Racing series (2010) and having competed in circuits around India in places such as Mumbai, Chennai and Delhi. He is one among very few Indians to race in the international arena and in Formula championships. Based on the annual earnings of Indian celebrities, he was included in the Forbes India Celebrity 100 list three times.[3] Ajith began his career with a small role in the 1990 Tamil romantic drama En Veedu En Kanavar. After his success in Rajavin Parvaiyile, his first major breakthrough was Aasai (1995), Ajith established himself as a romantic hero with Kadhal Kottai (1996), Kaadhal Mannan (1998) and Aval Varuvala (1998), and established himself as an action hero starting with the film Amarkalam (1999). Ajith's dual portrayal of twin brothers—where one is deaf-mute—in S. J. Suryah's Vaalee (1999) won him his first Filmfare Award for Best Actor – Tamil. He earned critical acclaim for his dual roles in the vigilante film Citizen (2001).[4] He was also praised for his dual role performance in K. S. Ravikumar’s Villain (2002) where he won his second Filmfare Award for Best Actor - Tamil. In 2006, he starred in K. S. Ravikumar's Varalaru, in which he played three roles including one of a classical Bharatanatyam dancer.</p>
          </div>
        </div>
        <div className="vijay_Audio">
        <table className='tables'>
          <tr>
            <td><label htmlFor="">Seval_Kodi</label></td>
            <td><audio className='' controls src={music1}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Stylish_Thamizhachi</label></td>
            <td><audio className='' controls src={music2}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Satham_Illatha_Thanimai_Ketean</label></td>
            <td><audio className='' controls src={music3}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">My_Name_Is_Billa</label></td>
            <td><audio className='' controls src={music4}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Veeram</label></td>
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

export default Ajith
