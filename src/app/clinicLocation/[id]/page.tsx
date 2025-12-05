
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Card, Form, Row, Col, Spinner, Button } from "react-bootstrap";
import BookAppointmentModal from "@/components/BookAppointmentModal";
import { useAuth } from "@/hook/authContext";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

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

interface HospitalDetails {
  _id: string;
  hospitalName: string;
  address: string;
  image: string;
  doctors: Doctor[];
}

export default function HospitalDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const hospitalId = params.id;
  const { user } = useAuth();
  const [hospital, setHospital] = useState<HospitalDetails | null>(null);
  const [filteredDoctors, setFilteredDoctors] = useState<Doctor[]>([]);
  const [search, setSearch] = useState("");

  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  // Load hospital
  useEffect(() => {
    const loadHospital = async () => {
      try {
        const res = await fetch(
          `http://localhost:8400/user/view/hospital/details/${hospitalId}`
        );
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const data = await res.json();
        setHospital(data.data);
        setFilteredDoctors(data.data.doctors);
      } catch (error) {
        console.error("Error loading hospital details:", error);
        toast.error("Failed to load hospital details.");
      }
    };
    loadHospital();
  }, [hospitalId]);

  // Search Filter
  useEffect(() => {
    if (!hospital) return;
    const keyword = search.toLowerCase();
    const filtered = hospital.doctors.filter(
      (doc) =>
        doc.name?.toLowerCase().includes(keyword) ||
        doc.department?.toLowerCase().includes(keyword) ||
        doc.specialization?.toLowerCase().includes(keyword)
    );
    setFilteredDoctors(filtered);
  }, [search, hospital]);

  // open modal
  const openModal = (doctor: Doctor) => {
    console.log(doctor);
    setSelectedDoctor(doctor);
    setShowModal(true);
  };

  // close modal
  const closeModal = () => {
    setSelectedDoctor(null);
    setShowModal(false);
  };

  if (!hospital) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" />
      </div>
    );
  }

  return (
    <div style={{ padding: "40px" }}>
      <ToastContainer />
      <Card className="p-3 mb-4 shadow-sm" style={{ marginTop: 50 }}>
        <Row>
          <Col md={4}>
            <img
              src={hospital.image || "/placeholder.png"}
              alt={hospital.hospitalName}
              style={{ width: "100%", borderRadius: "14px" }}
            />
          </Col>
          <Col md={8}>
            <h2 className="fw-bold">{hospital.hospitalName}</h2>
            <p>{hospital.address}</p>

            <Form.Control
              placeholder="Search doctor by name, department, specialization..."
              className="mt-3"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </Col>
        </Row>
      </Card>

      <h4 className="mb-3 fw-bold">Assigned Doctors</h4>

      <Row xs={1} sm={2} md={3} lg={3}>
        {filteredDoctors.map((doctor) => (
          <Col key={doctor._id} className="mb-4">
            <Card className="shadow-sm" style={{ borderRadius: "14px" }}>
              <Card.Img
                variant="top"
                src={doctor.profile || "/doctor-placeholder.png"}
                style={{
                  height: "180px",
                  objectFit: "cover",
                  borderTopLeftRadius: "14px",
                  borderTopRightRadius: "14px",
                }}
              />
              <Card.Body>
                <h5 className="fw-bold">{doctor.name}</h5>
                {doctor.qualification && (
                  <p style={{ marginBottom: 4 }}>
                    Qualification: {doctor.qualification}
                  </p>
                )}
                {doctor.specialization && (
                  <p style={{ marginBottom: 4 }}>{doctor.specialization}</p>
                )}
                {doctor.department && (
                  <p style={{ marginBottom: 4, color: "#555" }}>
                    Department: {doctor.department}
                  </p>
                )}
                {doctor.timing && (
                  <p style={{ marginBottom: 4, color: "#777" }}>
                    Shift: {doctor.timing}
                  </p>
                )}
                {doctor.language && (
                  <p style={{ marginBottom: 4, color: "#777" }}>
                    Language: {doctor.language}
                  </p>
                )}
                <p style={{ marginBottom: 10, fontSize: "14px" }}>
                  📞 {doctor.phone} | ✉️ {doctor.email}
                </p>

                <div className="mt-auto d-grid">
                  <Button variant="warning" onClick={() => openModal(doctor)}>
                    Book Appointment
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Reusable Modal Component */}
      <BookAppointmentModal
        show={showModal}
        onClose={closeModal}
        doctor={selectedDoctor}
        user={user}
      />
    </div>
  );
}
