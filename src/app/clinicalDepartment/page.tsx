"use client";
import { useAuth } from "@/hook/authContext";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Container,
  Row,
  Col,
  Button,
  Badge,
} from "react-bootstrap";

interface Doctor {
  name: string;
  email: string;
  phone: string;
  profile: string;
  qualification: string;
  language: string;
  timing: string;
  experience: number;
  specialization: string;
  hospitalName: string;
  location: string;
}

interface DepartmentGroup {
  _id: string;
  doctors: Doctor[];
  department: string;
}

const DepartmentCarousel = () => {
  const { departmentDoctors } = useAuth();
  const [activeIndex, setActiveIndex] = useState(0);
  const router = useRouter();

  // Check if departmentDoctors is an array and has the expected structure
  const departmentGroups: DepartmentGroup[] = Array.isArray(departmentDoctors) 
    ? departmentDoctors 
    : [];

  const handleFindDoctors = () => {
    if (departmentGroups.length > 0 && departmentGroups[activeIndex]) {
      const departmentId = departmentGroups[activeIndex]._id;
      console.log("Navigating to clinicalDepartment:", departmentId);
      // Use the correct route: /clinicalDepartment/[id]
      router.push(`/clinicalDepartment/${encodeURIComponent(departmentId)}`);
    }
  };

  console.log("Department Groups:", departmentGroups);

  return (
    <Container className="my-5">
      <h2 className="text-center mb-3">
        Discover Our Centres Of Clinical Excellence
      </h2>
      <p className="text-center mb-4">
        Experience world-class healthcare at Apollo's specialized hubs of
        medical innovation. Our state-of-the-art centres deliver unparalleled
        expertise in key specialties and super specialties.
      </p>

      {/* Category Buttons */}
      <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
        {departmentGroups.length > 0 ? (
          departmentGroups.map((departmentGroup, idx) => (
            <Button
              key={departmentGroup._id}
              variant={activeIndex === idx ? "warning" : "outline-warning"}
              onClick={() => setActiveIndex(idx)}
              className="text-nowrap"
            >
              {departmentGroup._id.toUpperCase()}
            </Button>
          ))
        ) : (
          <p className="text-center text-muted">No departments available</p>
        )}
      </div>

      {/* Department Info */}
      {departmentGroups.length > 0 && departmentGroups[activeIndex] && (
        <Row className="border rounded p-4 align-items-center">
          <Col md={7}>
            <h3>{departmentGroups[activeIndex]._id}</h3>
            <Badge bg="warning" text="dark" className="mb-3">
              {departmentGroups[activeIndex].doctors.length} Doctors Available
            </Badge>
            <p className="mb-3">
              Our {departmentGroups[activeIndex]._id} department is at the forefront of medical care, 
              offering comprehensive services with expert doctors specializing in various treatments and procedures.
            </p>
            
            {/* Show top doctors in this department */}
            {departmentGroups[activeIndex].doctors.slice(0, 2).map((doctor, index) => (
              <div key={index} className="mb-2">
                <strong>{doctor.name}</strong> - {doctor.specialization} ({doctor.experience} years experience)
              </div>
            ))}

            <div className="mt-3">
              <Button 
                variant="outline-warning" 
                className="me-2" 
                onClick={handleFindDoctors}
              >
                FIND DOCTOR →
              </Button>
            </div>
          </Col>
          <Col md={5}>
            <img
              src="/asserts/department.jpg" 
              alt="Department"
              className="img-fluid rounded"
            />
          </Col>
        </Row>
      )}
    </Container>
  );
};

export default DepartmentCarousel;