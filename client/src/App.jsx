import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Contact from './pages/Contact'
import ToScroller from './components/ToScroller'
import CourseDetailsPage from './pages/CourseDetailsPage'
import Gallery from './pages/Gallery'
import WelcomePreloader from './components/WelcomePreloader'
import FloatingQuickConnect from './components/FloatingQuickConnect'

const App = () => {
  return (
    <div>
      <WelcomePreloader />
      <ToScroller/>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/gallery' element={<Gallery/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/details' element={<CourseDetailsPage/>}/>
      </Routes>
      <FloatingQuickConnect />
      <Footer/>
    </div>
  )
}

export default App