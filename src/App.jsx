import React, { useEffect } from "react";
import { Route, Switch, Link } from "react-router-dom";
import { ToastContainer } from "react-toastify";

import Register from "./components/authentication/Register";
import Login from "./components/authentication/Login";
import NavbarComponent from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import ContactUs from "./components/ContactUs";

import logo from "./components/sticker1.png";
import "./App.css";

import { useDispatch, useSelector } from "react-redux";
import { getUser } from "./redux/actionCreators/authActionCreators";

const App = () => {
  const dispatch = useDispatch();
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);

  useEffect(() => {
    if (!isLoggedIn) {
      dispatch(getUser());
    }
  }, [dispatch]);

  return (
    <div className="App">
      <ToastContainer position="bottom-right" />

      <Switch>
        <Route exact path={"/"}>
          <NavbarComponent />
          
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              alignItems: "center",
              minHeight: "calc(100vh - 80px)",
              padding: "30px 20px 20px 20px",
              textAlign: "center",
              boxSizing: "border-box",
            }}
          >
            <div style={{ maxWidth: "800px", width: "100%" }}>
              <h1 style={{ fontSize: "2.4rem", color: "#1a1a1a", marginBottom: "16px" }}>
                Welcome to file management system
              </h1>

              {/* Direct Contact Button directly on Homepage */}
              <div style={{ margin: "15px 0" }}>
                <Link
                  to="/contact"
                  style={{
                    backgroundColor: "#0dcaf0",
                    color: "#ffffff",
                    padding: "10px 24px",
                    borderRadius: "6px",
                    textDecoration: "none",
                    fontWeight: "bold",
                    fontSize: "1rem",
                    display: "inline-block",
                    boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
                  }}
                >
                  Contact Us Page →
                </Link>
              </div>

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
                  Hi, I’m <strong>Ankit Chander</strong>, a B.Tech Computer Science and Engineering student from Meerut. I built this file management application to offer an intuitive, fast, and seamless experience for uploading, viewing, and organizing your files securely in one place.
                </p>
              </div>
            </div>

            <div style={{ marginTop: "30px", paddingBottom: "10px" }}>
              <img
                src={logo}
                alt="File Management System Logo"
                style={{
                  maxHeight: "220px",
                  maxWidth: "90%",
                  width: "auto",
                  height: "auto",
                  display: "block",
                  margin: "0 auto",
                }}
              />
            </div>
          </div>
        </Route>

        <Route exact path="/contact" component={ContactUs} />
        <Route exact path="/login" component={() => <Login />} />
        <Route exact path="/signup" component={() => <Register />} />
        <Route path="/dashboard" component={Dashboard} />
      </Switch>
    </div>
  );
};

export default App;