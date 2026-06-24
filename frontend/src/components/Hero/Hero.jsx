import React from 'react'
import './Hero.css'

import hero_boy from '../Assets/hero-boy.png';
import hero_girl from '../Assets/hero-girl.png';
const Hero = () => {
  return (
    <div className='hero'>
     <div className='hero_left'>
      <h4> NEW COLLECTION</h4>
      <h1>T-SHIRTS STORE</h1>
      
        <p>Find the perfect T-shirt for you</p>

        <button className='shop_btn'>Shop Now </button>
      
     

     </div>
     <div className='hero_right'>
      <img src={hero_boy}/>
      <img src={hero_girl}/>
     </div>
    </div>
  )
}

export default Hero
