// src/App.js
import React from "react";
import { Navbar, Container, Nav, Card, Row, Col } from "react-bootstrap";

function App() {
  return (
    <>
      <div className="App">
        {/* Navbar */}
        <Navbar bg="dark" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#home">React-Bootstrap Demo</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link href="#home">Home</Nav.Link>
                <Nav.Link href="#about">About</Nav.Link>
                <Nav.Link href="#contact">Contact</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        {/* Heading */}
        <Container className="text-center my-4">
          <h1>Welcome to My React-Bootstrap Page</h1>
          <p className="text-muted">Built using React and React-Bootstrap</p>
        </Container>

        {/* Cards Section */}
        <Container className="my-5">
          <Row className="justify-content-center">
            <Col md={4}>
              <Card style={{ width: "18rem" }}>
                <Card.Img
                  variant="top"
                  src="https://blog.openreplay.com/images/integrate-bootstrap-in-your-react-projects-with-these-2-libraries/images/hero.jpg"
                />
                <Card.Body>
                  <Card.Title>Card Title 1</Card.Title>
                  <Card.Text>
                    This is a simple card example built using React-Bootstrap.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card style={{ width: "18rem" }}>
                <Card.Img
                  variant="top"
                  src="https://blog.openreplay.com/images/integrate-bootstrap-in-your-react-projects-with-these-2-libraries/images/hero.jpg"
                />
                <Card.Body>
                  <Card.Title>Card Title 2</Card.Title>
                  <Card.Text>
                    React-Bootstrap helps you create clean and responsive UI components.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card style={{ width: "18rem" }}>
                <Card.Img
                  variant="top"
                  src="https://blog.openreplay.com/images/integrate-bootstrap-in-your-react-projects-with-these-2-libraries/images/hero.jpg"
                />
                <Card.Body>
                  <Card.Title>Card Title 3</Card.Title>
                  <Card.Text>
                    Explore the documentation for more advanced features and layouts.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}

export default App;
