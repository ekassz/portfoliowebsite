import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "../Particle";
import Organizations from "./Organizations";
import PastOrganizations from "./PastOrganizations";
import Aboutcard from "./AboutCard";
import csImage from "../../Assets/csgrad.JPG";

function About() {
  return (
    <Container fluid className="about-section">
      <Particle />
      <Container>
        <Row style={{ justifyContent: "center", padding: "10px" }}>
            <h1 style={{ fontSize: "2.1em", paddingBottom: "20px" }}>
              Know Who <strong className="purple">I am</strong>
            </h1>
            <Aboutcard />
          
          <Col>
          <h1 style={{ paddingTop: "30px" , paddingBottom: "0px" ,marginBottom: "10px" }}>
            <strong className="purple">Graduate</strong> Organization Involvement
          </h1>
          <div style={{marginTop: "0px"}}>
          <Organizations />
          </div>
          </Col>
        </Row>

        <Row>
          <Col>
          <h1 style={{ paddingTop: "30px" , paddingBottom: "0px" ,marginBottom: "10px" }}>
            <strong className="purple">Undergraduate</strong> Organization Involvement
          </h1>
          <div style={{marginTop: "0px"}}>
          <PastOrganizations />
          </div>
          </Col>
        </Row>
        

      </Container>
    </Container>
  );
}

export default About;
