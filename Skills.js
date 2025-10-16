import React from 'react';
import { Container, Badge, Row, Col } from 'react-bootstrap';

const skillsList = [
  'C',
  'C++',
  'JavaScript',
  'ReactJS',
  'HTML/CSS',
  'IoT (ESP32)',
  'ThingSpeak',
  'MIT App Inventor',
  'Git & GitHub',
  'AI/ML',
];

const Skills = () => (
  <Container id="skills" className="my-5">
    <h2 className="mb-4">Technical Skills</h2>
    <p>These are my main technical competencies highlighted from my projects and GitHub contributions:</p>
    <Row>
      {skillsList.map((skill, index) => (
        <Col key={index} xs="auto" className="mb-2">
          <Badge
            bg="info"
            pill
            style={{ fontSize: '0.9rem', padding: '0.5em 0.8em', cursor: 'default' }}
          >
            {skill}
          </Badge>
        </Col>
      ))}
    </Row>
  </Container>
);

export default Skills;
