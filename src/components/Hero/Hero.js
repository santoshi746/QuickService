import React from 'react'
import "./Hero.css"
import video1 from "../../assets/videos/Hero.mp4";
const Hero = () => {
  return (
    <div className="hero" id="hero">
      <video autoPlay muted loop playsInline className="hero-video">
        <source src={video1}  />
      </video>
      
    </div>
  );
};

export default Hero;
