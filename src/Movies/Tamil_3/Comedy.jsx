import React from 'react'
import './Comedy.css'
import logoInfo from '../../assets/Playbeat.png'
import TamilComedy from '../../assets/image/COMEDY.jpg'
import GoToBack from '../../assets/left_arrow.png'
import { Link } from 'react-router-dom'

const Comedy = () => {
  return (
    <div className='Chiyan_vikram'>
      <div className="chiyan">
        <div className="logoInfo">
          <img src={logoInfo} alt="" />
          <h1>PlayBeat</h1>
        </div>
          <div className="infos">
            <div className="info">
                    <img className='act_Side' height={200} src={TamilComedy} alt="" />
            </div>
            <div className="info">
              <p className='vijay_Para'>Tamil comedy movies are widely loved for their witty dialogues, humorous situations, and entertaining characters. They often reflect everyday life, making audiences laugh through relatable and clever storytelling. Comedy has been a strong pillar in Tamil cinema, with legendary actors like Goundamani, Vadivelu, and Vivek contributing unforgettable performances. Modern films blend humor with other genres like romance or action, offering a complete entertainment package. Movies like Boss Engira Bhaskaran, Kalakalappu, and Nanban are known for their laugh-out-loud moments. Tamil comedy continues to evolve, appealing to both family audiences and younger viewers alike.</p>
            </div>
          </div>
          <div className="vikram01">
            <div className="contents"><p>A1: Accused No. 1 is a Tamil romantic comedy film starring Santhanam in the lead role. The story is set in North Chennai and revolves around Saravanan, a street-smart and carefree guy who owns a local shop. He falls in love with Divya, a well-educated and caste-conscious girl. Their love story takes a twist when Divya assumes Saravanan belongs to her caste, only to find out later that he doesn't. This leads to conflict and separation, but Saravanan doesn’t give up easily. Things get more complicated when a series of misunderstandings lead to a darkly comic kidnapping.</p></div>
            <div className="iforms"><iframe width="560" height="315" src="https://www.youtube.com/embed/Iv3brYYJiOY?si=0aSuZ2pgXHoKQzsK" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
          </div>
          <div className="vikram01">
            <div className="iforms"><iframe width="560" height="315" src="https://www.youtube.com/embed/KGc5PWXs7UM?si=jAs1Lkqcc156BSgj" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
            <div className="contents"><p>Panchathanthiram is a Tamil comedy film starring Kamal Haasan in the lead role and directed by K. S. Ravikumar. The movie follows Ram, a successful pilot who gets caught up in a hilarious mess because of a misunderstanding. Though he's a loyal husband, his friends think he needs cheering up after a fight with his wife. They secretly arrange a night out with a call girl to lift his mood, but things spiral out of control when the girl is found dead. What follows is a series of chaotic events as Ram and his four close friends try to hide the situation.</p></div>
          </div>
          <div className="vikram01">
            <div className="contents"><p>Varuthapadatha Valibar Sangam is a rural Tamil comedy that revolves around a mischievous group of carefree youth in the fictional village of Silukkuvarpatti. The film is led by Bosepandi, a fun-loving leader of a local youth club, and his comic partner Kodi. They spend their days goofing around, teasing elders, and stirring up small-town chaos. Bosepandi then falls in love with Lathapandi, the daughter of Sivanandi, the local strongman. To impress her, he enlists Latha’s help in delivering love notes to another teacher—leading to a series of comedic misunderstandings.</p></div>
            <div className="iforms"><iframe width="560" height="315" src="https://www.youtube.com/embed/P-qYweRlYVg?si=lAs9AS9Gq1rnqkre" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
          </div>
          <div className="vikram01">
            <div className="iforms"><iframe width="560" height="315" src="https://www.youtube.com/embed/0UM_FOOYVXs?si=LtMwksWKw7mFrYGf" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
            <div className="contents"><p>Kalakalappu is a rollicking Tamil comedy directed by Sundar C that delivers nonstop laughter and quirky characters. The plot revolves around Seenu, who aims to revive his ancestral eatery, Masala Café, in a small town. His easygoing younger brother Raghu, freshly out of jail, joins him and immediately creates mischief. When health inspector Madhavi threatens to shut the café, she unexpectedly falls in love with Seenu, adding to the chaos. Meanwhile Raghu falls for Maya, the café’s owner’s granddaughter. Another storyline involves a missing diamond hidden in a mobile phone that everyone chases. A corrupt cop seizes control of the café in a shady land deal, weaving more confusion.</p></div>
          </div>
          <div className="vikram01">
            <div className="contents"><p>DD Returns is a Tamil horror comedy film starring Santhanam in the lead role. It is the third installment in the Dhilluku Dhuddu series and blends supernatural elements with humor. The story follows a group of people who enter a haunted mansion to retrieve hidden money but end up trapped in a deadly game run by ghosts. Santhanam’s character brings comic relief while also navigating the eerie challenges inside the house. The screenplay cleverly balances jump scares and hilarious moments. The film’s strength lies in its timing, fast-paced editing, and strong supporting performances.</p></div>
            <div className="iforms"><iframe width="560" height="315" src="https://www.youtube.com/embed/7MnPeSmDoiE?si=ukyxQHRaU-9KptjX" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
          </div>
          <div className="goToBack">
            <Link to='/tamil_movies'><img src={GoToBack} alt="" /></Link>
          </div>
      </div>
    </div>
  )
}

export default Comedy
