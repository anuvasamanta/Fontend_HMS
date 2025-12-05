"use client";

import axios from "axios";
import { useState } from "react";
import { Modal, Button, Form, Alert, Spinner } from "react-bootstrap";

interface FeedbackModalProps {
  show: boolean;
  onClose: () => void;
  appointmentId: string;
}

export default function FeedbackModal({
  show,
  onClose,
  appointmentId,
}: FeedbackModalProps) {
  const [rating, setRating] = useState<number>(5);
  const [feedback, setFeedback] = useState<string>("");

  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setSubmitting(true);

    try {
      const res = await axios.post(
        `http://localhost:8400/feedback/${appointmentId}`,
        { rating, feedback }
      );
      console.log("feedback", res);

      setMessage(res?.data?.message);
      setTimeout(onClose, 1000);
    } catch (error: any) {
      setMessage(error.response?.data?.message || "Error submitting feedback.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Rate Your Appointment</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {message && <Alert variant="info">{message}</Alert>}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Rating</Form.Label>
            <Form.Select
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
            >
              <option value={5}>5 ⭐</option>
              <option value={4}>4 ⭐</option>
              <option value={3}>3 ⭐</option>
              <option value={2}>2 ⭐</option>
              <option value={1}>1 ⭐</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Feedback</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
            />
          </Form.Group>

          <Modal.Footer>
            <Button variant="secondary" onClick={onClose}>
              Close
            </Button>
            <Button type="submit" variant="primary" disabled={submitting}>
              {submitting ? <Spinner size="sm" /> : "Submit Feedback"}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal.Body>
    </Modal>
  );
}
