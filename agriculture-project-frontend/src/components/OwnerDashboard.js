import React from "react";
import ownerdashboardImage from '../images/ownerdashboard.jpg';

const OwnerDashboard = () => {
  const backgroundStyle = {
    backgroundImage: `url(${ownerdashboardImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    height: "100vh",
    position: "relative",
    backgroundColor: "#f0f0f0",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  };

  const contentStyle = {
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    color: "white",
    padding: "30px",
    borderRadius: "10px",
    textAlign: "center",
    zIndex: 1,
    maxWidth: "600px",
    width: "100%",
    marginTop: "-150px",
  };

  const sectionStyle = {
    backgroundColor: "#fffaf2",
    padding: "30px",
    borderRadius: "10px",
    marginTop: "50px",
    marginBottom: "100px",
    textAlign: "center",
  };

  const floatingButtonStyle = {
    position: "absolute",
    top: "20px",
    right: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    zIndex: 2,
  };

  const buttonStyle = {
    backgroundColor: "#f5c8c0",
    padding: "10px 15px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    color: "brown",
    boxShadow: "0px 2px 8px rgba(0,0,0,0.2)",
    border: "none",
    transition: "all 0.3s ease",
  };

  return (
    <div style={{ backgroundColor: "#f0f0f0" }}>
      <div style={backgroundStyle}>
        {/* Floating Buttons */}
        <div style={floatingButtonStyle}>
          <button
            style={buttonStyle}
            onClick={() => document.getElementById("about-section").scrollIntoView({ behavior: "smooth" })}
          >
            ℹ️ About
          </button>
          <button
            style={buttonStyle}
            onClick={() => document.getElementById("contact-section").scrollIntoView({ behavior: "smooth" })}
          >
            📞 Contact
          </button>
        </div>

        {/* Dashboard Content */}
        <div style={contentStyle}>
          <h2>Welcome, Super Owner!</h2>
          <h3>Ready to make your machinery work harder than ever?</h3>
          <p>
            You’ve got the machines, we’ve got the farmers. Track your rentals, 
            keep your gear in check, and let’s make some money! Your machinery 
            is just waiting for a farmer to rent it – don’t let them wait too long!
          </p>
        </div>
      </div>

      {/* About Section */}
      <div id="about-section" style={sectionStyle}>
        <h3>About AgroRent Royal</h3>
        <p>
          AgroRent Royal is a cutting-edge platform designed to bridge the gap between farmers and machinery owners. Our mission is to make agriculture more efficient, accessible, and affordable by offering an easy-to-use machinery rental service. Farmers can easily access high-quality agricultural equipment without the heavy investment, while machinery owners can generate additional income by renting out their machinery.
        </p>
        <p>
          Whether you're a farmer in need of specialized equipment for planting, harvesting, or maintenance, or an owner looking to make your machinery available to others, AgroRent Royal provides a seamless solution.
        </p>
        <h4>Key Features:</h4>
        <ul>
          <li><strong>Machinery Rentals:</strong> Rent agricultural machinery for short-term or long-term use.</li>
          <li><strong>Owner and Farmer Dashboards:</strong> Owners can list machinery for rent, and farmers can browse and rent equipment with ease.</li>
          <li><strong>Secure Transactions:</strong> Safe, encrypted storage for all transaction and user data.</li>
          <li><strong>User-Friendly Design:</strong> A premium, mobile-responsive platform designed for easy navigation.</li>
        </ul>
        <p>
          At AgroRent Royal, we're committed to supporting sustainable agriculture by making modern farming tools available to everyone, no matter the scale of operation. Join us and experience a smarter way to farm!
        </p>
      </div>

      {/* Contact Section */}
      <div id="contact-section" style={sectionStyle}>
        <h3>Contact Us</h3>
        <p>
          We would love to hear from you! If you have any questions, comments, or feedback, feel free to reach out to us.
        </p>
        <h4>Get in Touch:</h4>
        <ul>
          <li><strong>Email:</strong> basavarajgouda2102@gmail.com , ushasrgouda@gmail.com</li>
          <li><strong>Phone:</strong> +91 (636) 196-2102</li>
          <li><strong>Address:</strong> 123 Farm Lane, Greenfield, Country</li>
        </ul>
        <p>
          Our team is available to assist you with any inquiries you may have. Your experience matters to us, and we're here to help!
        </p>
      </div>
    </div>
  );
};

export default OwnerDashboard;
