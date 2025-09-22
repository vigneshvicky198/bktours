import React from "react";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  const handleBookNow = () => {
    navigate("/contact");
  };

  return (
    <section className="hero">
      <div className="overlay">
        <h1>Explore the World with BK Tours</h1>
        <p>Your trusted partner for unforgettable travel experiences</p>
        <button
          onClick={handleBookNow}
    
          style={{
            position: "relative",
            zIndex: 10,
            cursor:"pointer",
            padding:"10px 20px",
            backgroundColor:"#ff8800ff",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            fontSize: "16px"
          }}
        >
          Book Now
        </button>
      </div>
    </section>
  );
};

export default Hero;




