"use client";

import { Container, Row, Col } from "react-bootstrap";
import Link from "next/link";

export default function HMSFooter() {
  return (
    <footer style={{ background: "#0d1b2a", color: "#ffffff", padding: "50px 0" }}>
      <Container>

        <Row className="gy-4">
          {/* Logo + About */}
          <Col md={4}>
            <h3 className="fw-bold" style={{ fontSize: "1.8rem" }}>
              HMS<span style={{ color: "#1ea7fd" }}>+</span>
            </h3>
            <p style={{ maxWidth: 300 }} className="mt-3 text-light">
              A complete Hospital Management System designed to simplify workflows,
              improve patient care, and connect doctors, staff & patients.
            </p>
          </Col>

          {/* Quick Links */}
          <Col md={2}>
            <h5 className="fw-bold mb-3">Quick Links</h5>
            <ul style={{ listStyle: "none", padding: 0, lineHeight: "32px" }}>
              <li><Link href="/" className="text-light text-decoration-none">Home</Link></li>
              <li><Link href="/doctors" className="text-light text-decoration-none">Find Hospital</Link></li>
              <li><Link href="/clinicLocation" className="text-light text-decoration-none">Departments</Link></li>
              <li><Link href="/medicalService" className="text-light text-decoration-none">Service</Link></li>
            </ul>
          </Col>

          {/* Services */}
          <Col md={3}>
            <h5 className="fw-bold mb-3">Our Services</h5>
            <ul style={{ listStyle: "none", padding: 0, lineHeight: "32px" }}>
              <li><Link href="/doctors" className="text-light text-decoration-none">Appointments</Link></li>
              <li><Link href="/medicalService" className="text-light text-decoration-none">Services</Link></li>
              <li><Link href="/doctors" className="text-light text-decoration-none">Find Doctors</Link></li>
            </ul>
          </Col>

          {/* Contact Info */}
          <Col md={3}>
            <h5 className="fw-bold mb-3">Contact</h5>
            <p className="text-light mb-1">📍 Salt Lake, Kolkata, India</p>
            <p className="text-light mb-1">📞 +91 98765 43210</p>
            <p className="text-light mb-1">✉ support@hmsplus.com</p>
          </Col>
        </Row>

        <hr className="mt-4" style={{ borderColor: "rgba(255,255,255,0.2)" }} />

        {/* Copyright */}
        <div className="text-center mt-3">
          <p className="m-0 text-light">
            © {new Date().getFullYear()} HMS+. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
