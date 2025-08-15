import React from "react";
import About from "./photo.jpg"; // Your image
import Resume from "./Resume_Tejas.pdf"; // Your resume file

export default function App() {
  const sectionStyle = { padding: "40px", background: "#fafafa" };
  const contentStyle = { display: "flex", alignItems: "center", gap: "20px", flexWrap: "wrap" };
  const imgStyle = { width: "200px", height: "200px", borderRadius: "50%", objectFit: "cover" };
  const textStyle = { fontSize: "16px", lineHeight: "1.6", color: "#333", maxWidth: "500px" };
  const buttonStyle = {
    padding: "10px 20px",
    background: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    marginTop: "15px",
    fontSize: "16px"
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", background: "#fafafa", margin: 0, padding: 0 }}>
      
      {/* Animated Heading */}
      <h1 style={{
        textAlign: "center",
        fontSize: "36px",
        fontWeight: "bold",
        margin: "20px 0",
        animation: "fadeInSlide 2s ease-out",
        color: "#333"
      }}>
        My Portfolio
      </h1>

      {/* Animation Styles */}
      <style>
        {`
          @keyframes fadeInSlide {
            0% {
              opacity: 0;
              transform: translateY(-30px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>

      {/* About Section */}
      <section id="about" style={{ ...sectionStyle, display: "flex", justifyContent: "center" }}>
  <div style={{ ...contentStyle, justifyContent: "center", textAlign: "center" }}>
    <img src={About} alt="About" style={imgStyle} />
    <div>
      <p style={{ ...textStyle, margin: "0 auto" }}>
        I’m a passionate Fullstack developer with experience in HTML, CSS, JavaScript, 
        and React. I love building beautiful and user-friendly interfaces that make 
        a difference.
      </p>

      {/* Download Resume Button */}
      <a href={Resume} download="Resume_Tejas.pdf">
        <button style={buttonStyle}>📄 Download Resume</button>
      </a>
    </div>
  </div>
</section>

      {/* Projects Section */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "20px",
        padding: "40px 20px",
        maxWidth: "1000px",
        margin: "0 auto"
      }}>
        <ProjectCard icon="JS" title="CAIRA" desc="A network monitoring tool used to manage cryptographic assets on basis of their IP addresses." />
        <ProjectCard icon="🐍" title="Library Management System" desc="A management system which can be used for handling the library functions remotely." />
        <ProjectCard icon="HTML" title="Amazon Clone" desc="Amazon - An ecommerce website clone using html, css and react." />
        <ProjectCard icon="JS" title="Stone Paper Scissor Game" desc="A well known stone paper scissor game using javascript." />
      </div>

      {/* Footer */}
      <footer style={{
        textAlign: "center",
        padding: "15px",
        fontSize: "14px",
        color: "#888",
        borderTop: "1px solid #ddd"
      }}>
        © 2025 All Rights Reserved.
      </footer>
    </div>
  );
}

function ProjectCard({ icon, title, desc }) {
  return (
    <div style={{
      background: "#fff",
      borderRadius: "12px",
      padding: "20px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.05)"
    }}>
      <div style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "10px" }}>
        {icon === "JS" ? (
          <span style={{
            background: "#fdd835",
            padding: "5px 8px",
            borderRadius: "4px",
            marginRight: "6px",
            fontSize: "14px",
            fontWeight: "bold"
          }}>JS</span>
        ) : icon === "HTML" ? (
          <span style={{
            background: "#e44d26",
            padding: "5px 8px",
            borderRadius: "4px",
            color: "#fff",
            marginRight: "6px",
            fontSize: "14px",
            fontWeight: "bold"
          }}>HTML</span>
        ) : (
          <span style={{
            fontSize: "18px",
            marginRight: "6px"
          }}>{icon}</span>
        )}
        {title}
      </div>
      <p style={{ fontSize: "14px", color: "#555", lineHeight: "1.4", marginBottom: "15px" }}>
        {desc}
      </p>
      <a href="/" style={{ fontSize: "14px", color: "#888", textDecoration: "none" }}>🔗</a>
    </div>
  );
}
