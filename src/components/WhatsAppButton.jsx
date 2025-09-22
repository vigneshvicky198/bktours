import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import './WhatsAppButton.css'; // We'll create this CSS file next

const WhatsAppButton = () => {
  // Replace with your actual WhatsApp number (with country code, no spaces or special characters)
  const phoneNumber = '9884011999';
  const message = 'Hello! I would like to get more information.'; // Optional pre-filled message
  
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="whatsapp-button">
      <a 
        href={whatsappUrl} 
        target="_blank" 
        rel="noopener noreferrer"
        aria-label="Contact us on WhatsApp"
      >
        <FaWhatsapp className="whatsapp-icon" />
      </a>
    </div>
  );
};

export default WhatsAppButton;