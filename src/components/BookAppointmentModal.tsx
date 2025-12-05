

"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import { Modal, Button, Form, Alert, Spinner } from "react-bootstrap";

interface BookAppointmentModalProps {
  show: boolean;
  onClose: () => void;
  doctor: any;   
  user: any;     
}

export default function BookAppointmentModal({
  show,
  onClose,
  doctor,
  user,
}: BookAppointmentModalProps) {
  
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    email: "",
    reason: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Auto-fill form data
  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        age: user.age ? String(user.age) : "",
        email: user.email || "",
        reason: "",
      });
    }
  }, [user]);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setErrorMsg(null);
    setSuccessMsg(null);

    if (!user || !user.id) {
      return setErrorMsg("Please log in before booking an appointment.");
    }

    //  Support both doctor._id and doctor.doctorId
    const doctorId = doctor?._id || doctor?.doctorId;

    if (!doctorId) {
      console.log("Doctor object missing ID:", doctor);
      return setErrorMsg("Doctor ID missing. Cannot book appointment.");
    }

    if (!formData.name.trim() || !formData.age.trim() || !formData.email.trim()) {
      return setErrorMsg("Please fill all required fields (Name, Age, Email).");
    }

    const payload = {
      name: formData.name,
      age: Number(formData.age),
      email: formData.email,
      reason: formData.reason,
      patient: user.id,
      doctor: doctorId,
    };

    setSubmitting(true);

    try {
      const response = await axios.post(
        "http://localhost:8400/api/appointments/book",
        payload,
        { headers: { "Content-Type": "application/json" } }
      );

      if (response.status >= 200 && response.status < 300) {
        setSuccessMsg("Appointment booked successfully!");
        setTimeout(() => onClose(), 1200);
      } else {
        setErrorMsg(response.data?.message || "Failed to book appointment.");
      }
    } catch (err: any) {
      console.error("Booking error:", err);

      if (err.response) {
        setErrorMsg(err.response.data?.message || "Server error.");
      } else {
        setErrorMsg("Network error. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };


  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Book Appointment</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {errorMsg && <Alert variant="danger">{errorMsg}</Alert>}
        {successMsg && <Alert variant="success">{successMsg}</Alert>}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-2">
            <Form.Label>Your Name *</Form.Label>
            <Form.Control
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </Form.Group>

          <Form.Group className="mb-2">
            <Form.Label>Age *</Form.Label>
            <Form.Control
              type="number"
              value={formData.age}
              onChange={(e) => setFormData({ ...formData, age: e.target.value })}
              required
            />
          </Form.Group>

          <Form.Group className="mb-2">
            <Form.Label>Email *</Form.Label>
            <Form.Control
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </Form.Group>

          <Form.Group className="mb-2">
            <Form.Label>Reason</Form.Label>
            <Form.Control
              as="textarea"
              rows={2}
              value={formData.reason}
              onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
            />
          </Form.Group>

          <Modal.Footer>
            <Button variant="secondary" onClick={onClose} disabled={submitting}>
              Close
            </Button>

            <Button variant="warning" type="submit" disabled={submitting}>
              {submitting ? <Spinner size="sm" /> : "Book Appointment"}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal.Body>
    </Modal>
  );
}
