import React from "react";

const About = () => {
  return (
    <section
      className="about"
      style={{
        padding: "2rem 1rem",
        textAlign: "center",
        backgroundColor: "#f9f9f9",
      }}
    >
                <h2
          style={{
            fontSize: "25px",
            fontWeight: "bold",
            marginBottom: "64px",
            color: "#1f2937",
          }}
        >
          BK{" "}
          <span style={{ color: "#0ea5e9" }}>
            Tours
          </span>
        </h2>

      <p
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          fontSize: "1.1rem",
          color: "#555",
          lineHeight: "1.8",
        }}
      >
        At <strong>BK Tours</strong>, we are passionate about making your travel
        dreams come true. With years of experience in the tourism industry, we
        specialize in crafting <strong>unforgettable travel experiences</strong>,
        offering international tours, luxury stays, adventure packages, and
        custom itineraries tailored to your preferences.
      </p>

      <img
        src="https://res.klook.com/image/upload/w_500,h_313,c_fill,q_85/activities/x3xkj8kxungvx8opmool.jpg"
        alt="About BK Tours"
        style={{
          width: "50%",
          marginTop: "2rem",
          borderRadius: "12px",
          boxShadow: "0 8px 20px rgba(0, 0, 0, 0.2)",
        }}
      />

      {/* Mission & Vision Section */}
      <div
        style={{
          marginTop: "3rem",
          maxWidth: "900px",
          margin: "3rem auto",
          padding: "1.5rem",
          backgroundColor: "#fff",
          borderRadius: "10px",
          boxShadow: "0 6px 15px rgba(2, 2, 2, 0.1)",
        }}
      >
                        <h2
          style={{
            fontSize: "25px",
            fontWeight: "bold",
            marginBottom: "64px",
            color: "#1f2937",
          }}
        >
          Our{" "}
          <span style={{ color: "#0ea5e9" }}>
            Mission
          </span>
        </h2>
        <p
          style={{
            color: "#666",
            fontSize: "1rem",
            margin: "0.8rem 0 1.5rem",
            lineHeight: "1.7",
          }}
        >
          Our mission is to provide a seamless, safe, and extraordinary travel
          experience. We aim to make every journey stress-free and filled with
          memories that last a lifetime.
        </p>

                         <h2
          style={{
            fontSize: "25px",
            fontWeight: "bold",
            marginBottom: "64px",
            color: "#1f2937",
          }}
        >
          Our{" "}
          <span style={{ color: "#0ea5e9" }}>
            Vision
          </span>
        </h2>
        <p
          style={{
            color: "#666",
            fontSize: "1rem",
            margin: "0.8rem 0 1.5rem",
            lineHeight: "1.7",
          }}
        >
          To be recognized as one of the leading travel companies by delivering
          quality service, personalized itineraries, and unforgettable
          adventures.
        </p>

      </div>

      <div style={{ marginTop: "2rem" }}>
        {/* <button
          onClick={() => (window.location.href = "/contact")}
          style={{
            backgroundColor: "#0ea5e9",
            color: "#fff",
            padding: "12px 30px",
            border: "none",
            borderRadius: "5px",
            fontSize: "16px",
            cursor: "pointer",
            boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)",
            transition: "0.3s ease",
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#0ea5e9")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#0ea5e9")}
        >
          Plan Your Trip Now
        </button> */}
      </div>
    </section>
  );
};

export default About;



