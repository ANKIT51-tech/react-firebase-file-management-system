import React from "react";
import NavbarComponent from "./Navbar";

const ContactUs = () => {
  return (
    <>
      <NavbarComponent />
      <div className="container my-5">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card shadow-sm border-0 rounded-3 p-4">
              <h2 className="text-center mb-4 fw-bold text-dark">Contact Us</h2>

              {/* Personal Details Card */}
              <div className="bg-light p-3 rounded mb-4 border">
                <h5 className="fw-bold text-primary mb-3">Get in Touch</h5>
                
                <p className="mb-2">
                  <strong>Name:</strong> Ankit Chander
                </p>

                <p className="mb-0">
                  <strong>Address:</strong><br />
                  297/2 Indranagar First, Bishan Chowk,<br />
                  Near Hanuman Mandir, Meerut,<br />
                  Uttar Pradesh - 250002
                </p>
              </div>

              {/* Contact Form */}
              <form onSubmit={(e) => e.preventDefault()}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Your Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Your Email</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="name@example.com"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Message</label>
                  <textarea
                    className="form-control"
                    rows="4"
                    placeholder="Write your message here..."
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary w-100 fw-bold">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactUs;