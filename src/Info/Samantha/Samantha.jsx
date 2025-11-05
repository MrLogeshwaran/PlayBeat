import React from 'react'
import './Samantha.css'
import logoInfo from '../../assets/Playbeat.png'
import actress from '../../assets/image/actress.jpg'
import music1 from '../../assets/audio/Samantha/Aathi.mp3'
import music2 from '../../assets/audio/Samantha/En-Rojaa-Neeye-MassTamilan.dev.mp3'
import music3 from '../../assets/audio/Samantha/Enna-Solla.mp3'
import music4 from '../../assets/audio/Samantha/Kadhal-Aasai.mp3'
import music5 from '../../assets/audio/Samantha/Neethanae-Neethane-MassTamilan.com.mp3'
import slide from '../../assets/left_arrow.png'
import { Link } from 'react-router-dom'

const Samantha = () => {
  return (
    <div className='vijayBG'>
      <div className="VijayInfos">
        <div className="logoInfo">
          <img height={70} src={logoInfo} alt="" />
          <h1>PlayBeat</h1>
        </div>
        <div className="infos">
          <div className="info">
            <img className='act_Side' height={200} src={actress} alt="" />
          </div>
          <div className="info">
          <p className='vijay_Para'>Samantha Ruth Prabhu (born 28 April 1987) is an Indian actress who works predominantly in Telugu and Tamil films. One of South India's highest-paid actresses, Samantha is the recipient of several accolades, including four Filmfare Awards South, two Nandi Awards and a Tamil Nadu State Film Award. After a brief stint as a model while pursuing a degree in commerce, Samantha made her acting debut in the Telugu romance film Ye Maaya Chesave (2010), winning the Filmfare Award for Best Female Debut – South. She became the second actress to win both the Filmfare Award for Best Actress – Tamil and Best Actress – Telugu in the same year, for her performances in the 2012 films Neethaane En Ponvasantham and Eega, respectively. Over the next few years, she played the leading lady in top-grossing androcentric films such as Dookudu (2011), Seethamma Vakitlo Sirimalle Chettu (2012), Attarintiki Daredi (2013), Kaththi (2014), Theri (2016), 24 (2016), Mersal (2017), and Rangasthalam (2018). Samantha's performance in A Aa (2016) won her fourth Filmfare Award, and she gained further praise for her performances in Mahanati (2018), Oh! Baby (2019), Super Deluxe (2019) and Majili (2019), and the Amazon Prime Video thriller series The Family Man (2021). The last of these earned her a Filmfare OTT Award. Following two critical and commercial failures,[5][6] she starred in the action series Citadel: Honey Bunny (2024). Samantha is also the founder of a charitable trust Pratyusha Support. She is also set to make her debut as a producer with the film Subham (2025).</p>
          </div>
        </div>
        <div className="vijay_Audio">
        <table className='tables'>
          <tr>
            <td><label htmlFor="">Aathi</label></td>
            <td><audio className='' controls src={music5}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">En-Rojaa-Neeye</label></td>
            <td><audio className='' controls src={music2}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Enna-Solla</label></td>
            <td><audio className='' controls src={music3}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Kadhal-Aasai</label></td>
            <td><audio className='' controls src={music4}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Neethanae-Neethane</label></td>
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

export default Samantha
