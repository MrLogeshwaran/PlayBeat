import React from 'react'
import './VijayInfo.css'
import logoInfo from '../../assets/Playbeat.png'
import vijayPic from '../../assets/image/vijay.jpg'
import music1 from '../../assets/audio/vijay/Badass.mp3'
import music2 from '../../assets/audio/vijay/Bloody_Sweet.mp3'
import music3 from '../../assets/audio/vijay/Naa_Ready.mp3'
import music4 from '../../assets/audio/vijay/Anbenum.mp3'
import music5 from '../../assets/audio/vijay/Thee_Thalapathy.mp3'
import slide from '../../assets/left_arrow.png'
import { Link } from 'react-router-dom'

const VijayInfo = () => {
  return (
    <div className='vijayBG'>
      <div className="VijayInfos">
        <div className="logoInfo">
          <img src={logoInfo} alt="" />
          <h1>PlayBeat</h1>
        </div>
        <div className="infos">
          <div className="info">
            <img className='act_Side' height={200} src={vijayPic} alt="" />
          </div>
          <div className="info">
          <p className='vijay_Para'>Joseph Vijay Chandrasekhar (born 22 June 1974), known professionally as Vijay, is an Indian actor and politician who works in Tamil cinema. In a career spanning over three decades, Vijay has acted in 68 films and is one of the most commercially successful actors in Tamil cinema with multiple films amongst the highest-grossing Tamil films of all time and is amongst the highest paid actors in India. He has won several awards as an actor. Referred to as "Thalapathy" (transl. Commander), Vijay has a significant fan following.

                Born in Madras to director S. A. Chandrasekhar, Vijay made his debut as a child actor in the Tamil film Vetri (1984). After a few roles as a child actor in his father’s films, he played his first lead role in the film Naalaiya Theerpu (1992) at the age of 18. Vijay continued doing lead roles for the next few years with notable films amongst them included Poove Unakkaga (1996), Love Today (1997), Kadhalukku Mariyadhai (1997), Thullatha Manamum Thullum (1999) and Kushi (2000). In 1998, he was awarded Kalaimaamani by the Government of Tamil Nadu for his role in Kadhalukku Mariyadhai.
                
                In 2004, he starred in the blockbuster action-masala film Ghilli and with subsequent success of Thirupaachi (2005) and Pokkiri (2007) later, he established himself as one of the leading and commercially successful actors in Tamil cinema. Following a period of moderate success, Vijay acted in several critically and commercially successful films starting from early 2010s including Thuppakki (2012), Kaththi (2014), Mersal (2017), Sarkar (2018), Master (2021), Beast (2022), Leo (2023) and his penultimate film The Greatest of All Time (2024).</p>
          </div>
        </div>
        <div className="vijay_Audio">
        <table className='tables'>
          <tr>
            <td><label htmlFor="">Thee_Thalapathy</label></td>
            <td><audio className='' controls src={music5}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Bloody_Sweet</label></td>
            <td><audio className='' controls src={music2}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Naa_Ready</label></td>
            <td><audio className='' controls src={music3}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Anbenum</label></td>
            <td><audio className='' controls src={music4}></audio></td>
          </tr>
          <tr>
            <td><label htmlFor="">Badass</label></td>
            <td><audio className='' controls src={music1}></audio></td>
          </tr>
        </table>
        </div>
        <div className="slied_Idon">
          <Link to="/audio" ><img src={slide} alt="" /></Link>
        </div>
      </div>
    </div>
  )
}

export default VijayInfo
