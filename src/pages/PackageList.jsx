// PackageList.js (Package Listing Page)
import React from 'react';
import { Link } from 'react-router-dom';
import './PackageList.css';

// Sample tour package data
const tourPackages = [
  {
    id: 1,
    title: "Kualalumpur to Shimla",
    description: "Experience the beauty of shimla",
    date: "15-11-2025 to 22-11-2025",
    duration: "8 days",
    price: "3950 RM",
    image: "https://www.easeindiatrip.com/blog/wp-content/uploads/2025/04/Himachal-Shimla-for-Snow-02.jpg",
    featured: false
  },
  {
    id: 2,
    title: "Kualalumpur to Varanasi",
    description: "Explore the historic and temples",
    date:"24-09-2025 to 28-09-2025",
    duration: "5 days",
    price: "2800 RM",
    image: "https://s7ap1.scene7.com/is/image/incredibleindia/ganga-river-crafts-hero?qlt=82&ts=1726674314518",
    featured: false
  },
    {
    id: 3,
    title: "Maldieves",
    description: "Explore the adventure",
    date:"24-10-2025 to 28-10-2025",
    duration: "4 days",
    price: "",
    image: "https://swastiktours.com/wp-content/uploads/2024/04/22.webp",
    featured: false
  },
];

function PackageList() {
  return (
    <div className="package-list">
       {/* <h2
          style={{
            fontSize: "25px",
            fontWeight: "bold",
            marginBottom: "64px",
            color: "#1f2937",
            marginTop:"30px",
            
          }}
        >
          Our tour{" "}
          <span style={{ color: "#0ea5e9" }}>
            packages
          </span>
        </h2> */}

      {/* Banner Image Section */}
      <div className="banner-container">
        <img 
          src="https://www.gokitetours.com/wp-content/uploads/2024/09/lakshadweep-tour-packages-from-india.webp" 
          alt="Travel Banner" 
          className="banner-image"
        />
        <div className="banner-overlay">
          <h1>Discover Amazing Destinations</h1>
          <p>Explore the world with our exclusive tour packages</p>
        </div>
      </div>
      
      <div className="container">
       
        <p className="subtitle">Choose from our carefully curated selection of tours</p>
        
        <div className="packages-grid">
          {tourPackages.map(pkg => (
            <div key={pkg.id} className={`package-card ${pkg.featured ? 'featured' : ''}`}>
              <div className="card-image">
                <img src={pkg.image} alt={pkg.title} />
                {pkg.featured && <span className="featured-badge">Featured</span>}
              </div>
              <div className="card-content">
                <h3>{pkg.title}</h3>
                <p>{pkg.description}</p>
                <p>{pkg.date}</p>
                <div className="package-details">
                  <span className="duration">{pkg.duration}</span>
                  <span className="price">{pkg.price}</span>
                </div>
                <Link to={`/package/${pkg.id}`} className="view-details-btn">
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PackageList;