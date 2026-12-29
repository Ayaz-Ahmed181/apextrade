import React from "react";

// A reusable component to render the side-by-side link and list layout
const InfoBlock = ({ title, link, items }) => (
  <div className="col-12 col-lg-6 d-flex justify-content-center mb-5 mb-lg-0">
    {/* Flexbox container to place the link and list side-by-side */}
    <div className="d-flex flex-column flex-md-row align-items-md-center gap-4">
      
      {/* The Blue Link */}
      <a href={link} className="fs-5 fw-bold text-primary text-decoration-none text-nowrap">
        {title}
      </a>
      
      {/* The Bulleted List */}
      <ul className="text-secondary mb-0" style={{ maxWidth: "320px", fontSize: "0.95rem" }}>
        {items.map((item, index) => (
          <li key={index} className={index !== items.length - 1 ? "mb-3" : ""}>
            {item}
          </li>
        ))}
      </ul>

    </div>
  </div>
);

function Brokerage() {
  // Data arrays keep the JSX clean and easy to update later
  const calculatorItems = [
    "Calculate exact brokerage and regulatory taxes.",
    "Compare intraday vs. delivery profit margins.",
    "Includes STT, stamp duty, and GST breakdown."
  ];

  const chargesItems = [
    "Zero account opening and maintenance fees.",
    "Free equity delivery investments.",
    "Flat ₹20 per order for Intraday and F&O."
  ];

  return (
    <div className="container py-5 mt-5">
      <div className="row align-items-center">
        
        <InfoBlock 
          title="Brokerage calculator" 
          link="#" 
          items={calculatorItems} 
        />
        
        <InfoBlock 
          title="List of charges" 
          link="#" 
          items={chargesItems} 
        />

      </div>
    </div>
  );
}

export default Brokerage;