import React from 'react'
import Menubar from './components/Menubar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home/Home'
import Contact from './pages/Contact us/Contact'
import Explore from './pages/Explore/Explore'
const App = () => {
  return (
    <div>
      <Menubar/>
      <Routes>
        <Route path='/home' element={<Home/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/explore' element={<Explore/>}/>
      </Routes>
     
    </div>
  )
}

export default App
