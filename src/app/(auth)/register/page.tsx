"use client";
import { User } from "@/interface/auth";
import axios, { isAxiosError } from "axios";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Card,
  Alert,
  Spinner,
  InputGroup,
  Navbar,
  Nav,
} from "react-bootstrap";
import {
  Eye,
  EyeSlash,
  Person,
  Envelope,
  Telephone,
  GeoAlt,
  Lock,
  Hospital,
  ShieldCheck,
  CalendarCheck,
  Star,
  Clock,
  Award,
  HeartPulse,
} from "react-bootstrap-icons";

interface AlertState {
  show: boolean;
  message: string;
  type: "success" | "danger";
}

const RegisterPage = () => {
  const api = "http://localhost:8400/auth/register";
  const router = useRouter();
  const [user, setUser] = useState<User>({
    name: "",
    email: "",
    phone: "",
    location: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [alert, setAlert] = useState<AlertState>({
    show: false,
    message: "",
    type: "success",
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const showAlert = (message: string, type: "success" | "danger") => {
    setAlert({ show: true, message, type });
    setTimeout(() => setAlert((prev) => ({ ...prev, show: false })), 5000);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);

    try {
      const formData = {
        name: user.name.trim(),
        email: user.email.trim(),
        phone: user.phone.trim(),
        location: user.location.trim(),
        password: user.password,
      };

      const response = await axios.post(api, formData);
      console.log("response", response.data.message);

      showAlert(
        response.data.message ||
          "Registration successful! Welcome to HMS Hospitals family.",
        "success"
      );
      setUser({ name: "", email: "", phone: "", location: "", password: "" });
      router.push("/verify");
    } catch (err) {
      if (isAxiosError(err)) {
        console.log("error occurred", err);
        const errorMessage =
          err.response?.data?.message ||
          "Registration failed. Please try again.";
        showAlert(errorMessage, "danger");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #f0f8ff 0%, #e6f3ff 50%, #f0f8ff 100%)",
        paddingTop: "80px",
      }}
    >
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col md={10} lg={8} xl={12}>
            {/* Apollo Hospitals Hero Section */}
            <Row className="mb-5">
              <Col className="text-center">
                <div className="d-flex justify-content-center align-items-center mb-4">
                  <div
                    className="p-3 rounded-circle me-3 shadow"
                    style={{
                      background:
                        "linear-gradient(135deg, #0053a6 0%, #0073e6 100%)",
                    }}
                  >
                    <HeartPulse size={36} className="text-white" />
                  </div>
                  <div>
                    <h1
                      className="fw-bold mb-2 display-5"
                      style={{ color: "#0053a6" }}
                    >
                      Join HMS Hospitals
                    </h1>
                    <p
                      className="lead text-muted mb-0"
                      style={{ fontSize: "1.25rem" }}
                    >
                      India's Most Trusted Healthcare Network
                    </p>
                  </div>
                </div>

                {/* Trust Badges */}
                <Row className="justify-content-center mt-4">
                  <Col xs="auto" className="text-center mx-3">
                    <div className="d-flex align-items-center">
                      <Award className="text-warning me-2" size={20} />
                      <span
                        className="fw-semibold"
                        style={{ color: "#0053a6" }}
                      >
                        40+ Years of Excellence
                      </span>
                    </div>
                  </Col>
                  <Col xs="auto" className="text-center mx-3">
                    <div className="d-flex align-items-center">
                      <Star className="text-warning me-2" size={20} />
                      <span
                        className="fw-semibold"
                        style={{ color: "#0053a6" }}
                      >
                        70+ Hospitals Nationwide
                      </span>
                    </div>
                  </Col>
                </Row>
              </Col>
            </Row>

            <Row className="justify-content-center">
              {/* Benefits Section */}
              <Col md={5} lg={4} className="mb-4">
                <Card
                  className="h-100 border-0 shadow-lg"
                  style={{
                    borderRadius: "20px",
                    background:
                      "linear-gradient(135deg, #ffffff 0%, #f8fbff 100%)",
                    border: "1px solid rgba(0, 83, 166, 0.1)",
                  }}
                >
                  <Card.Body className="p-4">
                    <h5
                      className="fw-bold mb-4 text-center"
                      style={{ color: "#0053a6" }}
                    >
                      <CalendarCheck className="me-2" />
                      Why Choose HMS?
                    </h5>

                    <div className="mb-4 d-flex align-items-start">
                      <div
                        className="p-2 rounded me-3 shadow-sm"
                        style={{ backgroundColor: "#e6f2ff" }}
                      >
                        <Hospital size={20} style={{ color: "#0053a6" }} />
                      </div>
                      <div>
                        <h6
                          className="fw-semibold mb-1"
                          style={{ color: "#0053a6" }}
                        >
                          24/7 Emergency Care
                        </h6>
                        <small className="text-muted">
                          Round-the-clock medical assistance
                        </small>
                      </div>
                    </div>

                    <div className="mb-4 d-flex align-items-start">
                      <div
                        className="p-2 rounded me-3 shadow-sm"
                        style={{ backgroundColor: "#e6ffe6" }}
                      >
                        <ShieldCheck size={20} style={{ color: "#008000" }} />
                      </div>
                      <div>
                        <h6
                          className="fw-semibold mb-1"
                          style={{ color: "#0053a6" }}
                        >
                          Digital Health Records
                        </h6>
                        <small className="text-muted">
                          Secure, encrypted medical data
                        </small>
                      </div>
                    </div>

                    <div className="mb-4 d-flex align-items-start">
                      <div
                        className="p-2 rounded me-3 shadow-sm"
                        style={{ backgroundColor: "#fff0e6" }}
                      >
                        <Award size={20} style={{ color: "#ff6b00" }} />
                      </div>
                      <div>
                        <h6
                          className="fw-semibold mb-1"
                          style={{ color: "#0053a6" }}
                        >
                          Expert Specialists
                        </h6>
                        <small className="text-muted">
                          India's top medical professionals
                        </small>
                      </div>
                    </div>

                    <div className="mb-4 d-flex align-items-start">
                      <div
                        className="p-2 rounded me-3 shadow-sm"
                        style={{ backgroundColor: "#f0e6ff" }}
                      >
                        <Clock size={20} style={{ color: "#6a0dad" }} />
                      </div>
                      <div>
                        <h6
                          className="fw-semibold mb-1"
                          style={{ color: "#0053a6" }}
                        >
                          Quick Appointments
                        </h6>
                        <small className="text-muted">
                          Easy online booking system
                        </small>
                      </div>
                    </div>

                    <div className="d-flex align-items-start">
                      <div
                        className="p-2 rounded me-3 shadow-sm"
                        style={{ backgroundColor: "#ffe6f0" }}
                      >
                        <HeartPulse size={20} style={{ color: "#e60073" }} />
                      </div>
                      <div>
                        <h6
                          className="fw-semibold mb-1"
                          style={{ color: "#0053a6" }}
                        >
                          Comprehensive Care
                        </h6>
                        <small className="text-muted">
                          End-to-end healthcare solutions
                        </small>
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </Col>

              {/* Registration Form */}
              <Col md={7} lg={6}>
                <Card
                  className="border-0 shadow-lg"
                  style={{
                    borderRadius: "20px",
                    background:
                      "linear-gradient(135deg, #ffffff 0%, #f8fbff 100%)",
                    border: "1px solid rgba(0, 83, 166, 0.1)",
                  }}
                >
                  <Card.Body className="p-4 p-lg-5">
                    <div className="text-center mb-4">
                      <h4 className="fw-bold" style={{ color: "#0053a6" }}>
                        Create Your Medical Account
                      </h4>
                      <p className="text-muted">
                        Join 10 million+ patients who trust HMS
                      </p>
                    </div>

                    {/* Alert Component */}
                    <Alert
                      show={alert.show}
                      variant={alert.type}
                      className="mb-4 border-0"
                      style={{
                        borderRadius: "12px",
                        background:
                          alert.type === "success"
                            ? "linear-gradient(135deg, #00a86b, #00cc88)"
                            : "linear-gradient(135deg, #ff4444, #ff6666)",
                      }}
                      dismissible
                      onClose={() =>
                        setAlert((prev) => ({ ...prev, show: false }))
                      }
                    >
                      <div className="text-white">
                        <Alert.Heading className="h6 mb-1 fw-bold">
                          {alert.type === "success"
                            ? "✓ Registration Successful"
                            : "⚠ Registration Error"}
                        </Alert.Heading>
                        {alert.message}
                      </div>
                    </Alert>

                    <Form onSubmit={handleSubmit}>
                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label className="fw-semibold text-dark">
                              <Person className="me-2" size={16} />
                              Full Name *
                            </Form.Label>
                            <Form.Control
                              type="text"
                              name="name"
                              value={user.name}
                              onChange={handleChange}
                              placeholder="Enter patient's full name"
                              required
                              className="py-3 border-0 shadow-sm"
                              style={{
                                borderRadius: "12px",
                                backgroundColor: "#f8f9fa",
                                fontSize: "0.95rem",
                              }}
                            />
                          </Form.Group>
                        </Col>

                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label className="fw-semibold text-dark">
                              <Envelope className="me-2" size={16} />
                              Email Address *
                            </Form.Label>
                            <Form.Control
                              type="email"
                              name="email"
                              value={user.email}
                              onChange={handleChange}
                              placeholder="patient@example.com"
                              required
                              className="py-3 border-0 shadow-sm"
                              style={{
                                borderRadius: "12px",
                                backgroundColor: "#f8f9fa",
                                fontSize: "0.95rem",
                              }}
                            />
                          </Form.Group>
                        </Col>
                      </Row>

                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label className="fw-semibold text-dark">
                              <Telephone className="me-2" size={16} />
                              Phone Number *
                            </Form.Label>
                            <Form.Control
                              type="tel"
                              name="phone"
                              value={user.phone}
                              onChange={handleChange}
                              placeholder="+91 98765 43210"
                              required
                              className="py-3 border-0 shadow-sm"
                              style={{
                                borderRadius: "12px",
                                backgroundColor: "#f8f9fa",
                                fontSize: "0.95rem",
                              }}
                            />
                          </Form.Group>
                        </Col>

                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label className="fw-semibold text-dark">
                              <GeoAlt className="me-2" size={16} />
                              City *
                            </Form.Label>
                            <Form.Control
                              type="text"
                              name="location"
                              value={user.location}
                              onChange={handleChange}
                              placeholder="Enter your city"
                              required
                              className="py-3 border-0 shadow-sm"
                              style={{
                                borderRadius: "12px",
                                backgroundColor: "#f8f9fa",
                                fontSize: "0.95rem",
                              }}
                            />
                          </Form.Group>
                        </Col>
                      </Row>

                      <Form.Group className="mb-4">
                        <Form.Label className="fw-semibold text-dark">
                          <Lock className="me-2" size={16} />
                          Password *
                        </Form.Label>
                        <InputGroup>
                          <Form.Control
                            type={showPassword ? "text" : "password"}
                            name="password"
                            value={user.password}
                            onChange={handleChange}
                            placeholder="Create secure password"
                            required
                            className="py-3 border-0 shadow-sm"
                            style={{
                              borderRadius: "12px",
                              backgroundColor: "#f8f9fa",
                              fontSize: "0.95rem",
                            }}
                          />
                          <Button
                            variant="outline-secondary"
                            onClick={togglePasswordVisibility}
                            className="border-0 shadow-sm"
                            style={{
                              borderRadius: "0 12px 12px 0",
                              backgroundColor: "#f8f9fa",
                            }}
                          >
                            {showPassword ? (
                              <EyeSlash size={18} />
                            ) : (
                              <Eye size={18} />
                            )}
                          </Button>
                        </InputGroup>
                        <Form.Text className="text-muted">
                          Minimum 8 characters with letters and numbers
                        </Form.Text>
                      </Form.Group>

                      <Button
                        variant="primary"
                        type="submit"
                        className="w-100 py-3 fw-bold border-0 mt-2"
                        disabled={isLoading}
                        style={{
                          borderRadius: "12px",
                          background:
                            "linear-gradient(135deg, #0053a6 0%, #0073e6 100%)",
                          fontSize: "1.1rem",
                          boxShadow: "0 4px 15px rgba(0, 83, 166, 0.3)",
                        }}
                      >
                        {isLoading ? (
                          <>
                            <Spinner
                              animation="border"
                              size="sm"
                              className="me-2"
                            />
                            Creating HMS Account...
                          </>
                        ) : (
                          <>
                            <ShieldCheck className="me-2" />
                            Create HMS Account
                          </>
                        )}
                      </Button>
                    </Form>

                    <div className="text-center mt-4 pt-3 border-top">
                      <small className="text-muted">
                        Already have an HMS account?{" "}
                        <a
                          href="/login"
                          className="text-decoration-none fw-bold"
                          style={{ color: "#0053a6" }}
                        >
                          Access Patient Portal
                        </a>
                      </small>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default RegisterPage;
