import React from "react";

const HomeComponent = () => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
        minHeight: "80vh",
        padding: "30px 20px 20px 20px",
        textAlign: "center",
        boxSizing: "border-box",
      }}
    >
      {/* Top Header & About Content */}
      <div style={{ maxWidth: "800px", width: "100%" }}>
        <h1 style={{ fontSize: "2.4rem", color: "#1a1a1a", marginBottom: "16px" }}>
          Welcome to File Management System
        </h1>

        <div
          style={{
            backgroundColor: "#f8f9fa",
            border: "1px solid #e9ecef",
            borderRadius: "10px",
            padding: "20px 24px",
            marginTop: "15px",
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.04)",
          }}
        >
          <h2 style={{ fontSize: "1.4rem", color: "#2c3e50", marginBottom: "10px" }}>
            About This Project
          </h2>
          <p style={{ fontSize: "1rem", color: "#555", lineHeight: "1.6", margin: "0 0 16px 0" }}>
            This platform provides a clean, secure, and structured environment for storing, managing, and organizing your digital files and folders effortlessly with real-time sync.
          </p>

          <hr style={{ border: "none", borderTop: "1px solid #e2e8f0", margin: "16px 0" }} />

          <h3 style={{ fontSize: "1.1rem", color: "#34495e", marginBottom: "8px" }}>
            A Few Words About Me
          </h3>
          <p style={{ fontSize: "0.95rem", color: "#666", lineHeight: "1.5", margin: 0 }}>
            Hi, I’m <strong>Ankit</strong>! I built this file management application to offer an intuitive, fast, and seamless experience for uploading, viewing, and organizing your files securely in one place.
          </p>
        </div>
      </div>

      {/* Bottom Logo */}
      <div style={{ marginTop: "20px", paddingBottom: "10px" }}>
        <img
          src="/sticker1.png"
          alt="File Management System Logo"
          onError={(e) => {
            e.target.style.display = 'none';
          }}
          style={{
            maxHeight: "200px",
            maxWidth: "90%",
            width: "auto",
            height: "auto",
            display: "block",
            margin: "0 auto",
          }}
        />
      </div>
    </div>
  );
};

export default HomeComponent;