import React from "react";
import agriImage from '../images/agri.jpg';  // Import the image from the 'src/images' folder

const FarmerDashboard = () => {
  const backgroundStyle = {
    backgroundImage: `url(${agriImage})`, // Fixed syntax for template string
    backgroundSize: "cover",
    backgroundPosition: "center",
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  };

  const contentStyle = {
    backgroundColor: "rgba(0, 0, 0, 0.5)",  // Semi-transparent background to make text stand out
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

  const topRightButtons = {
    position: "absolute",
    top: "20px",
    right: "20px",
    display: "flex",
    gap: "10px",
    zIndex: 2,
  };

  const buttonStyle = {
    padding: "8px 16px",
    border: "none",
    borderRadius: "5px",
    backgroundColor: "#4CAF50",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div style={{ backgroundColor: "#f0f0f0", position: "relative" }}>
      {/* Top-right buttons */}
      <div style={topRightButtons}>
        <button style={buttonStyle} onClick={() => scrollToSection("about-section")}>
          ℹ️ About
        </button>
        <button style={buttonStyle} onClick={() => scrollToSection("contact-section")}>
          📞 Contact
        </button>
      </div>

      <div style={backgroundStyle}>
        <div style={contentStyle}>
          <h2>Welcome, Farmer!</h2>
          <h3>Have you ever struggled to find reliable machinery for your farm?</h3>
          <p>Our platform connects you with the best farming machinery, helping you improve productivity and reduce costs. Explore our options today and make your farming journey easier!</p>
        </div>
      </div>

      {/* About Section */}
      <div id="about-section" style={sectionStyle}>
        <h3>About AgroRent Royal</h3>
        <p>
          AgroRent Royal is a cutting-edge platform designed to bridge the gap between farmers and machinery owners...
        </p>
        <h4>Key Features:</h4>
        <ul>
          <li><strong>Machinery Rentals:</strong> Rent agricultural machinery for short-term or long-term use.</li>
          <li><strong>Owner and Farmer Dashboards:</strong> Owners can list machinery for rent, and farmers can browse and rent equipment with ease.</li>
          <li><strong>Secure Transactions:</strong> Safe, encrypted storage for all transaction and user data.</li>
          <li><strong>User-Friendly Design:</strong> A premium, mobile-responsive platform designed for easy navigation.</li>
        </ul>
        <p>
          At AgroRent Royal, we're committed to supporting sustainable agriculture by making modern farming tools available to everyone.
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
          Our team is available to assist you with any inquiries you may have. Your experience matters to us!
        </p>
      </div>
    </div>
  );
};

export default FarmerDashboard;
