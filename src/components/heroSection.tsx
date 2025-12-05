"use client";

import React, { useState, FormEvent, useEffect } from "react";
import { Container, Row, Col, Button, Form, Spinner } from "react-bootstrap";
import DoctorCard from "../components/DoctorCard";
import { Doctor } from "../interface/auth";
import ChatBox from "./assistForm";
import { useRouter } from "next/navigation";
import "../style/herosection.css";

const HeroSection: React.FC = () => {
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [results, setResults] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [isClient, setIsClient] = useState(false);

  const handelClick = () => router.push("/clinicLocation");
  const hanbelApp = () => router.push("/doctors");
  const handelBooking = () => router.push("/medicalService");

  const handleSearch = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setLoading(true);
    try {
      const res = await fetch(
        `http://localhost:8400/doctor/user/doctor/search?query=${encodeURIComponent(
          searchQuery
        )}`,
        { cache: "no-store" }
      );
      const data: Doctor[] = await res.json();
      setResults(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Search error:", err);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setIsClient(true);
  }, [setIsClient]);

  if (!isClient) {
    return null;
  }

  return (
    <div className="hero-container">
      {/* Background video */}
      <video autoPlay loop muted playsInline className="bg-video">
        <source src="/asserts/apollo.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Overlay */}
      <div className="overlay"></div>

      {/* Hero Content */}
      <Container className="hero-content text-center text-white">
        <h4 className="mb-4">Search For Doctors & Specialities...</h4>

        {/* Search Form */}
        <Form
          className="d-flex justify-content-center mb-4"
          onSubmit={handleSearch}
        >
          <Form.Control
            type="text"
            placeholder="Search for Doctors & Specialities..."
            className="search-bar"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Button variant="warning" className="search-btn ms-2" type="submit">
            🔍
          </Button>
        </Form>

        {/* Loading Spinner */}
        {loading && <Spinner animation="border" variant="light" />}

        {/* Doctor Cards */}
        {!loading && results.length > 0 && (
          <Row className="justify-content-center mt-4">
            <Col xs={12}>
              <DoctorCard doctors={results} />
            </Col>
          </Row>
        )}

        {/* Navigation Buttons */}
        <Row className="justify-content-center mt-4">
          <Col xs="auto" className="mb-2">
            <Button variant="light" className="action-btn" onClick={hanbelApp}>
              Book Appointment →
            </Button>
          </Col>
          <Col xs="auto" className="mb-2">
            <Button
              variant="light"
              className="action-btn"
              onClick={handelClick}
            >
              Find Hospital →
            </Button>
          </Col>
          <Col xs="auto" className="mb-2">
            <Button
              variant="light"
              className="action-btn"
              onClick={handelBooking}
            >
              Book Services →
            </Button>
          </Col>
        </Row>

        {/* Chat Box */}
        <ChatBox />
      </Container>
    </div>
  );
};

export default HeroSection;
