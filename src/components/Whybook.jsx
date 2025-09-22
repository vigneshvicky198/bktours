import { useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

const faqs = [
  {
    question: "What destinations does BK Tours cover?",
    answer:
      "BK Tours offers curated domestic and international travel packages with unique experiences tailored for you.",
  },
  // {
  //   question: "How can I book a trip?",
  //   answer:
  //     "Booking is simple! Visit our website, select your package, and proceed to payment. You’ll receive instant confirmation.",
  // },
  {
    question: "Can I customize my travel itinerary?",
    answer:
      "Absolutely! We specialize in customized itineraries designed according to your preferences, travel style, and budget.",
  },
  {
    question: "What payment options are available?",
    answer:
      "We accept credit/debit cards, UPI, net banking, and other secure payment methods for your convenience.",
  },
  {
    question: "Is there 24/7 customer support?",
    answer:
      "Yes! Our dedicated support team is available round the clock to assist you during your journey.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      style={{
        backgroundColor: "#f9fafb",
        padding: "60px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "700px",
          margin: "0 auto",
          textAlign: "center",
          marginBottom: "30px",
          margintop:"", 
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
          Frequently Asked{" "}
          <span style={{ color: "#0ea5e9" }}>
            Question
          </span>
        </h2>
        <p style={{ color: "#4b5563", fontSize: "16px" }}>
          Get answers to common queries about BK Tours, bookings, and services.
        </p>
      </div>

      <div style={{ maxWidth: "700px", margin: "0 auto" }}>
        {faqs.map((faq, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #e5e7eb",
              borderRadius: "12px",
              marginBottom: "12px",
              backgroundColor: "#fff",
              boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
            }}
          >
            <button
              onClick={() => toggleFAQ(index)}
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "14px 20px",
                textAlign: "left",
                fontSize: "18px",
                fontWeight: "500",
                color: "#1f2937",
                backgroundColor: "transparent",
                border: "none",
                cursor: "pointer",
                
              }}
            >
              {faq.question}
              {openIndex === index ? (
                <FiChevronUp style={{ color: "#2563eb" }} size={22} />
              ) : (
                <FiChevronDown size={22} />
              )}
            </button>

            {openIndex === index && (
              <div
                style={{
                  padding: "0 20px 14px",
                  color: "#4b5563",
                  borderTop: "1px solid #e5e7eb",
                  fontSize: "16px",
                  lineHeight: "1.6",      
                }}
              >
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
