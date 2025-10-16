import React from 'react';
import { Container, Card, Row, Col } from 'react-bootstrap';

const projectsList = [
  {
    title: 'IoT Codes for ESP32',
    description:
      'Developed various IoT applications using ESP32, enabling remote monitoring and control of devices.',
  },
  {
    title: 'Travel Website',
    description:
      'Created a responsive travel website using HTML and CSS, showcasing various tourist destinations.',
  },
  {
    title: 'App Development',
    description:
      'Developed mobile applications using MIT App Inventor, focusing on user-friendly interfaces and functionalities.',
  },
];

const Projects = () => (
  <Container id="projects" className="my-5">
    <h2 className="mb-4">Projects</h2>
    <Row>
      {projectsList.map((project, index) => (
        <Col key={index} md={6} lg={4} className="mb-4">
          <Card className="h-100 shadow-sm">
            <Card.Body>
              <Card.Title>{project.title}</Card.Title>
              <Card.Text>{project.description}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  </Container>
);

export default Projects;
