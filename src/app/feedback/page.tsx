'use client'

import { useEffect, useState } from "react";
import axios from "axios";
import { Container, Row, Col, Card, Spinner, Alert, Badge } from "react-bootstrap";

interface Feedback {
  _id: string;
  feedback: string;
  feedbackDate: string;
  rating: number;
  patientName: string;
  patientEmail: string;
}

export default function FeedbackPage() {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const fetchFeedback = async () => {
      try {
        const response = await axios.get<Feedback[]>(
          "http://localhost:8400/user/getfeedback"
        );
        setFeedbacks(response.data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch feedback.");
      } finally {
        setLoading(false);
      }
    };

    fetchFeedback();
  }, []);

  // Generate star rating display
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span
        key={index}
        className={`star ${index < rating ? 'star-filled' : 'star-empty'}`}
      >
        ★
      </span>
    ));
  };

  // Get color scheme based on rating
  const getCardColor = (rating: number) => {
    const colors = [
      { primary: '#ff4757', secondary: 'rgba(255, 71, 87, 0.1)' }, // 1 - red
      { primary: '#ffa502', secondary: 'rgba(255, 165, 2, 0.1)' }, // 2 - orange
      { primary: '#ffd32a', secondary: 'rgba(255, 211, 42, 0.1)' }, // 3 - yellow
      { primary: '#2ed573', secondary: 'rgba(46, 213, 115, 0.1)' }, // 4 - green
      { primary: '#1e90ff', secondary: 'rgba(30, 144, 255, 0.1)' }  // 5 - blue
    ];
    return colors[rating - 1] || colors[2];
  };

  if (loading) {
    return (
      <Container className="d-flex justify-content-center align-items-center min-vh-80">
        <div className="loading-wrapper text-center">
          <div className="spinner-modern">
            <Spinner animation="border" variant="primary" />
          </div>
          <p className="mt-3 text-muted">Loading patient experiences...</p>
        </div>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="mt-5">
        <Alert variant="danger" className="alert-glass">
          <div className="alert-icon">⚠️</div>
          <div className="alert-content">
            <h6>Connection Error</h6>
            <p className="mb-0">{error}</p>
          </div>
        </Alert>
      </Container>
    );
  }

  const topFeedbacks = feedbacks.slice(0, 4);

  return (
    <Container className="py-5">
      {/* Header */}
      <div className="text-center mb-5">
        <div className="header-badge">Testimonials</div>
        <h1 className="display-6 fw-bold mb-3">Patient Experiences</h1>
        <p className="text-muted max-w-500 mx-auto">
          Hear what our patients have to say about their healthcare journey with us
        </p>
      </div>

      {/* Feedback Grid */}
      <Row className="g-4">
        {topFeedbacks.length === 0 ? (
          <Col xs={12}>
            <div className="empty-state glass-card text-center py-5">
              <div className="empty-icon">💬</div>
              <h5 className="mt-3">No Feedback Yet</h5>
              <p className="text-muted">Be the first to share your experience</p>
            </div>
          </Col>
        ) : (
          topFeedbacks.map((fb, index) => {
            const colors = getCardColor(fb.rating);
            return (
              <Col key={fb._id} xs={12} md={6} lg={3}>
                <Card 
                  className="glass-card h-100 border-0"
                  style={{ 
                    '--primary-color': colors.primary,
                    '--secondary-color': colors.secondary
                  } as React.CSSProperties}
                >
                  {/* Card Header with Patient Info */}
                  <Card.Header className="bg-transparent border-0 pb-0">
                    <div className="d-flex align-items-center">
                      <div 
                        className="patient-avatar-modern me-3"
                        style={{ borderColor: colors.primary }}
                      >
                        {fb.patientName.split(' ').map(n => n[0]).join('').toUpperCase()}
                      </div>
                      <div className="flex-grow-1">
                        <h6 className="mb-1 fw-bold">{fb.patientName}</h6>
                        <small className="text-muted">{fb.patientEmail}</small>
                      </div>
                    </div>
                  </Card.Header>

                  <Card.Body className="pt-3">
                    {/* Star Rating */}
                    <div className="star-rating mb-3">
                      {renderStars(fb.rating)}
                    </div>

                    {/* Feedback Text */}
                    <div className="feedback-content">
                      <p className="mb-0">"{fb.feedback}"</p>
                    </div>
                  </Card.Body>

                  <Card.Footer className="bg-transparent border-0 pt-0">
                    <div className="d-flex justify-content-between align-items-center">
                      <small className="text-muted">
                        {new Date(fb.feedbackDate).toLocaleDateString("en-IN", {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </small>
                      <Badge 
                        bg="light" 
                        text="dark"
                        className="rating-badge-modern"
                      >
                        {fb.rating}/5
                      </Badge>
                    </div>
                  </Card.Footer>
                </Card>
              </Col>
            );
          })
        )}
      </Row>

      <style jsx>{`
        .min-vh-80 {
          min-height: 80vh;
        }

        .max-w-500 {
          max-width: 500px;
        }

        /* Header Styles */
        .header-badge {
          display: inline-block;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 8px 20px;
          border-radius: 25px;
          font-size: 0.875rem;
          font-weight: 600;
          margin-bottom: 1rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        /* Glass Card Effect */
        .glass-card {
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: 16px;
          box-shadow: 
            0 4px 20px rgba(0, 0, 0, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 0.6);
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .glass-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: var(--primary-color);
          transform: scaleX(0);
          transition: transform 0.3s ease;
        }

        .glass-card:hover {
          transform: translateY(-5px);
          box-shadow: 
            0 12px 40px rgba(0, 0, 0, 0.12),
            inset 0 1px 0 rgba(255, 255, 255, 0.8);
        }

        .glass-card:hover::before {
          transform: scaleX(1);
        }

        /* Patient Avatar */
        .patient-avatar-modern {
          width: 50px;
          height: 50px;
          border-radius: 12px;
          background: var(--secondary-color);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          color: var(--primary-color);
          border: 2px solid;
          font-size: 1.1rem;
        }

        /* Star Rating */
        .star-rating {
          display: flex;
          gap: 2px;
        }

        .star {
          font-size: 1.2rem;
          transition: all 0.2s ease;
        }

        .star-filled {
          color: var(--primary-color);
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }

        .star-empty {
          color: #e0e0e0;
        }

        /* Feedback Content */
        .feedback-content {
          background: var(--secondary-color);
          padding: 1rem;
          border-radius: 12px;
          border-left: 3px solid var(--primary-color);
        }

        .feedback-content p {
          color: #555;
          line-height: 1.5;
          font-size: 0.9rem;
        }

        /* Rating Badge */
        .rating-badge-modern {
          background: rgba(255, 255, 255, 0.8) !important;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.5);
          border-radius: 8px;
          font-weight: 600;
          padding: 4px 8px;
        }

        /* Loading Animation */
        .loading-wrapper {
          padding: 4rem 0;
        }

        .spinner-modern {
          display: inline-block;
          padding: 1rem;
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(10px);
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.3);
        }

        /* Alert Styles */
        .alert-glass {
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: 12px;
          border-left: 4px solid #dc3545;
        }

        .alert-glass .alert-icon {
          font-size: 1.5rem;
          margin-right: 1rem;
        }

        .alert-content h6 {
          margin-bottom: 0.25rem;
          color: #333;
        }

        /* Empty State */
        .empty-state {
          padding: 3rem 2rem;
        }

        .empty-icon {
          font-size: 3rem;
          opacity: 0.5;
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .glass-card {
            margin-bottom: 1.5rem;
          }
          
          .header-badge {
            font-size: 0.75rem;
            padding: 6px 16px;
          }
          
          .display-6 {
            font-size: 2rem;
          }
        }

        /* Dark mode support */
        @media (prefers-color-scheme: dark) {
          .glass-card {
            background: rgba(30, 30, 30, 0.8);
            border-color: rgba(255, 255, 255, 0.1);
            color: white;
          }
          
          .feedback-content p {
            color: #ccc;
          }
          
          .text-muted {
            color: #999 !important;
          }
        }
      `}</style>
    </Container>
  );
}