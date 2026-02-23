import React from 'react'
import"./herobanner.css";


function Herobanner() {
  
  
  return (
    <div className="hero">
      
      <div className="overlay">
        <h1 className="hero-title">
           Capturing Love<br/>Forever
        </h1>
        <p>Elegent wedding photography that tells your unique love story with timeless<br/>beauty and artistic vision</p>
        <button className="btn">view Portfolio</button>
        <div className="dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
      
    
  )
}

export default Herobanner;
