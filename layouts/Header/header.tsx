"use client";
import React, { useContext, useState, useEffect } from "react";
import { Navbar, Nav, Container, Button, Dropdown } from "react-bootstrap";
import { usePathname } from "next/navigation";
import "../../src/style/header.css";
import { AuthContext } from "@/hook/authContext";

const Header = () => {
  const { token, user, logout } = useContext(AuthContext);
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const isHomePage = pathname === "/";

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Determine header style based on page and scroll position
  const getHeaderStyle = () => {
    if (isHomePage) {
      // On home page - transparent on hero, white after scroll
      return isScrolled ? "white-bg" : "transparent-bg";
    } else {
      // On other pages - always white background
      return "white-bg";
    }
  };

  const headerStyle = getHeaderStyle();
  const isTransparent = headerStyle === "transparent-bg";

  return (
    <Navbar
      expand="lg"
      className={`navbar-custom fixed-top ${headerStyle}`}
      data-header-style={headerStyle}
    >
      <Container>
        <Navbar.Brand href="/">
          {/* <img
            src={isTransparent ? "/asserts/apollo-logo-white.svg" : "/asserts/apollo-logo.svg"}
            alt="Apollo Hospitals"
            height="40"
          /> */}
          {isTransparent ? (
            <span
              style={{ color: "#fff", fontWeight: 700, fontSize: "1.6rem" }}
            >
              HMS<span style={{ color: "#1ea7fd" }}>+</span>
            </span>
          ) : (
            <span
              style={{ color: "#000", fontWeight: 700, fontSize: "1.6rem" }}
            >
              HMS<span style={{ color: "#1ea7fd" }}>+</span>
            </span>
          )}
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav className="ms-auto align-items-center" navbarScroll>
            <Nav.Link
              href="/"
              className={isTransparent ? "text-white" : "text-dark"}
            >
              Home
            </Nav.Link>

            <Nav.Link
              href="/doctors"
              className={isTransparent ? "text-white" : "text-dark"}
            >
              Find Doctors
            </Nav.Link>
            <Nav.Link
              href="/clinicLocation"
              className={isTransparent ? "text-white" : "text-dark"}
            >
              Find Hospital
            </Nav.Link>
            <Nav.Link
              href="/medicalService"
              className={isTransparent ? "text-white" : "text-dark"}
            >
              Medical Services
            </Nav.Link>

            {/* Login and Register Buttons */}
            {token ? (
              <div className="d-flex ms-3 align-items-center">
                <Dropdown>
                  <Dropdown.Toggle
                    variant={
                      isTransparent ? "outline-light" : "outline-primary"
                    }
                    id="dropdown-basic"
                  >
                    {user?.name}
                  </Dropdown.Toggle>
                  <Dropdown.Menu>
                    <Dropdown.Item href="/dashboard">Dashboard</Dropdown.Item>
                    <Dropdown.Item onClick={logout}>Logout</Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </div>
            ) : (
              <div className="d-flex ms-3">
                {/* Login Button */}
                <Dropdown>
                  <Dropdown.Toggle
                    variant={
                      isTransparent ? "outline-light" : "outline-primary"
                    }
                    id="dropdown-basic"
                  >
                    Login
                  </Dropdown.Toggle>
                  <Dropdown.Menu>
                    <Dropdown.Item href="/login">Patient Login</Dropdown.Item>
                    <Dropdown.Item href="http://localhost:8400/staff-login">
                      Staff Login
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>

                {/* Register Button */}
                <Button
                  variant={isTransparent ? "outline-light" : "primary"}
                  className="ms-2"
                  href="/register"
                >
                  Register
                </Button>
              </div>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
