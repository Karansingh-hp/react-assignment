import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Navbar from '../components/Navbar'
import Props from '../pages/Props'
import Footer from '../components/Footer'
import HomePage from '../pages/HomePage'
import Applicationfilter from '../pages/Applicationfilter'

const APPRoutes = () => {
  return (
    
      <BrowserRouter>
      <Navbar/>
     < Routes>
      
      <Route  path = '/' element = {<HomePage/>}/>
      <Route path = '/props' element = {<Props/>}/>
      <Route path = '/Applicationfilter' element = {<Applicationfilter/>}/>
      
      
       </Routes>
       <Footer/>
      </BrowserRouter>
    
  )
}

export default APPRoutes
