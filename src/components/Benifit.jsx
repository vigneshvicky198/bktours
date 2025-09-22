import React from "react";
import { FaPlane, FaHotel, FaMapMarkedAlt } from "react-icons/fa";

const TravelBenefit = ({ icon, title, description }) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "16px",
        padding: "16px",
        borderRadius: "10px",
        backgroundColor: "#fff",
        
        boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
      }}
    >
      <div style={{ fontSize: "24px", color: "#0ea5e9" }}>{icon}</div>
      <div>
        <h3
          style={{
            fontSize: "20px",
            fontWeight: "bold",
            marginBottom: "6px",
            color: "#333",
          }}
        >
          {title}
        </h3>
        <p style={{ fontSize: "16px", color: "#555" }}>{description}</p>
      </div>
    </div>
  );
};

export default function TravelSection() {
  return (
    <section
      style={{
        padding: "80px 16px",
        backgroundColor: "#f9fafb",
      }}
    >
      <div
        style={{
          maxWidth: "960px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontSize: "32px",
            fontWeight: "bold",
            marginBottom: "64px",
            color: "#1f2937",
          }}
        >
          Why Travel{" "}
          <span style={{ color: "#0ea5e9" }}>
            With Us
          </span>
        </h2>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "32px",
          }}
        >
          <TravelBenefit
            icon={<FaPlane />}
            title="Affordable Flights"
            description="Get the best deals on domestic and international air tickets."
          />
          <TravelBenefit
            icon={<FaHotel />}
            title="Luxury Stays"
            description="Handpicked hotels and resorts to make your trip memorable."
          />
          <TravelBenefit
            icon={<FaMapMarkedAlt />}
            title="Personalized Itineraries"
            description="Explore top destinations with custom plans designed for you."
          />
        </div>
      </div>
    </section>
  );
}

