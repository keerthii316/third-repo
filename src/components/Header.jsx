import React from 'react'
import "./Header.css"
function Header() {
  return (
    <div className="container">
        <div className="box">
            <div className="left">Golden Hour Studio</div>
            <div className="right">
                <span className="gold">Home</span>
                <span>AboutUs</span>
                <span>Services</span>
                <span>Portfolio</span>
                <span>Contact</span>
            </div>

        </div>
    </div> 
  )
}

export default Header
