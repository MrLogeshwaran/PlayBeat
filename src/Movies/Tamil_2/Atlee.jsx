import React from 'react'
import './Atlee.css'
import logoInfo from '../../assets/Playbeat.png'
import Atlees from '../../assets/image/Atlee.jpg'
import GoToBack from '../../assets/left_arrow.png'
import { Link } from 'react-router-dom'

const Atlee = () => {
  return (
    <div className='Chiyan_vikram'>
      <div className="chiyan">
        <div className="logoInfo">
          <img src={logoInfo} alt="" />
          <h1>PlayBeat</h1>
        </div>
          <div className="infos">
            <div className="info">
                    <img className='act_Side' height={200} src={Atlees} alt="" />
            </div>
            <div className="info">
              <p className='vijay_Para'>Atlee, born as Arun Kumar on September 21, 1986, is a popular Indian film director and screenwriter known for his work in Tamil cinema. He began his career as an assistant director under the legendary filmmaker Shankar, working on films like Enthiran and Nanban. Atlee made his directorial debut with Raja Rani, a romantic drama that became a major success and established him as a promising filmmaker. He gained widespread fame through his collaborations with actor Vijay in blockbuster films like Theri, Mersal, and Bigil, which combined strong emotional narratives with mass appeal. Atlee is known for his ability to blend commercial elements with socially relevant themes, making his films both entertaining and thought-provoking. His grand visual style, powerful storytelling, and emotionally charged scenes have earned him a huge fan following. In 2023, he made his Hindi debut with Jawan, starring Shah Rukh Khan, which became a pan-India hit and showcased his ability to connect with audiences across languages. Atlee’s rise in the film industry has been marked by consistent success, creativity, and a deep understanding of audience preferences. He continues to be a leading figure among the new generation of Indian filmmakers.</p>
            </div>
          </div>
          <div className="vikram01">
            <div className="contents"><p>Mersal is a high-energy Tamil action drama that combines social message, emotion, and mass appeal. The story revolves around Vetri, a popular magician, and Maaran, a respected doctor, both played by Vijay in a powerful triple role that also includes their father, Vetrimaaran. The film unfolds as Vetri sets out to expose corruption in the medical industry, using his skills and intelligence to bring justice to those exploiting the poor. As the mystery deepens, the connection between the three characters and their tragic family past is revealed. Vijay delivers a dynamic performance, effortlessly switching between the calm compassion of the doctor, the clever charm of the magician, and the fierce resolve of the father.</p></div>
            <div className="iforms"><iframe width="560" height="315" src="https://www.youtube.com/embed/gQDo5QuZTaw?si=4vFCLJllZLUh92yq" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
          </div>
          <div className="vikram01">
            <div className="iforms"><iframe width="560" height="315" src="https://www.youtube.com/embed/ZK4uGLpkAKk?si=hxoOBBiHm8oAokt1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
            <div className="contents"><p>Theri is a Tamil action-drama that tells the story of a brave police officer named Vijay Kumar, who leads a double life to protect his daughter and escape his painful past. Played by Vijay, the character is a loving father hiding in a quiet town under a new identity after facing personal tragedy. As the story unfolds, his past catches up with him, forcing him to reveal his true self to protect those he loves. The film explores the bond between father and daughter, the duty of a police officer, and the fight against corruption and injustice. Vijay’s performance is powerful, showing both emotional depth and action hero strength. Samantha and Amy Jackson play key roles, adding emotional weight and support to the storyline.</p></div>
          </div>
          <div className="vikram01">
            <div className="contents"><p>Bigil is a Tamil sports action drama that blends emotion, motivation, and mass appeal through the story of a football coach with a painful past. Vijay plays dual roles as Michael, a former football player turned coach, and Rayappan, his father, a local don with a kind heart. The story focuses on Michael’s journey as he trains a women’s football team, helping them overcome personal struggles and societal barriers. Initially reluctant, Michael takes up the responsibility to honor his friend’s dream and his father’s vision. The film highlights themes like women empowerment, equality, and the importance of second chances. Vijay shines with his energetic performance, balancing intense action, emotional depth, and humor. The female characters are strong, each with their own backstory, adding weight to the narrative.</p></div>
            <div className="iforms"><iframe width="560" height="315" src="https://www.youtube.com/embed/GR-Ui8-V2M0?si=-rtFTcpLeK9R-wEn" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
          </div>
          <div className="vikram01">
            <div className="iforms"><iframe width="560" height="315" src="https://www.youtube.com/embed/wZm38_0aIXk?si=lKETYgAkfrpvY16Q" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
            <div className="contents"><p>Raja Rani is a romantic drama that explores the complexities of love, loss, and second chances. The story revolves around John and Regina, two individuals forced into an arranged marriage while still holding on to painful memories of their past relationships. At first, they are cold and distant with each other, burdened by emotional wounds that prevent them from opening up. As time passes, they begin to understand one another, slowly shedding their pain and building a new bond based on empathy and care. Arya and Nayanthara deliver heartfelt performances, capturing the quiet struggles and eventual healing of their characters.</p></div>
          </div>
          <div className="vikram01">
            <div className="contents"><p>Jawan is a high-octane action thriller that showcases Shah Rukh Khan in a powerful dual role, blending emotion, justice, and intense drama. The film follows Azad, a jailer with a mysterious past, who leads a team of skilled women in a mission to fight corruption and bring justice to the oppressed. Parallelly, the story unveils Vikram Rathore, a fearless and legendary army officer, revealing the connection between the two characters. As the plot unfolds, the film explores themes of fatherhood, patriotism, and systemic failure, all wrapped in gripping action and emotion.</p></div>
            <div className="iforms"><iframe width="560" height="315" src="https://www.youtube.com/embed/n_RV_3UqsNU?si=iN1Q8eLbicI8yO_f" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
          </div>
          <div className="goToBack">
            <Link to='/tamil_movies'><img src={GoToBack} alt="" /></Link>
          </div>
      </div>
    </div>
  )
}

export default Atlee
