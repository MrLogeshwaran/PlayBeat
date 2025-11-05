
import { Route, Routes,Navigate } from 'react-router-dom'
import Home from './pages/Home/home.jsx'
import Audio from './pages/Audio/audio.jsx'
import Login from './components/Login/login.jsx'
import SignIn from './components/Signin/signin.jsx'
import OTP from './components/OTP/otp.jsx'
//import ProtectedRoute from './pages/ProtectedRoute/ProtectedRoute.jsx'
import Videos from './pages/Video/video.jsx'
import { useEffect, useState } from 'react'
// import VijayInfo from './components/VijayInfo/VijayInfo.jsx'
import VijayInfo from './Info/VijayInfo/VijayInfo.jsx'
import AjithInfo from './Info/AjithInfo/Ajith.jsx'
import SK from './Info/SK/SK.jsx'
import Rajinikanth from './Info/Rajinikanth/Rajinikanth.jsx'
import Samantha from './Info/Samantha/Samantha.jsx'
import Vijay_Antony from './Info/VijayAntony/VijayAntony.jsx'
import Sriram from './Info/Sriram/Sriram.jsx'
import Shruti_Haasan from './Info/Shruti_Haasan/Shruti_Haasan.jsx'
import Simbu from './Info/Simbu/Simbu.jsx'
import Dhanush from './Info/Dhanush/Dhanush.jsx'

import Aniruth from './Info/Ani/Ani.jsx'
import Adhi from './Info/Adhi/Adhi.jsx'
import AR from './Info/AR/AR.jsx'
import U1 from './Info/UOne/UOne.jsx'
import GV_Prakash from './Info/GV_Prakash/GV_Prakash.jsx'

import Vaali from './Info/Vaali/Vaali.jsx'
import Vairamuthu from './Info/Vairamuthu/Vairamuthu.jsx'
import Ilaiyaraja from './Info/Ilaiyaraja/Ilaiyaraja.jsx'
import Na_Muthukumar from './Info/Na_Muthukumar/Na_Muthukumar.jsx'
import SP from './Info/SP/SP.jsx'
import Tamil from './Tamil/Tamil_Movies.jsx'
import English from './English/English_movies.jsx'
import Malayalam from './Malayalam/Malayalam_movies.jsx'
import Tamil1_Movies from './Movies/Tamil_1/Chiyan.jsx'
import Tamil2_Movies from './Movies/Tamil_2/Atlee.jsx'
import Tamil3_Movies from './Movies/Tamil_3/Comedy.jsx'

import English1_Movies from './Movies/English_1/Robert.jsx'
import English2_Movies from './Movies/English_2/christopher_nolan.jsx'
import English3_Movies from './Movies/English_3/English_romance.jsx'

import Malayalam1_Movies from './Movies/Malayalam_1/Fahadh.jsx'
import Malayalam2_Movies from './Movies/Malayalam_2/Basil.jsx'
import Malayalam3_Movies from './Movies/Malayalam_3/Mohanlal.jsx'

function App() {


  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");

  const handleLogin = (user) => {
    setUsername(user);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setUsername("");
    setIsLoggedIn(false);
  };

  return (
       <Routes>

      <Route path='/' element={<Navigate to="/login" />} />
      <Route
       path='/login' 
       element={
       isLoggedIn ? (
        <Navigate to ="/home"/>
       ) : (
        <Login onLogin={handleLogin}/>
       )
      }
      />

       <Route
       path='/home' 
       element={
        isLoggedIn ? (
          <Home username={username} onLogout={handleLogout}/>
        ) : <Navigate to ="/login" />
       }
       />

       <Route path='/signup' element={<SignIn/>}/>
       <Route path='/otp' element={<OTP/>}/>
       <Route path='/audio' element={<Audio/>}/>
       <Route path='/video' element={<Videos/>}/> 
       {/* ---------------------------------------------------- */}
       <Route path='/audio/vijay' element={<VijayInfo/>} />
       <Route path='/audio/ajith' element={<AjithInfo/>} />
       <Route path='/audio/sk' element={<SK/>} />
       <Route path='/audio/rajinikanth' element={<Rajinikanth/>} />
       <Route path='/audio/Samantha' element={<Samantha/>} />
       {/* ---------------------------------------------------- */}
       <Route path='/audio/Vijay_Antony' element={<Vijay_Antony/>} />
       <Route path='/audio/Sriram' element={<Sriram/>} />
       <Route path='/audio/Shruti_Haasan' element={<Shruti_Haasan/>} />
       <Route path='/audio/Simbu' element={<Simbu/>} />
       <Route path='/audio/Dhanush' element={<Dhanush/>} />
       {/* ---------------------------------------------------- */}
        <Route path='/audio/aniruth' element={<Aniruth/>} />
       <Route path='/audio/adhi' element={<Adhi/>} />
       <Route path='/audio/u1' element={<U1/>} />
       <Route path='/audio/ar_rahman' element={<AR/>} />
       <Route path='/audio/gv_prakash' element={<GV_Prakash/>} />
        {/* ---------------------------------------------------- */}
       <Route path='/audio/vaali' element={<Vaali/>} />
       <Route path='/audio/vairamuthu' element={<Vairamuthu/>} />
       <Route path='/audio/sp' element={<SP/>} />
       <Route path='/audio/na_muthukumar' element={<Na_Muthukumar/>} />
       <Route path='/audio/ilaiyaraja' element={<Ilaiyaraja/>} />
       {/* ---------------------------------------------------- */}
       <Route path='/tamil_movies' element={<Tamil/>} />
       <Route path='/english_movies' element={<English/>} />
       <Route path='/malayalam_movies' element={<Malayalam/>} />
       {/* ---------------------------------------------------- */}
       <Route path='/tamil/chiyan' element={<Tamil1_Movies/>} />
       <Route path='/tamil/atlee' element={<Tamil2_Movies/>} />
       <Route path='/tamil/comedy' element={<Tamil3_Movies/>} />
       {/* ---------------------------------------------------- */}
       <Route path='/english/RDJ' element={<English1_Movies/>} />
       <Route path='/english/christopher_nolan' element={<English2_Movies/>} />
       <Route path='/english/romance' element={<English3_Movies/>} />
       {/* ---------------------------------------------------- */}
       <Route path='/malayalam/fahadh_fassil' element={<Malayalam1_Movies/>} />
       <Route path='/malayalam/basil_joseph' element={<Malayalam2_Movies/>} />
       <Route path='/malayalam/horror' element={<Malayalam3_Movies/>} />

    </Routes>


  )
}

export default App



