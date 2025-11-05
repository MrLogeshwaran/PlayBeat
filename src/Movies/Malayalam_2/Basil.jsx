import React from 'react'
import './Basil.css'
import logoInfo from '../../assets/Playbeat.png'
import JOSEPH from '../../assets/image/BASIL_JOSEPH.jpg'
import GoToBack from '../../assets/left_arrow.png'
import { Link } from 'react-router-dom'

const Basil = () => {
  return (
   <div className='Chiyan_vikramm'>
      <div className="chiyan">
        <div className="logoInfo">
          <img src={logoInfo} alt="" />
          <h1>PlayBeat</h1>
        </div>
          <div className="infos">
            <div className="info">
                    <img className='act_Side' height={200} src={JOSEPH} alt="" />
            </div>
            <div className="info">
              <p className='vijay_Para'>Basil Joseph is a prominent Indian filmmaker and actor known for his work in the Malayalam film industry. Born on April 28, 1989, in Sultan Bathery, Wayanad, Kerala, he initially pursued a career in engineering and worked at Infosys before transitioning to cinema. His passion for storytelling and humor led him to the world of filmmaking, where he started by assisting directors and later made his debut as a director with the film Kunjiramayanam in 2015. He gained wider recognition with Godha, a sports drama, and achieved massive success with the superhero film Minnal Murali, which became a landmark in Malayalam cinema. Apart from directing, Basil has also made a mark as a talented actor, known for his natural comic timing and emotional depth. His performances in films like Jaya Jaya Jaya Jaya Hey and Palthu Janwar were well-received by both audiences and critics. In recent years, he has balanced directing and acting roles with ease, showing versatility and consistent growth. Basil is admired for his humble personality, creative vision, and ability to connect with viewers through relatable storytelling. He continues to be a significant force in contemporary Malayalam cinema.</p>
            </div>
          </div>
          <div className="vikram01">
            <div className="contents"><p>Minnal Murali is a unique superhero film set in a small Kerala village that brings a fresh, grounded take to the genre. The story follows Jaison, an ordinary tailor with big dreams, who unexpectedly gains superpowers after being struck by lightning. As he discovers his abilities, he adopts the heroic persona of Minnal Murali and begins to defend his community with humor and heart. At the same time, another lightning strike transforms Shibu, a socially ostracized man, into a complex antagonist battling his own demons. The film stands out for giving the villain a tragic, emotionally compelling backstory, resulting in a nuanced clash between hero and antihero. Jaison’s innocence and evolving sense of responsibility make him instantly relatable, while Shibu’s descent into darkness highlights how society shapes individuals. The director’s storytelling anchors the supernatural in real-world feelings and relationships, enriched by nostalgic rural charm. The film’s grounded approach is further elevated through clever writing and strong performances, especially by the leads. Fight scenes have playful creativity, and visual flair is balanced by emotional depth. Minnal Murali succeeds as both a celebration of homegrown heroism and a heartfelt reflection on belonging, power, and empathy.</p></div>
            <div className="iforms"><iframe width="560" height="315" src="https://www.youtube.com/embed/OJHlagfrL0c?si=sx5viAjGleS51PmK" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
          </div>
          <div className="vikram01">
            <div className="iforms"><iframe width="560" height="315" src="https://www.youtube.com/embed/IYBmokneMfU?si=JjEiI2YxjSA5OI_e" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
            <div className="contents"><p>Kunjiramayanam is a vibrant and humorous Malayalam film set in the fictional village of Desam. The story revolves around Kunjiraman, a proud yet naive man whose attempts at personal success and revenge often backfire, leading to a series of comical events. His rivalry with his cousin Laalu adds spice to the narrative, with their petty competitions forming the crux of many hilarious moments. The film thrives on its strong rural flavor, filled with quirky characters and local superstitions that create a unique and engaging backdrop. As the story unfolds, misunderstandings and coincidences lead to unexpected chaos, turning simple village life into an entertaining ride. The film balances satire and simplicity, showcasing how ego, pride, and village politics can spiral out of control. It also touches on themes of love, redemption, and reconciliation. The screenplay is fast-paced, packed with witty dialogues and laugh-out-loud scenes. The colorful cinematography and catchy music enhance the overall feel. Kunjiramayanam stands out as a delightful comedy rooted in Kerala’s culture and tradition.</p></div>
          </div>
          <div className="vikram01">
            <div className="contents"><p>Godha is a refreshing Malayalam sports drama that centers around wrestling, dreams, and empowerment. The story follows Aditi, a passionate wrestler from Punjab, who flees to Kerala to escape familial pressures. There, she meets Anjaneya Das, a carefree young man whose father, Captain, runs a wrestling academy. As Aditi trains and inspires others around her, she also finds herself facing challenges rooted in gender bias and societal expectations. The film beautifully explores themes of perseverance, self-respect, and the breaking of stereotypes. It’s not just about sports but also about the journey of self-discovery and standing up for one’s passion. Aditi’s strength, both physical and emotional, drives the narrative forward with intensity and heart. The rural setting and the clash of cultures between north and south India add an interesting layer to the story. Music, humor, and well-executed action sequences keep the film engaging. Godha ultimately becomes a celebration of women’s empowerment and personal growth.</p></div>
            <div className="iforms"><iframe width="560" height="315" src="https://www.youtube.com/embed/SLv3D9xrxiQ?si=l54KB-e4DSrpymVU" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
          </div>
          {/* <div className="vikram01">
            <div className="iforms"><iframe width="560" height="315" src="https://www.youtube.com/embed/0UM_FOOYVXs?si=LtMwksWKw7mFrYGf" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
            <div className="contents"><p>Kalakalappu is a rollicking Tamil comedy directed by Sundar C that delivers nonstop laughter and quirky characters. The plot revolves around Seenu, who aims to revive his ancestral eatery, Masala Café, in a small town. His easygoing younger brother Raghu, freshly out of jail, joins him and immediately creates mischief. When health inspector Madhavi threatens to shut the café, she unexpectedly falls in love with Seenu, adding to the chaos. Meanwhile Raghu falls for Maya, the café’s owner’s granddaughter. Another storyline involves a missing diamond hidden in a mobile phone that everyone chases. A corrupt cop seizes control of the café in a shady land deal, weaving more confusion.</p></div>
          </div>
          <div className="vikram01">
            <div className="contents"><p>DD Returns is a Tamil horror comedy film starring Santhanam in the lead role. It is the third installment in the Dhilluku Dhuddu series and blends supernatural elements with humor. The story follows a group of people who enter a haunted mansion to retrieve hidden money but end up trapped in a deadly game run by ghosts. Santhanam’s character brings comic relief while also navigating the eerie challenges inside the house. The screenplay cleverly balances jump scares and hilarious moments. The film’s strength lies in its timing, fast-paced editing, and strong supporting performances.</p></div>
            <div className="iforms"><iframe width="560" height="315" src="https://www.youtube.com/embed/7MnPeSmDoiE?si=ukyxQHRaU-9KptjX" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
          </div> */}
          <div className="goToBack">
            <Link to='/malayalam_movies'><img src={GoToBack} alt="" /></Link>
          </div>
      </div>
    </div>
  )
}

export default Basil
