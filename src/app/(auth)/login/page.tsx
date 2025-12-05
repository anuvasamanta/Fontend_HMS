"use client";
import { useState, useContext } from "react";
import { useRouter } from "next/navigation";
import { AuthContext } from "../../../hook/authContext";
import axios, { isAxiosError } from "axios";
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
  Envelope,
  Lock,
  Hospital,
  ShieldCheck,
  CalendarCheck,
  Star,
  Clock,
  Award,
  HeartPulse,
  PersonCheck,
} from "react-bootstrap-icons";

interface AlertState {
  show: boolean;
  message: string;
  type: "success" | "danger";
}

const LoginPage = () => {
  const router = useRouter();
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [alert, setAlert] = useState<AlertState>({
    show: false,
    message: "",
    type: "danger",
  });

  const showAlert = (message: string, type: "success" | "danger") => {
    setAlert({ show: true, message, type });
    setTimeout(() => setAlert((prev) => ({ ...prev, show: false })), 5000);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await axios.post("http://localhost:8400/auth/login", {
        email,
        password,
      });

      const { token, user } = response.data;
      login(token, user);
      showAlert("Login successful! Welcome back to HMS Hospitals.", "success");

      // Redirect after a short delay to show success message
      setTimeout(() => {
        router.push("/");
      }, 1500);
    } catch (err) {
      if (isAxiosError(err)) {
        const errorMessage =
          err.response?.data?.message ||
          "An error occurred. Please try again later.";
        setError(errorMessage);
        showAlert(errorMessage, "danger");
      }
    } finally {
      setLoading(false);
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
                    <PersonCheck size={36} className="text-white" />
                  </div>
                  <div>
                    <h1
                      className="fw-bold mb-2 display-5"
                      style={{ color: "#0053a6" }}
                    >
                      Welcome Back to HMS
                    </h1>
                    <p
                      className="lead text-muted mb-0"
                      style={{ fontSize: "1.25rem" }}
                    >
                      Access Your Personal Health Portal
                    </p>
                  </div>
                </div>

                {/* Trust Badges */}
                <Row className="justify-content-center mt-4">
                  <Col xs="auto" className="text-center mx-3">
                    <div className="d-flex align-items-center">
                      <ShieldCheck className="text-success me-2" size={20} />
                      <span
                        className="fw-semibold"
                        style={{ color: "#0053a6" }}
                      >
                        Secure Patient Portal
                      </span>
                    </div>
                  </Col>
                  <Col xs="auto" className="text-center mx-3">
                    <div className="d-flex align-items-center">
                      <Clock className="text-primary me-2" size={20} />
                      <span
                        className="fw-semibold"
                        style={{ color: "#0053a6" }}
                      >
                        24/7 Access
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
                      Portal Features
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
                          Medical Records
                        </h6>
                        <small className="text-muted">
                          Access your complete health history
                        </small>
                      </div>
                    </div>

                    <div className="mb-4 d-flex align-items-start">
                      <div
                        className="p-2 rounded me-3 shadow-sm"
                        style={{ backgroundColor: "#e6ffe6" }}
                      >
                        <CalendarCheck size={20} style={{ color: "#008000" }} />
                      </div>
                      <div>
                        <h6
                          className="fw-semibold mb-1"
                          style={{ color: "#0053a6" }}
                        >
                          Appointments
                        </h6>
                        <small className="text-muted">
                          Manage your doctor visits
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
                          Prescriptions
                        </h6>
                        <small className="text-muted">
                          Digital prescription records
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
                          Lab Reports
                        </h6>
                        <small className="text-muted">
                          View test results online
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
                          Health Tracking
                        </h6>
                        <small className="text-muted">
                          Monitor your health metrics
                        </small>
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </Col>

              {/* Login Form */}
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
                        Access Patient Portal
                      </h4>
                      <p className="text-muted">
                        Sign in to your HMS medical account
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
                            ? "✓ Login Successful"
                            : "⚠ Login Error"}
                        </Alert.Heading>
                        {alert.message}
                      </div>
                    </Alert>

                    <Form onSubmit={handleSubmit}>
                      <Form.Group className="mb-4">
                        <Form.Label className="fw-semibold text-dark">
                          <Envelope className="me-2" size={16} />
                          Email Address *
                        </Form.Label>
                        <Form.Control
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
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

                      <Form.Group className="mb-4">
                        <Form.Label className="fw-semibold text-dark">
                          <Lock className="me-2" size={16} />
                          Password *
                        </Form.Label>
                        <InputGroup>
                          <Form.Control
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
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
                      </Form.Group>

                      {/* <div className="d-flex justify-content-between align-items-center mb-4">
                        <Form.Check 
                          type="checkbox" 
                          id="remember-me"
                          label="Remember me"
                          className="text-muted"
                        />
                        <a 
                          href="/forgot-password" 
                          className="text-decoration-none fw-semibold"
                          style={{ color: '#0053a6' }}
                        >
                          Forgot Password?
                        </a>
                      </div> */}

                      <Button
                        variant="primary"
                        type="submit"
                        className="w-100 py-3 fw-bold border-0 mt-2"
                        disabled={loading}
                        style={{
                          borderRadius: "12px",
                          background:
                            "linear-gradient(135deg, #0053a6 0%, #0073e6 100%)",
                          fontSize: "1.1rem",
                          boxShadow: "0 4px 15px rgba(0, 83, 166, 0.3)",
                        }}
                      >
                        {loading ? (
                          <>
                            <Spinner
                              animation="border"
                              size="sm"
                              className="me-2"
                            />
                            Accessing Portal...
                          </>
                        ) : (
                          <>
                            <PersonCheck className="me-2" />
                            Sign In to Portal
                          </>
                        )}
                      </Button>
                    </Form>

                    <div className="text-center mt-4 pt-3 border-top">
                      <small className="text-muted">
                        New to HMS Hospitals?{" "}
                        <a
                          href="/register"
                          className="text-decoration-none fw-bold"
                          style={{ color: "#0053a6" }}
                        >
                          Create Medical Account
                        </a>
                      </small>
                    </div>

                    {/* Quick Links */}
                    <div className="text-center mt-3">
                      <small className="text-muted">
                        <a
                          href="/staff-login"
                          className="text-decoration-none me-3"
                          style={{ color: "#0053a6" }}
                        >
                          Staff Login
                        </a>
                        •
                        {/* <a 
                          href="/emergency" 
                          className="text-decoration-none mx-3"
                          style={{ color: '#dc3545' }}
                        >
                          Emergency Access
                        </a>
                        
                        <a 
                          href="/help" 
                          className="text-decoration-none ms-3"
                          style={{ color: '#0053a6' }}
                        >
                          Need Help?
                        </a> */}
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

export default LoginPage;
