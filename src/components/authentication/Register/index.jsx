import React, { useEffect, useState } from "react";
import { Button, Col, Container, Form, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { Link, useHistory } from "react-router-dom";
import { toast } from "react-toastify";
import { registerUser } from "../../../redux/actionCreators/authActionCreators";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  // Eye toggle visibility states
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Password Requirement Checks
  const startsWithCapital = /^[A-Z]/.test(password);
  const hasMinLength = password.length >= 8;
  const hasNumber = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const dispatch = useDispatch();
  const history = useHistory();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !password || !confirmPassword)
      return toast.dark("Please fill in all fields!");

    if (password !== confirmPassword)
      return toast.dark("Passwords do not match!");

    if (!startsWithCapital) {
      return toast.dark("Password must start with a capital letter!");
    }

    if (!hasMinLength) {
      return toast.dark("Password must be of length 8 or more!");
    }

    if (!hasNumber || !hasSpecialChar) {
      return toast.dark(
        "Password must contain at least a number and a special character!"
      );
    }

    const data = {
      name,
      email,
      password,
    };

    dispatch(registerUser(data, setError));
  };

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
    if (isLoggedIn) {
      history.push("/dashboard");
    }
  }, [error, isLoggedIn, history]);

  return (
    <Container>
      <Row>
        <Col md="12">
          <h1 className="display-1 my-5 text-center">Register</h1>
        </Col>
        <Col md="5" className="mx-auto">
          <Form onSubmit={handleSubmit}>
            {/* Name Input */}
            <Form.Group controlId="formBasicName" className="mb-3">
              <Form.Control
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </Form.Group>

            {/* Email Input */}
            <Form.Group controlId="formBasicEmail" className="mb-3">
              <Form.Control
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Form.Group>

            {/* Password Input with Eye Toggle */}
            <Form.Group controlId="formBasicPassword" className="mb-2">
              <div style={{ position: "relative" }}>
                <Form.Control
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{ paddingRight: "45px" }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: "absolute",
                    right: "10px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontSize: "1.2rem",
                    lineHeight: 1,
                  }}
                  title={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>
            </Form.Group>

            {/* Password Requirement Guidelines */}
            <div
              className="p-3 mb-3 bg-light rounded border"
              style={{ fontSize: "0.85rem" }}
            >
              <p className="fw-bold mb-2 text-secondary">
                Password must meet the following:
              </p>
              <ul className="list-unstyled mb-0">
                <li
                  style={{ color: startsWithCapital ? "#28a745" : "#dc3545" }}
                >
                  {startsWithCapital ? "✓" : "✕"} Starts with a Capital letter
                  (A-Z)
                </li>
                <li style={{ color: hasMinLength ? "#28a745" : "#dc3545" }}>
                  {hasMinLength ? "✓" : "✕"} At least 8 characters long
                </li>
                <li style={{ color: hasNumber ? "#28a745" : "#dc3545" }}>
                  {hasNumber ? "✓" : "✕"} Contains at least 1 number (0-9)
                </li>
                <li style={{ color: hasSpecialChar ? "#28a745" : "#dc3545" }}>
                  {hasSpecialChar ? "✓" : "✕"} Contains at least 1 special
                  character (!@#$)
                </li>
              </ul>
            </div>

            {/* Confirm Password Input with Eye Toggle */}
            <Form.Group controlId="formBasicConfirmPassword" className="mb-3">
              <div style={{ position: "relative" }}>
                <Form.Control
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Re-type password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  style={{ paddingRight: "45px" }}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  style={{
                    position: "absolute",
                    right: "10px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontSize: "1.2rem",
                    lineHeight: 1,
                  }}
                  title={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                >
                  {showConfirmPassword ? "🙈" : "👁️"}
                </button>
              </div>
            </Form.Group>

            {/* Submit Button */}
            <Form.Group controlId="formBasicBtn" className="mt-3">
              <Button
                variant="primary"
                type="submit"
                className="form-control"
                block
              >
                Register
              </Button>
            </Form.Group>

            <p className="text-right d-flex align-items-center justify-content-end gap-2 ml-auto my-4">
              Already a Member?
              <Link to="/login" className="ml-2 text-decoration-none">
                Login
              </Link>
            </p>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default Register;