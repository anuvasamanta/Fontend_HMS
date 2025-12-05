"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Card, Row, Col, Spinner } from "react-bootstrap";

interface User {
  _id: string;
  name: string;
  email: string;
  phone: string;
  specialization?: string;
  department?: string;
  shifting?: string;
}

interface HospitalSummary {
  _id: string;
  hospitalName: string;
  address: string;
  image: string;

  doctorCount: number;
  nurseCount: number;
  staffCount: number;

  doctors: User[];
  nurses: User[];
  staff: User[];
}

export default function HospitalStaffGrid() {
  const router = useRouter();
  const [hospitals, setHospitals] = useState<HospitalSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHospitals = async () => {
      try {
        const res = await fetch(
          "http://localhost:8400/user/view/hospital/staff-summary"
        );
        const data = await res.json();
        setHospitals(data.data);
      } catch (error) {
        console.error("Error loading hospital summary:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHospitals();
  }, []);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" />
      </div>
    );
  }

  return (
    <div
      style={{
        background: "#eef7fb",
        padding: "40px",
        borderRadius: "12px",
        textAlign: "center",
        marginTop:55
      }}
    >
      <h2 className="fw-bold mb-3">HMS+ – Delivering Excellence, Everywhere</h2>

      <p style={{ textAlign: "center" }}>
        Track all doctors, nurses, and staff assigned to each hospital location.
      </p>

      <Row className="mt-4" xs={1} sm={2} md={3} lg={4}>
        {hospitals.map((hospital) => (
          <Col key={hospital._id} className="mb-4">
            <Card
              className="shadow-sm"
              style={{
                borderRadius: "14px",
                cursor: "pointer",
                transition: "0.3s",
              }}
              onClick={() => router.push(`/clinicLocation/${hospital._id}`)}
            >
              <Card.Img
                variant="top"
                src={hospital.image}
                style={{
                  height: "120px",
                  objectFit: "cover",
                  borderRadius: "14px 14px 0 0",
                }}
              />

              <Card.Body>
                <Card.Title style={{ fontSize: "18px", fontWeight: "700" }}>
                  {hospital.hospitalName}
                </Card.Title>

                <Card.Text style={{ color: "#555", fontSize: "14px" }}>
                  {hospital.address}
                </Card.Text>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginTop: "10px",
                    fontSize: "14px",
                    fontWeight: "600",
                  }}
                >
                  <span>👨‍⚕️ Doctors: {hospital.doctorCount}</span>
                  <span>👩‍⚕️ Nurses: {hospital.nurseCount}</span>
                  <span>🧑‍💼 Staff: {hospital.staffCount}</span>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}
