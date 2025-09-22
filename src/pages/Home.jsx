import React from "react";
import Hero from "../components/Hero";
import { services } from "../data";
import ServiceCard from "../components/ServiceCard";
import Whybook from "../components/Whybook";
import BENIFIT from "../components/BENIFIT.JSX";
import WhatsAppButton from "../components/WhatsAppButton";



const Home = () => {
  
  return (
    <div>
      <Hero />
      <section className="services">
                <h2
          style={{
            fontSize: "32px",
            fontWeight: "bold",
            marginBottom: "64px",
            color: "#1f2937",
          }}
        >
          Our{" "}
          <span style={{ color: "#0ea5e9" }}>
            Service
          </span>
        </h2>
        <div className="service-cards">
          {services.map((service) => (
            <ServiceCard key={service.id} {...service} />

          ))}
        </div>
      </section>
      <BENIFIT/>
      <Whybook/>
      <WhatsAppButton/>
    </div>
  );
};

export default Home;






