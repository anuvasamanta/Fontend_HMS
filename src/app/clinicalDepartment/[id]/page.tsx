
"use client";

import { useAuth } from "@/hook/authContext";
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Badge,
  Form,
  InputGroup,
  Spinner,
} from "react-bootstrap";
import BookAppointmentModal from "@/components/BookAppointmentModal";
import { DepartmentData } from "@/interface/auth";

interface Doctor {
  _id?: string;
  name: string;
  email?: string;
  phone?: string;
  profile?: string;
  qualification?: string;
  language?: string;
  timing?: string;
  experience?: number;
  specialization?: string;
  hospitalName?: string;
  location?: string;
}

interface DepartmentGroup {
  _id: string;
  doctors: Doctor[];
  department?: string;
}

const DepartmentDoctorsPage = () => {
  const { departmentDoctors, user } = useAuth();
  console.log("departmentDoctors",departmentDoctors);
  
  const params = useParams();
  const departmentId = params.id as string;

  // console.log("DepartmentDoctorsPage - Full user object:", user);
  // console.log("DepartmentDoctorsPage - User ID:", user?.id); 

  const [department, setDepartment] = useState<DepartmentGroup | null>(null);
  const [filteredDoctors, setFilteredDoctors] = useState<Doctor[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  useEffect(() => {
    if (departmentDoctors && departmentId) {
      setLoading(true);

      if (Array.isArray(departmentDoctors)) {
        const foundDepartment = departmentDoctors.find(
          (dept: DepartmentData) => dept._id === departmentId
        );

        if (foundDepartment) {
          setDepartment(foundDepartment);
          setFilteredDoctors(foundDepartment.doctors || []);
        } else {
          setDepartment(null);
          setFilteredDoctors([]);
        }
      }

      setLoading(false);
    }
  }, [departmentDoctors, departmentId]);

  useEffect(() => {
    if (department && department.doctors) {
      const filtered = department.doctors.filter(
        (doctor) =>
          doctor.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          doctor.specialization
            ?.toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          doctor.qualification
            ?.toLowerCase()
            .includes(searchTerm.toLowerCase())
      );
      setFilteredDoctors(filtered);
    }
  }, [searchTerm, department]);

  // open modal
  const openModal = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setShowModal(true);
  };

  // close modal
  const closeModal = () => {
    setSelectedDoctor(null);
    setShowModal(false);
  };

  if (loading) {
    return (
      <Container className="my-5 text-center">
        <Spinner animation="border" variant="warning" />
        <p className="mt-2">Loading doctors...</p>
      </Container>
    );
  }

  if (!department) {
    return (
      <Container className="my-5 text-center">
        <h2>Department Not Found</h2>
        <p>The requested department does not exist.</p>
        <Button variant="warning" href="/">
          Back to Home
        </Button>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      {/* Header */}
      <Row className="mb-4 text-center">
        <Col>
          <h1 className="mb-3" style={{marginTop:26}}>{department._id} Department</h1>
          <p className="text-muted">
            Meet our expert {department._id} specialists
          </p>
          <Badge bg="warning" text="dark" className="fs-6">
            {filteredDoctors.length} Doctor
            {filteredDoctors.length !== 1 ? "s" : ""}
          </Badge>
        </Col>
      </Row>

      {/* Search */}
      <Row className="mb-4">
        <Col md={6} className="mx-auto">
          <InputGroup>
            <Form.Control
              type="text"
              placeholder={`Search ${department._id} doctors...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </InputGroup>
        </Col>
      </Row>

      {/* Doctor Cards */}
      <Row>
        {filteredDoctors.length > 0 ? (
          filteredDoctors.map((doctor, index) => (
            <Col key={index} lg={4} md={6} className="mb-4">
              <Card className="h-100 shadow-sm border-0">
                <Card.Body className="d-flex flex-column">
                  <div className="text-center mb-3">
                    <img
                      src={
                        doctor.profile ||
                        `https://ui-avatars.com/api/?name=${encodeURIComponent(
                          doctor.name
                        )}`
                      }
                      alt={doctor.name}
                      className="rounded-circle mb-3"
                      style={{
                        width: "100px",
                        height: "100px",
                        objectFit: "cover",
                      }}
                    />
                    <h5 className="mb-1">{doctor.name}</h5>
                    <Badge bg="warning" text="dark" className="mb-2">
                      {doctor.specialization}
                    </Badge>
                  </div>

                  <div className="mb-3 flex-grow-1">
                    <p>
                      <strong>Qualification:</strong> {doctor.qualification}
                    </p>
                    <p>
                      <strong>Experience:</strong> {doctor.experience} years
                    </p>
                    <p>
                      <strong>Hospital:</strong> {doctor.hospitalName}
                    </p>
                    <p>
                      <strong>Timing:</strong> {doctor.timing}
                    </p>
                  </div>

                  <div className="mt-auto d-grid">
                    <Button variant="warning" onClick={() => openModal(doctor)}>
                      Book Appointment
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))
        ) : (
          <Col className="text-center py-5">
            <h4>No doctors found</h4>
            <p className="text-muted">
              {searchTerm
                ? "Try adjusting your search terms"
                : "No doctors available in this department"}
            </p>
          </Col>
        )}
      </Row>

      {/* Reusable Modal Component */}
      <BookAppointmentModal
        show={showModal}
        onClose={closeModal}
        doctor={selectedDoctor}
        user={user}
      />
    </Container>
  );
};

export default DepartmentDoctorsPage;

