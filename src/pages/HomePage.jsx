import React, { useEffect } from 'react'
import ProductsPage from './ProductsPage';
import Hero from './Hero';
import TrendingPage from './TrendingPage';
import MenuCarousel from '../components/MenuCarousel';

function HomePage() {
  useEffect(() => {
    document.title = "Home - Terminal Wizard";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  return (
    <>
    <Hero/>
    <TrendingPage/>
    <MenuCarousel/>
      <ProductsPage/>
    </>
  )
}

export default HomePage
