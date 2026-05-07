import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

function About() {
  return (
    <div style={{ background: "#f8f9fa", minHeight: "100vh", paddingBottom: "40px" }}>
      <Container>

        {/* Page Title */}
        <div className="text-center pt-4 mb-4">
          <h1 className="fw-bold text-primary">🛕 About DARSHANIKA</h1>
          <p className="text-muted">
            A digital temple directory connecting devotees with sacred places
          </p>
        </div>

        {/* About Project */}
        <Card className="shadow mb-4">
          <Card.Body>
            <h3 className="text-warning fw-bold mb-3">About the Project</h3>
            <p style={{ textAlign: "justify" }}>
              <strong>DARSHANIKA – The Temple Directory</strong> is a digital platform designed
              to help devotees and visitors easily discover temples and sacred places
              within a region. The main purpose of this application is to provide
              reliable and organized information about temples, their history,
              rituals, facilities, and important events so that devotees can plan
              their visits comfortably and conveniently.
            </p>

            <p style={{ textAlign: "justify" }}>
              This platform acts as a centralized temple information system where
              users can explore temples, learn about their spiritual significance,
              view images and videos, and access important details such as temple
              timings, pooja schedules, festivals, and services provided by temple
              trusts.
            </p>
          </Card.Body>
        </Card>

        {/* Key Features */}
        <h3 className="text-center fw-bold text-success mb-4">
          ✨ Key Features
        </h3>

        <Row>

          <Col md={4} className="mb-3">
            <Card className="shadow h-100">
              <Card.Body>
                <h5>📍 Temple Directory</h5>
                <p>
                  Explore temples in a particular region with organized
                  information about location, category, and spiritual importance.
                </p>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4} className="mb-3">
            <Card className="shadow h-100">
              <Card.Body>
                <h5>📜 Temple Details</h5>
                <p>
                  Each temple includes information such as history, timings,
                  pooja details, festivals, trustees, and prasadi facilities.
                </p>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4} className="mb-3">
            <Card className="shadow h-100">
              <Card.Body>
                <h5>🔍 Search & Filter</h5>
                <p>
                  Users can easily search and filter temples based on name,
                  location, or religion category.
                </p>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4} className="mb-3">
            <Card className="shadow h-100">
              <Card.Body>
                <h5>🖼 Temple Gallery</h5>
                <p>
                  Each temple contains photos and videos to give devotees a
                  visual experience before visiting the temple.
                </p>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4} className="mb-3">
            <Card className="shadow h-100">
              <Card.Body>
                <h5>🗺 Map Navigation</h5>
                <p>
                  Integrated maps help devotees easily locate temples and get
                  directions for visiting them.
                </p>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4} className="mb-3">
            <Card className="shadow h-100">
              <Card.Body>
                <h5>❓ FAQ Assistance</h5>
                <p>
                  Users can ask common temple-related questions and receive
                  helpful answers instantly.
                </p>
              </Card.Body>
            </Card>
          </Col>

        </Row>

        {/* Technologies */}
        <Card className="shadow mb-4 mt-3">
          <Card.Body>
            <h3 className="text-primary fw-bold mb-3">💻 Technologies Used</h3>

            <Row>

              <Col md={4}>
                <h5>Frontend</h5>
                <ul>
                  <li>React.js</li>
                  <li>Bootstrap</li>
                  <li>Redux</li>
                </ul>
              </Col>

              <Col md={4}>
                <h5>Backend</h5>
                <ul>
                  <li>Node.js</li>
                  <li>Express.js</li>
                  <li>REST API</li>
                </ul>
              </Col>

              <Col md={4}>
                <h5>Database</h5>
                <ul>
                  <li>MongoDB</li>
                </ul>
              </Col>

            </Row>
          </Card.Body>
        </Card>

        {/* Future Scope */}
        <Card className="shadow">
          <Card.Body>

            <h3 className="text-danger fw-bold mb-3">🚀 Future Scope</h3>

            <ul style={{ lineHeight: "1.8" }}>

              <li>
                <strong>AI Temple Visit Planner:</strong> Devotees will be able
                to generate intelligent temple visit plans based on their
                preferences, budget, and selected temples.
              </li>

              <li>
                <strong>District to National Expansion:</strong> The application
                can expand from district-level temple data to state-level and
                eventually a nationwide temple directory across India.
              </li>

              <li>
                <strong>Multi-Language Support:</strong> The system will support
                multiple languages such as Marathi, Hindi, English, and other
                regional languages to make the platform accessible to a wider
                audience.
              </li>

              <li>
                <strong>Mobile Application:</strong> The project can be extended
                into a mobile application to provide better accessibility for
                devotees.
              </li>

              <li>
                <strong>Temple Event Notifications:</strong> Users can receive
                alerts about upcoming festivals, pooja schedules, and special
                temple events.
              </li>

            </ul>

          </Card.Body>
        </Card>

      </Container>
    </div>
  );
}

export default About;