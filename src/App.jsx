import { useState } from "react";
import "./App.css";

import StudentRegistration from "./components/StudentRegistration";
import AppointmentBooking from "./components/AppointmentBooking";
import DocumentRequest from "./components/DocumentRequest";
import ICTSupport from "./components/ICTSupport";
import ServiceFeedback from "./components/ServiceFeedback";

function App() {
  const [activePage, setActivePage] = useState("dashboard");

  const services = [
    {
      id: "registration",
      number: "01",
      title: "Student Registration",
      description: "Register your student details and academic programme.",
      icon: "🎓",
    },
    {
      id: "appointments",
      number: "02",
      title: "Appointment Booking",
      description: "Schedule a meeting with a university department.",
      icon: "📅",
    },
    {
      id: "documents",
      number: "03",
      title: "Academic Documents",
      description: "Request transcripts and other academic letters.",
      icon: "📄",
    },
    {
      id: "ict",
      number: "04",
      title: "ICT Support",
      description: "Report LMS, portal, email and connectivity problems.",
      icon: "💻",
    },
    {
      id: "feedback",
      number: "05",
      title: "Service Feedback",
      description: "Rate university services and share suggestions.",
      icon: "⭐",
    },
  ];

  const renderPage = () => {
    switch (activePage) {
      case "registration":
        return <StudentRegistration />;
      case "appointments":
        return <AppointmentBooking />;
      case "documents":
        return <DocumentRequest />;
      case "ict":
        return <ICTSupport />;
      case "feedback":
        return <ServiceFeedback />;
      default:
        return (
          <>
            <div className="welcome-banner">
              <div>
                <span className="welcome-label">STUDENT SERVICES PORTAL</span>
                <h1>Welcome, Student! 👋</h1>
                <p>Access your university services easily from one place.</p>
              </div>
              <div className="welcome-icon">🎓</div>
            </div>

            <div className="section-heading">
              <div>
                <h2>Available Services</h2>
                <p>Select a service to get started.</p>
              </div>
              <span className="service-count">05 SERVICES</span>
            </div>

            <div className="service-grid">
              {services.map((service) => (
                <button
                  className="service-card"
                  key={service.id}
                  onClick={() => setActivePage(service.id)}
                >
                  <div className="service-card-top">
                    <span className="service-number">
                      {service.number}
                    </span>
                    <span className="service-icon">
                      {service.icon}
                    </span>
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <span className="access-link">
                    Access service <span>→</span>
                  </span>
                </button>
              ))}
            </div>

            <div className="information-banner">
              <span>ℹ️</span>
              <div>
                <strong>Student Information</strong>
                <p>
                  This portal provides simulated university services
                  for demonstration and academic purposes.
                </p>
              </div>
            </div>
          </>
        );
    }
  };

  const activeService = services.find(
    (service) => service.id === activePage
  );

  return (
    <div className="app-layout">
      <header className="top-header">
        <div className="university-brand">
          <div className="university-logo">KSU</div>
          <div>
            <h2>KISII UNIVERSITY</h2>
            <p>Student Services Portal</p>
          </div>
        </div>

        <div className="header-right">
          <span className="online-indicator"></span>
          Student Portal
        </div>
      </header>

      <div className="main-layout">
        <aside className="sidebar">
          <div className="sidebar-title">STUDENT SERVICES</div>

          <button
            className={`nav-item ${
              activePage === "dashboard" ? "active" : ""
            }`}
            onClick={() => setActivePage("dashboard")}
          >
            <span>⌂</span> Dashboard
          </button>

          {services.map((service) => (
            <button
              key={service.id}
              className={`nav-item ${
                activePage === service.id ? "active" : ""
              }`}
              onClick={() => setActivePage(service.id)}
            >
              <span>{service.number}</span>
              {service.title === "Academic Documents"
                ? "Documents"
                : service.title === "Appointment Booking"
                ? "Appointments"
                : service.title === "Student Registration"
                ? "Registration"
                : service.title === "Service Feedback"
                ? "Feedback"
                : service.title}
            </button>
          ))}

          <div className="sidebar-note">
            <span>🎓</span>
            <p>Learning and serving together.</p>
          </div>
        </aside>

        <main className="main-content">
          <div className="breadcrumb">
            <button onClick={() => setActivePage("dashboard")}>
              Home
            </button>
            <span>/</span>
            <span>{activeService ? activeService.title : "Dashboard"}</span>
          </div>

          {activePage !== "dashboard" && (
            <button
              className="back-button"
              onClick={() => setActivePage("dashboard")}
            >
              ← Back to Dashboard
            </button>
          )}

          {renderPage()}
        </main>
      </div>

      <footer className="footer">
        <span>SOEN 303 • Educational Prototype</span>
        <span>No data is sent to the University</span>
        <span>© 2026 Kisii University Student Services</span>
      </footer>
    </div>
  );
}

export default App;