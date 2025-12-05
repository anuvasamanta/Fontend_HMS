"use client";

import { useEffect, useState } from "react";
import DoctorCard from "@/components/DoctorCard";
import FilterSidebar from "@/components/FilterSidebar";
import { Col, Container, Form, InputGroup, Row } from "react-bootstrap";
// import BookAppointmentModal from "@/components/BookAppointmentModal";
// import { useAuth } from "@/hook/authContext";
import { SpecializationData } from "@/interface/auth";

interface Doctor {
  _id: string; // Doctor collection _id
  name: string;
  email: string;
  phone: string;
  profile?: string;
  qualification?: string;
  experience?: number;
  timing?: string;
  language?: string;
  specialization?: string;
  department?: string;
}

export default function DoctorsPage() {
  const [filters, setFilters] = useState<SpecializationData>({});
  const [doctors, setDoctors] = useState<Doctor[]>([]);

  const fetchDoctors = async () => {
  // Only include defined string values
  const queryObject: Record<string, string> = {};
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined) queryObject[key] = value;
  });

  const query = new URLSearchParams(queryObject).toString();

  const res = await fetch(`http://localhost:8400/user/doctor?${query}`, {
    cache: "no-store",
  });

  const data = await res.json();
  setDoctors(data.doctors || []);
};

  useEffect(() => {
    const delay = setTimeout(() => {
      fetchDoctors();
    }, 300);

    return () => clearTimeout(delay);
  }, [filters]);

  // console.log("filters",filters);
  
  return (
    <Container
      fluid
      className="py-4"
      style={{ backgroundColor: "#F4F8FB", marginTop: 80 }}
    >
      <div className="text-center mb-4">
        <h2 className="fw-bold">Find A Doctor</h2>
        <p className="text-muted">
          Connect with Trusted Healthcare Experts for Personalized Care
        </p>

        <div className="d-flex justify-content-center mt-3">
          <InputGroup style={{ width: "60%" }}>
            <Form.Control
              placeholder="Search for Doctors & Specialities..."
              className="rounded-start-pill py-3"
              onChange={(e) =>
                setFilters((prev: SpecializationData) => ({
                  ...prev,
                  search: e.target.value,
                }))
              }
            />
            <InputGroup.Text className="rounded-end-pill px-4">
              🔍
            </InputGroup.Text>
          </InputGroup>
        </div>
      </div>

      <Container>
        <Row>
          <Col md={3}>
            <FilterSidebar onFilterChange={setFilters} />
          </Col>

          <Col md={9}>
            <DoctorCard doctors={doctors} />
          </Col>
        </Row>
       
      </Container>
    </Container>
  );
}
