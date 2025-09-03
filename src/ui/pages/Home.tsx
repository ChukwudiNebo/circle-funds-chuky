import React from 'react'
import Header from '../components/molecules/header/Header';
import Footer from '../components/molecules/footer/Footer';
import Hero from '../components/molecules/hero/Hero';
import WhyCircleFunds from '../components/molecules/whyCircleFunds/WhyCircleFunds';

const Home = () => {
  return (
    <div>
      <Header />
      <Hero />
      <WhyCircleFunds />
      <Footer />
    </div>
  )
}

export default Home
