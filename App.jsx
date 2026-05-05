import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Navbar, Nav, Container, Button, Row, Col, Card, Form } from 'react-bootstrap';

export default function App() {
  return (
    <>
      {/* Navbar */}
      <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
        <Container>
          <Navbar.Brand href="#">Become A Hero</Navbar.Brand>
          <Navbar.Toggle />
          <Navbar.Collapse>
            <Nav className="ms-auto">
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#about">About</Nav.Link>
              <Nav.Link href="#heroes">Heroes</Nav.Link>
              <Nav.Link href="#contact">Contact</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Hero Section */}
      <div
        id="home"
        style={{
          backgroundImage: "url('https://img1.wallspic.com/crops/3/6/6/0/8/180663/180663-batman-catwoman-joker-dc_comics-2560x1440.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "90vh",
          display: "flex",
          alignItems: "center",
          color: "white"
        }}
      >
        <Container>
          <h1 style={{ fontSize: "4rem", fontWeight: "bold" }}>Become A Hero</h1>
          <p style={{ fontSize: "1.5rem" }}>Heroes are born to be fearless, to rise, and to inspire.</p>
          <Button variant="primary" size="lg">Start Your Journey</Button>
        </Container>
      </div>

      {/* About Section */}
      <Container className="py-5" id="about">
        <Row>
          <Col md={6}>
            <h2>Why Become a Hero?</h2>
            <p>
              Becoming a hero is not about superpowers, it's about courage,
              determination, and making a difference in the world. Every great
              journey begins with a single step.
            </p>
          </Col>
          <Col md={6}>
            <img
              src="https://gcdn.thunderstore.io/live/repository/icons/WILLOS-Homelander-1.0.1.png.256x256_q95_crop.png"
              alt="about"
              className="img-fluid"
              style={{height : "20rem", marginLeft : "10rem"}}
            />
          </Col>
        </Row>
      </Container>

      {/* Hero Options Cards */}
      <Container className="py-5" id="heroes">
        <h2 className="text-center mb-4">Choose Your Hero Path</h2>
        <Row>
          {["Warrior", "Protector", "Leader"].map((type, i) => (
            <Col md={4} key={i}>
              <Card className="text-center shadow">
                <Card.Img variant="top" src={`https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSt9Ca_v1TfZ8ztqhL2kGkZc00o0jWT9-ruCQ&s?text=${type}`} />
                <Card.Body>
                  <Card.Title>{type}</Card.Title>
                  <Card.Text>
                    Step into the role of a {type.toLowerCase()} and make your mark.
                  </Card.Text>
                  <Button variant="primary">Select</Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Contact Section */}
      <Container className="py-5" id="contact">
        <h2 className="text-center mb-4">Contact Us</h2>
        <Row className="justify-content-center">
          <Col md={6}>
            <Form>
              <Form.Group className="mb-3">
                <Form.Control type="text" placeholder="Your Name" />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Control type="email" placeholder="Your Email" />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Control as="textarea" rows={3} placeholder="Your Message" />
              </Form.Group>
              <Button variant="primary" type="submit">Send Message</Button>
            </Form>
          </Col>
        </Row>
      </Container>

      {/* Footer */}
      <div style={{ background: '#000', color: 'white', padding: '20px' }}>
        <Container className="text-center">
          <p>© 2026 Become A Hero. All rights reserved.</p>
        </Container>
      </div>
    </>
  );
}
