"use client";

import { Card, Button, Badge } from "react-bootstrap";
import BookAppointmentModal from "./BookAppointmentModal";
import { useState } from "react";
import { useAuth } from "@/hook/authContext";

export interface Doctor {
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

export default function DoctorCard({ doctors }: any) {
  const { user } = useAuth();
  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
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
  return (
    <>
      {doctors.map((doctor: any, id: number) => (
        <Card className="p-3 shadow-sm mb-4 rounded-4 border-0" key={id}>
          <div className="d-flex flex-column flex-md-row align-items-start gap-4">
            <img
              src={doctor?.profile}
              alt={doctor?.name}
              style={{
                width: "150px",
                height: "150px",
                borderRadius: "12px",
                objectFit: "cover",
                boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
              }}
            />

            <div className="flex-grow-1">
              <h4 className="fw-bold mb-1">{doctor.name}</h4>
              <p className="text-muted mb-1">{doctor.specialization}</p>
              <p className="text-muted">
                <i className="bi bi-phone-fill me-2"></i> {doctor.phone}
              </p>

              <p className="small text-muted mb-2">
                <i className="bi bi-hospital me-2"></i>{" "}
                {doctor.hospital?.hospitalName}
              </p>

              <div className="d-flex gap-3 text-muted small flex-wrap">
                <span>
                  <i className="bi bi-clock me-1"></i>
                  {doctor.timing}
                </span>
                <span>
                  <i className="bi bi-map me-1"></i> {doctor.hospital?.address}
                </span>
              </div>

              <Badge
                bg="light"
                text="dark"
                className="mt-2 py-2 px-3 rounded-pill"
              >
                {doctor.department}
              </Badge>
            </div>

            <div className="d-flex flex-column gap-2 ms-md-auto">
              <Button variant="dark" className="px-4 py-2 rounded-pill">
                <i className="bi bi-telephone-fill me-2"></i> Call
              </Button>

              <Button
                variant="warning"
                className="px-4 py-2 rounded-pill fw-semibold"
                onClick={() => openModal(doctor)}
              >
                <i className="bi bi-calendar-check me-2"></i> Book Appointment
              </Button>
            </div>
          </div>
        </Card>
      ))}
      <BookAppointmentModal
        show={showModal}
        onClose={closeModal}
        doctor={selectedDoctor}
        user={user}
      />
    </>
  );
}
