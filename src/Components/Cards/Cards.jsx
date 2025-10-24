import React from "react";
import "./Cards.css";
import { Card, Container, Row, Col } from "react-bootstrap";
const Cards = () => {
  const stakeholderDetails = [
    "practical handoffs between functions",
    "upfront clarity",
    "visibility boundaries",
    "unifying objectives",
    "feedback loops",
    "unifying expectations",
    "preferences",
    "owner, dependent, contributor roles",
  ];
  const rightCards = [
    "Product Details",
    "Vendor Deliverables",
    "Product Initiatives",
    "Relevant Context",
    "Assurances",
    "Documentation",
    "Stakeholder Alignment",
    "Operational Elements",
    "Logistics Details",
  ];
  return (
    <section className="cards-section">
      {" "}
      <Container fluid>
        {" "}
        {/* ===== Top Heading Section ===== */}{" "}
        <Row>
          {" "}
          <Col md={12} className="text-center">
            {" "}
            <h1 className="main-heading">
              {" "}
              Stop chasing and consolidating <br />{" "}
              <span>to get products right</span>{" "}
            </h1>{" "}
            <p className="sub-text">
              {" "}
              We make sure you have it. No more bottlenecks from scattered
              details and convoluted tasks. Enjoy all these things on-hand and
              done right for the people that need it.{" "}
            </p>{" "}
          </Col>{" "}
        </Row>{" "}
        {/* ===== Outer Big Card Section ===== */}{" "}
        <Card className="outer-big-card mt-5">
          {" "}
          <Row className="align-items-stretch justify-content-center cards-row">
            {" "}
            {/* ===== Left Big Card ===== */}{" "}
            <Col md={6} className="left-col">
              {" "}
              <div className="stakeholder-card">
                {" "}
                <h3>Stakeholder Alignment</h3>{" "}
                <div className="stakeholder-tags">
                  {" "}
                  {stakeholderDetails.map((item, index) => (
                    <span key={index}>{item}</span>
                  ))}{" "}
                </div>{" "}
              </div>{" "}
            </Col>{" "}
            {/* ===== Right Big Card containing 2-per-row Small Cards ===== */}{" "}
            <Col md={6} className="right-col">
              {" "}
              <Card className="right-wrapper-card p-4">
                {" "}
                {/* ✅ Fix: Use d-flex flex-wrap to control layout properly */}{" "}
                <div className="d-flex flex-wrap justify-content-between">
                  {" "}
                  {rightCards.map((title, index) => (
                    <Card
                      className="custom-card text-center right-small-card"
                      key={index}
                    >
                      {" "}
                      <div className="card-content">
                        {" "}
                        <div className="card-icon"></div> <h5>{title}</h5>{" "}
                      </div>{" "}
                    </Card>
                  ))}{" "}
                </div>{" "}
              </Card>{" "}
            </Col>{" "}
          </Row>{" "}
        </Card>{" "}
      </Container>{" "}
    </section>
  );
};
export default Cards;
