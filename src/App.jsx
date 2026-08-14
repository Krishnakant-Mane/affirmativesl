import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './Layout'
import Home from './components/Home'
import AboutUs from './components/AboutUs'
import ScrollToTop from './components/ScrollToTop'


function App() {

  return (
    <>
      <ScrollToTop/>
      <Routes>
        <Route path='/' element={<Layout />} >
          <Route index element={<Home />} />
          <Route path='/about' element={<AboutUs />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
