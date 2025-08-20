import React from 'react'
import Header from './components/Header.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import Cards from './components/card.jsx';
import Banner from './components/Banner.jsx';
import Firstbanner from './components/Firstbanner.jsx';
import ProductPage from './pages/ProductPage.jsx';
const Home = () => {
  return (
    <div>
      <Header/>
      <Firstbanner/>
      <Cards/>
      <Banner/>
      <ProductPage/>
    </div>
  )
}

export default Home