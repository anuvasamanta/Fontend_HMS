"use client";
import React, { useState } from "react";
import axios, { isAxiosError } from "axios";
import { useRouter } from "next/navigation";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Card,
  Alert,
  Spinner,
  Navbar,
  Nav,
} from "react-bootstrap";
import {
  Envelope,
  ShieldCheck,
  Key,
  CheckCircle,
  Hospital,
  Clock,
  ArrowCounterclockwise,
} from "react-bootstrap-icons";

const VerifyEmail = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      const response = await axios.post("http://localhost:8400/auth/verify", {
        email,
        otp,
      });

      if (response.data.status) {
        setSuccess(true);
        setTimeout(() => {
          router.push("/login");
        }, 2000);
      } else {
        setError(response.data.message);
      }
    } catch (err) {
      if (isAxiosError(err)) {
        if (err.response) {
          setError(err.response.data.message);
        } else {
          setError("An error occurred. Please try again later.");
        }
      }
    } finally {
      setLoading(false);
    }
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
          <Col md={8} lg={6} xl={5}>
            <Card
              className="border-0 shadow-lg"
              style={{
                borderRadius: "20px",
                background: "linear-gradient(135deg, #ffffff 0%, #f8fbff 100%)",
                border: "1px solid rgba(0, 83, 166, 0.1)",
              }}
            >
              <Card.Body className="p-4 p-lg-5">
                {/* Header Section */}
                <div className="text-center mb-4">
                  <div
                    className="p-3 rounded-circle d-inline-flex mb-3 shadow"
                    style={{
                      background:
                        "linear-gradient(135deg, #0053a6 0%, #0073e6 100%)",
                    }}
                  >
                    <ShieldCheck size={36} className="text-white" />
                  </div>
                  <h4 className="fw-bold" style={{ color: "#0053a6" }}>
                    Verify Your Email
                  </h4>
                  <p className="text-muted">
                    Enter your email and the OTP sent to your inbox
                  </p>
                </div>

                {/* Success Alert */}
                {success && (
                  <Alert
                    variant="success"
                    className="border-0 mb-4"
                    style={{
                      borderRadius: "12px",
                      background: "linear-gradient(135deg, #00a86b, #00cc88)",
                    }}
                  >
                    <div className="text-white">
                      <Alert.Heading className="h6 mb-1 fw-bold">
                        <CheckCircle className="me-2" />
                        Email Verified Successfully!
                      </Alert.Heading>
                      Redirecting to login page...
                    </div>
                  </Alert>
                )}

                {/* Error Alert */}
                {error && (
                  <Alert
                    variant="danger"
                    className="border-0 mb-4"
                    style={{
                      borderRadius: "12px",
                      background: "linear-gradient(135deg, #ff4444, #ff6666)",
                    }}
                  >
                    <div className="text-white">
                      <Alert.Heading className="h6 mb-1 fw-bold">
                        Verification Error
                      </Alert.Heading>
                      {error}
                    </div>
                  </Alert>
                )}

                <Form onSubmit={handleSubmit}>
                  {/* Email Field */}
                  <Form.Group className="mb-4">
                    <Form.Label className="fw-semibold text-dark">
                      <Envelope className="me-2" size={16} />
                      Email Address *
                    </Form.Label>
                    <Form.Control
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="patient@example.com"
                      className="py-3 border-0 shadow-sm"
                      style={{
                        borderRadius: "12px",
                        backgroundColor: "#f8f9fa",
                        fontSize: "0.95rem",
                      }}
                    />
                  </Form.Group>

                  {/* OTP Field */}
                  <Form.Group className="mb-4">
                    <Form.Label className="fw-semibold text-dark">
                      <Key className="me-2" size={16} />
                      Verification Code *
                    </Form.Label>
                    <Form.Control
                      type="text"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      required
                      placeholder="Enter 6-digit OTP"
                      className="py-3 border-0 shadow-sm text-center fw-bold"
                      style={{
                        borderRadius: "12px",
                        backgroundColor: "#f8f9fa",
                        fontSize: "1.1rem",
                        letterSpacing: "2px",
                      }}
                    />
                    <Form.Text className="text-muted">
                      <Clock className="me-1" size={12} />
                      Check your email for the 6-digit verification code
                    </Form.Text>
                  </Form.Group>

                  {/* Verify Button */}
                  <Button
                    variant="primary"
                    type="submit"
                    className="w-100 py-3 fw-bold border-0"
                    disabled={loading}
                    style={{
                      borderRadius: "12px",
                      background: loading
                        ? "linear-gradient(135deg, #cccccc 0%, #999999 100%)"
                        : "linear-gradient(135deg, #0053a6 0%, #0073e6 100%)",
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
                        Verifying...
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="me-2" />
                        Verify Email
                      </>
                    )}
                  </Button>
                </Form>

                {/* Additional Help Section */}
                {/* <div className="text-center mt-4 pt-3 border-top">
                  <small className="text-muted">
                    Didn't receive the code?{' '}
                    <a 
                      href="/resend-otp" 
                      className="text-decoration-none fw-semibold"
                      style={{ color: '#0053a6' }}
                    >
                      Resend OTP
                    </a>
                  </small>
                </div>

                <div className="text-center mt-3">
                  <small className="text-muted">
                    Need help?{' '}
                    <a 
                      href="/contact-support" 
                      className="text-decoration-none fw-semibold"
                      style={{ color: '#0053a6' }}
                    >
                      Contact Support
                    </a>
                  </small>
                </div> */}
              </Card.Body>
            </Card>

            {/* Security Notice */}
            <div className="text-center mt-4">
              <div className="d-flex align-items-center justify-content-center">
                <ShieldCheck className="me-2 text-success" size={16} />
                <small className="text-muted">
                  Your email verification is secured with Apollo's encryption
                </small>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default VerifyEmail;
