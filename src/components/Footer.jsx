import { Col, Container, Row } from "./grid";

export default function Footer() {
  return (
    <div className="footer py-20">
      <Container>
        <Row className="justify-center">
          <Col xs={12} md={7} xl={6}>
            <div className="text-center">
              Footer
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  )
}
