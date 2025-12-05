"use client";

import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { useRouter } from "next/navigation";

export default function HmsFeatureSection() {
  const router = useRouter();

  const features = [
    {
      title: "24/7 Emergency Care",
      desc: "Instant emergency support with highly trained medical staff and rapid response teams.",
      icon: "🧑‍⚕️",
      link: "/emergency",
    },
    {
      title: "Specialist Doctors",
      desc: "Consult with top specialists across cardiology, neurology, pediatrics & more.",
      icon: "⚕️",
      link: "/departments",
    },
    {
      title: "Online Appointment",
      desc: "Book appointments securely and get instant confirmation through our HMS portal.",
      icon: "📅",
      link: "/appointments",
    },
    {
      title: "Medical Records",
      desc: "Access your prescriptions, lab results & visit history anytime, anywhere.",
      icon: "📁",
      link: "/records",
    },
  ];

  return (
    <section style={{ background: "#f6f9fc", padding: "70px 0" }}>
      <Container>
        <h2 className="text-center mb-4 fw-bold" style={{ fontSize: "2.2rem" }}>
          Our Hospital Services
        </h2>
        <p className="text-center text-muted mb-5" style={{ maxWidth: 600, margin: "0 auto" }}>
          Discover essential healthcare services designed to provide the best patient experience through our HMS platform.
        </p>

        <Row className="g-4">
          {features.map((item, index) => (
            <Col key={index} md={6} lg={3}>
              <Card
                className="shadow-sm h-100"
                style={{
                  borderRadius: "18px",
                  transition: "0.3s",
                }}
              >
                <Card.Body className="text-center">
                  <div style={{ fontSize: "3rem" }}>{item.icon}</div>
                  <Card.Title className="fw-bold mt-3">{item.title}</Card.Title>
                  <Card.Text className="text-muted">{item.desc}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
