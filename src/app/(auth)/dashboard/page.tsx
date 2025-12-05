"use client";

import {
  Row,
  Col,
  Card,
  Button,
  ListGroup,
  Badge,
  Spinner,
  Alert,
} from "react-bootstrap";
import toast from "react-hot-toast";
import { useState, useEffect } from "react";
import { useAuth } from "@/hook/authContext";
import axios, { isAxiosError } from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import FeedbackModal from "@/components/FeedbackModal";
import CancelModal from "@/components/cancelModal";
import { IAppointment } from "@/interface/auth";

export default function UserDashboard() {
  const { user, token, loading } = useAuth(); // loading from useAuth
  const router = useRouter();

  const [appointments, setAppointments] = useState<IAppointment[]>([]);
  const [error, setError] = useState("");

  const [showFeedback, setShowFeedback] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<string | null>(
    null
  );

  const [showCancel, setShowCancel] = useState(false);
  const [cancelApptId, setCancelApptId] = useState<string | null>(null);

  // ------------------- PROTECTED ROUTE -------------------
  useEffect(() => {
    if (!loading && !token) {
      toast.error("You must be logged in to access the dashboard");
      router.push("/login");
    }
  }, [loading, token, router]);

  // ------------------- FETCH APPOINTMENTS -------------------
  useEffect(() => {
    const fetchAppointments = async () => {
      if (!token) return;

      try {
        const res = await axios.get(
          "http://localhost:8400/api/appointments/me",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setAppointments(res.data.appointments || []);
      } catch (err) {
        if (isAxiosError(err)) {
          setError(
            err.response?.data?.message || "Failed to load appointments"
          );
        } else {
          setError("Failed to load appointments");
        }
      }
    };

    fetchAppointments();
  }, [token]);

  // console.log("appointments",appointments);

  // ------------------- CANCEL APPOINTMENT -------------------
  const cancelAppointment = async (reason: string) => {
    if (!cancelApptId || !token) return;

    try {
      await axios.patch(
        `http://localhost:8400/api/appointments/${cancelApptId}/cancel`,
        { cancelReason: reason || "Cancelled by patient" },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success("Appointment cancelled successfully");

      setAppointments((prev) =>
        prev.map((a) =>
          a._id === cancelApptId ? { ...a, appointmentStatus: "cancelled" } : a
        )
      );
    } catch (err) {
      if (isAxiosError(err)) {
        toast.error(
          err.response?.data?.message || "Failed to cancel appointment"
        );
      } else {
        setError("Failed to load appointments");
      }
    }

    setShowCancel(false);
    setCancelApptId(null);
  };

  // ------------------- LOADING STATE -------------------
  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" />
        <p>Checking authentication...</p>
      </div>
    );
  }

  // ------------------- TOKEN NOT PRESENT -------------------
  if (!token) return null; // Already redirected to login

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f5f8ff" }}>
      {/* Sidebar */}
      <div
        style={{
          width: "250px",
          background: "#1a2b55",
          color: "white",
          padding: "25px 15px",
        }}
      >
        <h3 className="fw-bold mb-4 text-center">HMS</h3>

        <ListGroup variant="flush">
          <Link href="/" className="text-decoration-none">
            <ListGroup.Item action style={sidebarItem}>
              Home
            </ListGroup.Item>
          </Link>
          <Link href="/dashboard" className="text-decoration-none">
            <ListGroup.Item action style={sidebarItem}>
              Dashboard
            </ListGroup.Item>
          </Link>
          <Link href="/profile" className="text-decoration-none">
            <ListGroup.Item action style={sidebarItem}>
              Profile
            </ListGroup.Item>
          </Link>
          <Link href="/logout" className="text-decoration-none">
            <ListGroup.Item action style={sidebarItem}>
              Logout
            </ListGroup.Item>
          </Link>
        </ListGroup>
      </div>

      {/* Content Area */}
      <div style={{ flex: 1, padding: "30px" }}>
        <h2 className="fw-bold mb-4" style={{ marginTop: 65 }}>
          Welcome, {user?.name || "User"}
        </h2>

        {error && <Alert variant="danger">{error}</Alert>}

        {/* Stats Cards */}
        <Row className="mb-4">
          <Col md={4}>
            <Card className="shadow-sm" style={cardStyle}>
              <Card.Body>
                <h5>Total Appointments</h5>
                <h2 className="fw-bold">{appointments.length}</h2>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="shadow-sm" style={cardStyle}>
              <Card.Body>
                <h5>Cancelled</h5>
                <h2 className="fw-bold text-danger">
                  {
                    appointments.filter(
                      (a) => a.appointmentStatus === "cancelled"
                    ).length
                  }
                </h2>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="shadow-sm" style={cardStyle}>
              <Card.Body>
                <h5>Completed</h5>
                <h2 className="fw-bold text-success">
                  {
                    appointments.filter(
                      (a) => a.appointmentStatus === "completed"
                    ).length
                  }
                </h2>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Appointment List */}
        <Card className="shadow-sm">
          <Card.Header>
            <h5 className="m-0">Recent Appointments</h5>
          </Card.Header>

          <ListGroup variant="flush">
            {appointments.length === 0 && (
              <ListGroup.Item>No appointments found</ListGroup.Item>
            )}

            {appointments.map((appt) => (
              <ListGroup.Item
                key={appt._id}
                className="d-flex justify-content-between align-items-center"
              >
                <div>
                  <strong>{appt.doctor?.name}</strong> —{" "}
                  {appt.doctor?.specialization}
                  <br />
                  <small>{appt.slot}</small>
                  {/* Prescription Section */}
                  {appt.prescription?.fileUrl && (
                    <>
                      <h6 className="mt-2">Prescription</h6>
                      <strong>
                        {appt.prescription.notes || "No notes provided"}
                      </strong>

                      <br />

                      {/* Preview image only if it's an image */}
                      {appt.prescription.fileUrl.match(
                        /\.(jpg|jpeg|png|gif|webp)$/i
                      ) && (
                        <img
                          src={appt.prescription.fileUrl}
                          alt="Prescription"
                          style={{
                            width: "120px",
                            marginTop: "8px",
                            borderRadius: "6px",
                            border: "1px solid #ccc",
                          }}
                        />
                      )}

                      {/* Download button */}
                      <div className="mt-2">
                        <a
                          href={appt.prescription.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-primary btn-sm"
                        >
                          Download Prescription
                        </a>
                      </div>
                    </>
                  )}
                </div>

                <div className="d-flex align-items-center gap-3">
                  <Badge
                    bg={
                      appt.appointmentStatus === "cancelled"
                        ? "danger"
                        : appt.appointmentStatus === "completed"
                        ? "success"
                        : "warning"
                    }
                  >
                    {appt.appointmentStatus}
                  </Badge>

                  {/* Cancel Button */}
                  {["pending", "booked", "confirmed"].includes(
                    appt.appointmentStatus
                  ) && (
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => {
                        setCancelApptId(appt._id);
                        setShowCancel(true);
                      }}
                    >
                      Cancel
                    </Button>
                  )}

                  {/* Feedback Button */}
                  {appt.appointmentStatus === "completed" && (
                    <Button
                      size="sm"
                      variant="success"
                      disabled={appt.rating !== null}
                      onClick={() => {
                        setSelectedAppointment(appt._id);
                        setShowFeedback(true);
                      }}
                    >
                      {appt.rating ? "Feedback Submitted" : "Give Feedback"}
                    </Button>
                  )}
                </div>
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Card>

        {/* Feedback Modal */}
        {selectedAppointment && (
          <FeedbackModal
            show={showFeedback}
            onClose={() => setShowFeedback(false)}
            appointmentId={selectedAppointment}
          />
        )}

        {/* Cancel Modal */}
        <CancelModal
          show={showCancel}
          onClose={() => setShowCancel(false)}
          onConfirm={cancelAppointment}
        />
      </div>
    </div>
  );
}

const sidebarItem: React.CSSProperties = {
  background: "transparent",
  color: "white",
  marginBottom: "8px",
  border: "none",
  cursor: "pointer",
};

const cardStyle: React.CSSProperties = {
  borderRadius: "12px",
  background: "white",
};
