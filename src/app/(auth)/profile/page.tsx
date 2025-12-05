"use client";

import { Card, Row, Col, Button, Form, Spinner, Alert, ListGroup } from "react-bootstrap";
import { useAuth } from "@/hook/authContext";
import { useState } from "react";
import Link from "next/link";

export default function ProfilePage() {
  const { user } = useAuth();

  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    location: user?.location || "",
  });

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

        {/* Profile Content */}
        <Col md={9}>
          <h2 className="fw-bold mb-4">My Profile</h2>

          <Card className="shadow-sm p-4" style={{ borderRadius: "12px" }}>
            <Row>
              <Col md={4} className="text-center">
                <div
                  style={{
                    width: "120px",
                    height: "120px",
                    borderRadius: "50%",
                    backgroundColor: "#1a2b55",
                    color: "white",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    fontSize: "48px",
                    fontWeight: "bold",
                    margin: "0 auto",
                    border: "3px solid #1a2b55",
                  }}
                >
                  {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
                </div>

                <h4 className="mt-3">{user?.name}</h4>
                <p className="text-muted">Patient</p>

                <Button
                  variant="dark"
                  size="sm"
                  onClick={() => setEditing(!editing)}
                >
                  {editing ? "Cancel" : "Edit Profile"}
                </Button>
              </Col>

              <Col md={8}>
                {!editing ? (
                  <>
                    <h5 className="fw-bold mb-3">Personal Information</h5>
                    <p>
                      <strong>Email:</strong> {user?.email}
                    </p>
                    <p>
                      <strong>Phone:</strong> {user?.phone || "Not added"}
                    </p>
                    <p>
                      <strong>Location:</strong> {user?.location}
                    </p>
                  </>
                ) : (
                  <>
                    <h5 className="fw-bold mb-3">Edit Information</h5>

                    <Form>
                      <Form.Group className="mb-3">
                        <Form.Label>Name</Form.Label>
                        <Form.Control
                          type="text"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                        />
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label>Email</Form.Label>
                        <Form.Control type="email" value={formData.email} disabled />
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label>Phone</Form.Label>
                        <Form.Control
                          type="text"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                        />
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label>Location</Form.Label>
                        <Form.Control
                          type="text"
                          value={formData.location}
                          onChange={(e) =>
                            setFormData({ ...formData, location: e.target.value })
                          }
                        />
                      </Form.Group>

                      <Button variant="primary">Save Changes</Button>
                    </Form>
                  </>
                )}
              </Col>
            </Row>
          </Card>
        </Col>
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
