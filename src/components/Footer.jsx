import React from "react";

const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: "#3baee4ff",
        color: "white",
        padding: "48px 16px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "32px",
        }}
      >
        {/* Brand Info */}
        <div>
          <h3
            style={{
              fontSize: "24px",
              fontWeight: "bold",
              backgroundImage: "linear-gradient(to right, white, #dbeafe)",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            BK Tours
          </h3>
          <p
            style={{
              color: "#e0f2fe",
              marginTop: "12px",
              marginBottom: "16px",
            }}
          >
            Your trusted travel partner for unforgettable trips, amazing holiday
            packages, and seamless booking experiences.
          </p>

  
        {/* Social Icons */}
      <div
        style={{
          display: "flex",
          justifyContent: "left",
          gap: "15px",
          marginBottom: "24px",
        }}
      >
        {/* Facebook */}
        <a
          href="#"
          style={{ color: "#e0f2fe", transition: "color 0.3s ease" }}
          onMouseOver={(e) => (e.currentTarget.style.color = "#38bdf8")}
          onMouseOut={(e) => (e.currentTarget.style.color = "#e0f2fe")}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            style={{ height: "26px", width: "26px" }}
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M22 12a10 10 0 10-11.5 9.9v-7H8v-2.9h2.5V9.5c0-2.5 1.5-3.9 3.7-3.9 1.1 0 2.2.2 2.2.2v2.5H15c-1.2 0-1.6.7-1.6 1.5v1.9H18l-.4 2.9h-2.6v7A10 10 0 0022 12z" />
          </svg>
        </a>

        {/* Instagram */}
        <a
          href="#"
          style={{ color: "#e0f2fe", transition: "color 0.3s ease" }}
          onMouseOver={(e) => (e.currentTarget.style.color = "#38bdf8")}
          onMouseOut={(e) => (e.currentTarget.style.color = "#e0f2fe")}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            style={{ height: "26px", width: "26px" }}
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M7.5 2h9A5.5 5.5 0 0122 7.5v9a5.5 5.5 0 01-5.5 5.5h-9A5.5 5.5 0 012 16.5v-9A5.5 5.5 0 017.5 2zm0 2A3.5 3.5 0 004 7.5v9A3.5 3.5 0 007.5 20h9a3.5 3.5 0 003.5-3.5v-9A3.5 3.5 0 0016.5 4h-9zM12 7a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6zm4.5-2.75a1.25 1.25 0 110 2.5 1.25 1.25 0 010-2.5z" />
          </svg>
        </a>

        {/* Twitter */}
        <a
          href="#"
          style={{ color: "#e0f2fe", transition: "color 0.3s ease" }}
          onMouseOver={(e) => (e.currentTarget.style.color = "#38bdf8")}
          onMouseOut={(e) => (e.currentTarget.style.color = "#e0f2fe")}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            style={{ height: "26px", width: "26px" }}
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.2 4.2 0 001.84-2.31 8.3 8.3 0 01-2.65 1 4.16 4.16 0 00-7.1 3.8A11.8 11.8 0 013 5.1a4.16 4.16 0 001.28 5.55 4.1 4.1 0 01-1.88-.52v.05a4.17 4.17 0 003.34 4.1 4.2 4.2 0 01-1.87.07 4.18 4.18 0 003.9 2.9A8.36 8.36 0 013 19.54a11.77 11.77 0 006.29 1.84c7.55 0 11.68-6.25 11.68-11.67 0-.18 0-.36-.01-.54A8.3 8.3 0 0022.46 6z" />
          </svg>
        </a>
      </div>
        </div>

        {/* Quick Links */}
        {/* <div>
          <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "16px" }}>Quick Links</h3>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {["Home", "About", "Service","Contact Us"].map((link) => (
              <li key={link} style={{ marginBottom: "8px" }}>
                <a
                  href="#"
                  style={{
                    color: "#e0f2fe",
                    textDecoration: "none",
                    transition: "0.3s",
                  }}
                  onMouseOver={(e) => (e.target.style.color = "#fff")}
                  onMouseOut={(e) => (e.target.style.color = "#e0f2fe")}
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div> */}

        {/* Resources */}
        {/* <div>
          <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "16px" }}>Travel Resources</h3>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {["Travel Guides", "Travel Blog", "Booking Tips", "Customer Support", "FAQs"].map((link) => (
              <li key={link} style={{ marginBottom: "8px" }}>
                <a
                  href="#"
                  style={{
                    color: "#e0f2fe",
                    textDecoration: "none",
                    transition: "0.3s",
                  }}
                  onMouseOver={(e) => (e.target.style.color = "#fff")}
                  onMouseOut={(e) => (e.target.style.color = "#e0f2fe")}
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div> */}

        {/* Newsletter */}
        <div>
          <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "16px" }}>Stay Updated</h3>
          <p style={{ color: "#e0f2fe", marginBottom: "16px" }}>
            Subscribe to our newsletter for the latest travel deals and holiday offers.
          </p>
          
          <div>
            <h4 style={{ fontWeight: "600", marginBottom: "8px" }}>Contact Us</h4>
            {/* <p style={{ color: "#e0f2fe" }}>support@bktours.com</p> */}
            <p style={{ color: "#e0f2fe" }}>+91 9884011999</p>
            <p style={{ color: "#e0f2fe" }}>+60 1431 49019</p>
          </div>
        </div>
      </div>

      
      <div
        style={{
          maxWidth: "1200px",
          margin: "32px auto 0",
          paddingTop: "16px",
          borderTop: "1px solid #7dd3fc",
          textAlign: "center",
          color: "#e0f2fe",
          
        }}
      >
        <p>© {new Date().getFullYear()} BK Tours. All rights reserved.</p>
        {/* <div style={{ display: "flex", justifyContent: "center", gap: "24px", marginTop: "12px" }}>
          {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((link) => (
            <a
              key={link}
              href="#"
              style={{
                color: "#e0f2fe",
                textDecoration: "none",
                transition: "0.3s",
              }}
              onMouseOver={(e) => (e.target.style.color = "#fff")}
              onMouseOut={(e) => (e.target.style.color = "#e0f2fe")}
            >
              {link}
            </a>
          ))}
        </div> */}
      </div>
    </footer>

    
  );
};

export default Footer;
