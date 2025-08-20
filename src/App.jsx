import React from 'react'
import {Routes,Route} from "react-router-dom"

import 'bootstrap/dist/css/bootstrap.min.css';
import Home from './Home';
import ContactPage from './pages/contactPage';
import AboutPage from './pages/AboutPage';
import BlogPage from './pages/BlogPage';
import ShopPage from './pages/ShopPage';
const App = () => {
  return (
    <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/contact' element={<ContactPage/>}/>
          <Route path='/About' element={<AboutPage/>}/>
          <Route path='/Blog' element={<BlogPage/>}/>
          <Route path='/Shop' element={<ShopPage/>}/>
          

     </Routes>     
  )
}

export default App