"use client"
import React from "react";
import DepartmentCarousel from "../clinicalDepartment/page";
import { useRouter } from "next/navigation";

function MedicalService() {
  const router = useRouter();
  const handelBooking = () => {
    router.push("/doctors");
  };
  return (
    <div className="medical-services" style={{ marginTop: 70 }}>
      {/* Hero Section */}
      <section
        className="text-center py-5"
        style={{
          background: "linear-gradient(135deg, #f8f9ff 0%, #e3f2fd 100%)",
          borderBottom: "1px solid #e0e0e0",
        }}
      >
        <div className="container">
          <h1
            className="display-4 fw-bold mb-4"
            style={{
              background: "linear-gradient(135deg, #1976d2, #42a5f5)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Comprehensive Medical Services
          </h1>
          <p
            className="lead mb-4 px-3"
            style={{
              fontSize: "1.25rem",
              color: "#455a64",
              lineHeight: "1.6",
            }}
          >
            Delivering exceptional healthcare with compassion and expertise. Our
            dedicated team of medical professionals is committed to providing
            you with the highest quality care in a comfortable and modern
            environment.
          </p>
          <p
            className="px-3"
            style={{
              color: "#78909c",
              fontSize: "1.1rem",
              fontStyle: "italic",
            }}
          >
            From routine check-ups to specialized treatments, we offer a
            complete range of medical services tailored to meet your healthcare
            needs.
          </p>
        </div>
      </section>

      {/* Department Carousel Section */}
      <section
        className="py-5"
        style={{
          background: "#ffffff",
        }}
      >
        <div className="container">
          <h2
            className="text-center mb-4"
            style={{
              color: "#2c3e50",
              fontWeight: "600",
              fontSize: "2.5rem",
            }}
          >
            Our Clinical Departments
          </h2>
          <p
            className="text-center mb-5 px-4"
            style={{
              color: "#546e7a",
              fontSize: "1.15rem",
              maxWidth: "800px",
              margin: "0 auto",
              lineHeight: "1.7",
            }}
          >
            Explore our specialized medical departments, each staffed with
            expert healthcare professionals and equipped with state-of-the-art
            technology to ensure you receive the best possible care.
          </p>
          <div
            style={{
              borderRadius: "15px",
              overflow: "hidden",
              boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
              padding: "20px",
              background: "#fafafa",
            }}
          >
            <DepartmentCarousel />
          </div>
        </div>
      </section>

      {/* Additional Information Section */}
      <section
        className="py-5"
        style={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          color: "white",
        }}
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-8 mx-auto text-center">
              <h3
                className="mb-5"
                style={{
                  fontSize: "2.2rem",
                  fontWeight: "500",
                }}
              >
                Why Choose Our Medical Services?
              </h3>
              <div className="row">
                <div
                  className="col-md-4 mb-4"
                  style={{
                    padding: "25px 15px",
                  }}
                >
                  <div
                    className="p-4 rounded"
                    style={{
                      background: "rgba(255,255,255,0.1)",
                      backdropFilter: "blur(10px)",
                      border: "1px solid rgba(255,255,255,0.2)",
                      height: "100%",
                      transition: "transform 0.3s ease",
                    }}
                  >
                    <h5
                      className="mb-3"
                      style={{
                        color: "#bbdefb",
                        fontWeight: "600",
                      }}
                    >
                      Expert Team
                    </h5>
                    <p
                      className="small mb-0"
                      style={{
                        color: "#e3f2fd",
                        lineHeight: "1.6",
                      }}
                    >
                      Board-certified physicians and healthcare professionals
                    </p>
                  </div>
                </div>
                <div
                  className="col-md-4 mb-4"
                  style={{
                    padding: "25px 15px",
                  }}
                >
                  <div
                    className="p-4 rounded"
                    style={{
                      background: "rgba(255,255,255,0.1)",
                      backdropFilter: "blur(10px)",
                      border: "1px solid rgba(255,255,255,0.2)",
                      height: "100%",
                      transition: "transform 0.3s ease",
                    }}
                  >
                    <h5
                      className="mb-3"
                      style={{
                        color: "#bbdefb",
                        fontWeight: "600",
                      }}
                    >
                      Modern Facilities
                    </h5>
                    <p
                      className="small mb-0"
                      style={{
                        color: "#e3f2fd",
                        lineHeight: "1.6",
                      }}
                    >
                      State-of-the-art medical equipment and technology
                    </p>
                  </div>
                </div>
                <div
                  className="col-md-4 mb-4"
                  style={{
                    padding: "25px 15px",
                  }}
                >
                  <div
                    className="p-4 rounded"
                    style={{
                      background: "rgba(255,255,255,0.1)",
                      backdropFilter: "blur(10px)",
                      border: "1px solid rgba(255,255,255,0.2)",
                      height: "100%",
                      transition: "transform 0.3s ease",
                    }}
                  >
                    <h5
                      className="mb-3"
                      style={{
                        color: "#bbdefb",
                        fontWeight: "600",
                      }}
                    >
                      Patient-Centered
                    </h5>
                    <p
                      className="small mb-0"
                      style={{
                        color: "#e3f2fd",
                        lineHeight: "1.6",
                      }}
                    >
                      Compassionate care tailored to your individual needs
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section
        className="py-5 text-center"
        style={{
          background: "#ffffff",
          borderTop: "1px solid #e0e0e0",
        }}
      >
        <div className="container">
          <h4
            className="mb-4"
            style={{
              color: "#2c3e50",
              fontSize: "2rem",
              fontWeight: "500",
            }}
          >
            Ready to Take the Next Step?
          </h4>
          <p
            className="mb-5 lead"
            style={{
              color: "#546e7a",
              fontSize: "1.2rem",
            }}
          >
            Contact us today to schedule an appointment or learn more about our
            services.
          </p>
          <button
            className="btn btn-lg me-3 px-4 py-3"
            style={{
              background: "linear-gradient(135deg, #1976d2, #42a5f5)",
              color: "white",
              border: "none",
              borderRadius: "50px",
              fontWeight: "600",
              fontSize: "1.1rem",
              transition: "all 0.3s ease",
              boxShadow: "0 4px 15px rgba(25, 118, 210, 0.3)",
            }}
            onClick={handelBooking}
          >
            Book Appointment
          </button>
        </div>
      </section>
    </div>
  );
}

export default MedicalService;
