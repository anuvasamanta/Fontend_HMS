"use client";
import { Modal, Button, Form } from "react-bootstrap";
import { useState } from "react";

export default function CancelModal({ show, onClose, onConfirm }: any) {
  const [reason, setReason] = useState("");

  const handleSubmit = () => {
    onConfirm(reason);
    setReason("");
  };

  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Cancel Appointment</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form.Group>
          <Form.Label>Reason for cancellation</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            placeholder="(Optional) Enter reason..."
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
        </Form.Group>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>
          Close
        </Button>
        <Button variant="danger" onClick={handleSubmit}>
          Confirm Cancel
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
