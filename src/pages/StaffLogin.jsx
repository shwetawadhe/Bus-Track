import React from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const StaffLogin = () => {
  return (
    <div
  style={{
    backgroundColor: "#eceff1",
    minHeight: "100vh",
    width: "100%",
    display: "flex",
    alignItems: "center",
  }}
>
      <Container fluid className="p-0">
        <Row className="h-100 m-0">
          
          {/* Left Column - Information & Features */}
          <Col lg={5} className="d-none d-lg-flex flex-column align-items-center justify-content-center p-5" 
style={{ backgroundColor: '#eceff1', borderRight: '1px solid #eaeaea' }}>
            <div className="text-center mb-5">
              <div 
                className="mx-auto d-flex align-items-center justify-content-center mb-3" 
                style={{ width: '120px', height: '120px', backgroundColor: '#fce8e8', borderRadius: '50%' }}
              >
                <span style={{ fontSize: '3.5rem' }}>👮‍♂️</span>
              </div>
              <h2 style={{ fontWeight: '800', fontSize: '2.2rem', color: '#111' }} className="mt-2">Staff Portal</h2>
              <p style={{ color: '#718096' }}>Manage routes, schedules & passengers</p>
            </div>

            <div className="w-100" style={{ maxWidth: '400px' }}>
              <Card className="border-0 shadow-sm mb-3" style={{ borderRadius: '12px' }}>
                <Card.Body className="d-flex align-items-center p-3">
                  <div className="me-3 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px', backgroundColor: '#eef2ff', borderRadius: '50%', color: '#4f46e5' }}>🗺️</div>
                  <div>
                    <h6 className="m-0" style={{ fontWeight: '700', fontSize: '0.9rem' }}>Route Management</h6>
                    <small style={{ color: '#a0aec0', fontSize: '0.75rem' }}>Update and manage bus routes</small>
                  </div>
                </Card.Body>
              </Card>

              <Card className="border-0 shadow-sm mb-3" style={{ borderRadius: '12px' }}>
                <Card.Body className="d-flex align-items-center p-3">
                  <div className="me-3 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px', backgroundColor: '#fffbeb', borderRadius: '50%', color: '#d97706' }}>📋</div>
                  <div>
                    <h6 className="m-0" style={{ fontWeight: '700', fontSize: '0.9rem' }}>Schedule Control</h6>
                    <small style={{ color: '#a0aec0', fontSize: '0.75rem' }}>Set and modify bus schedules</small>
                  </div>
                </Card.Body>
              </Card>

              <Card className="border-0 shadow-sm" style={{ borderRadius: '12px' }}>
                <Card.Body className="d-flex align-items-center p-3">
                  <div className="me-3 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px', backgroundColor: '#f3f4f6', borderRadius: '50%', color: '#4a5568' }}>👥</div>
                  <div>
                    <h6 className="m-0" style={{ fontWeight: '700', fontSize: '0.9rem' }}>Passenger Tracking</h6>
                    <small style={{ color: '#a0aec0', fontSize: '0.75rem' }}>Monitor ridership and capacity</small>
                  </div>
                </Card.Body>
              </Card>
            </div>
          </Col>

          {/* Right Column - Login Form */}
          <Col lg={7} xs={12} className="d-flex align-items-center justify-content-center p-4 p-lg-5">
            <div 
              style={{ 
                width: '100%', 
                maxWidth: '500px', 
                backgroundColor: '#ffffff', 
                padding: '40px', 
                borderRadius: '12px',
                boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
                borderTop: '4px solid #ef3b3a'
              }}
            >
              <div className="text-center mb-4">
                <h2 style={{ fontWeight: '800', color: '#111' }}>Staff Sign In</h2>
                <p style={{ color: '#718096', fontSize: '0.9rem' }}>Access the staff management portal</p>
              </div>

              {/* Role Toggle */}
              <div className="d-flex p-1 mb-4" style={{ backgroundColor: '#f3f4f6', borderRadius: '8px' }}>
                <Link to="/login" className="flex-fill text-center py-2" style={{ color: '#718096', borderRadius: '6px', textDecoration: 'none', fontWeight: '500', fontSize: '0.85rem' }}>
                  User
                </Link>
                <Link to="/staff-login" className="flex-fill text-center py-2" style={{ backgroundColor: '#111', color: '#fff', borderRadius: '6px', textDecoration: 'none', fontWeight: '600', fontSize: '0.85rem' }}>
                  Staff
                </Link>
                <div className="flex-fill text-center py-2" style={{ color: '#a0aec0', borderRadius: '6px', fontWeight: '500', fontSize: '0.85rem', cursor: 'not-allowed' }}>
                  Admin
                </div>
              </div>

              <Form>
                <Form.Group className="mb-4">
                  <Form.Label style={{ fontSize: '0.75rem', fontWeight: '700', color: '#111', letterSpacing: '0.5px' }}>STAFF ID</Form.Label>
                  <Form.Control type="text" placeholder="Enter your staff ID (e.g. BT-2024-001)" className="shadow-none py-2.5" style={{ fontSize: '0.9rem', borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label style={{ fontSize: '0.75rem', fontWeight: '700', color: '#111', letterSpacing: '0.5px' }}>PASSWORD</Form.Label>
                  <div className="d-flex align-items-center" style={{ border: '1px solid #e2e8f0', borderRadius: '8px', overflow: 'hidden' }}>
                    <Form.Control type="password" placeholder="••••••••••••" className="border-0 shadow-none py-2.5" style={{ fontSize: '0.9rem' }} />
                    <Button variant="link" className="text-decoration-none shadow-none px-3" style={{ fontSize: '0.75rem', color: '#ef3b3a', fontWeight: '700' }}>Show</Button>
                  </div>
                </Form.Group>

                <div className="d-flex justify-content-between align-items-center mb-4">
                  <Form.Check type="checkbox" label="Remember me" id="remember-me" style={{ fontSize: '0.85rem', color: '#4a5568' }} />
                  <a href="#forgot" style={{ fontSize: '0.8rem', color: '#ef3b3a', fontWeight: '600', textDecoration: 'none' }}>Forgot password?</a>
                </div>

                <Button className="w-100 py-2.5 mb-4" style={{ backgroundColor: '#ef3b3a', border: 'none', borderRadius: '8px', fontWeight: '700' }}>
                  Sign In to Staff Portal &rarr;
                </Button>
              </Form>

              <div className="d-flex align-items-center mb-4">
                <hr className="flex-fill m-0" style={{ borderColor: '#e2e8f0' }} />
                <span className="px-3" style={{ color: '#a0aec0', fontSize: '0.75rem' }}>or continue with</span>
                <hr className="flex-fill m-0" style={{ borderColor: '#e2e8f0' }} />
              </div>

              <Button variant="outline-dark" className="w-100 py-2 mb-4 d-flex align-items-center justify-content-center shadow-none" style={{ borderRadius: '8px', borderColor: '#e2e8f0', color: '#4a5568', fontWeight: '600' }}>
                <span style={{ color: '#4285F4', fontWeight: '800', marginRight: '10px' }}>G</span> Continue with Google
              </Button>

              <div className="text-center mb-4">
                <span style={{ color: '#a0aec0', fontSize: '0.8rem' }}>Not a staff member? Contact admin</span><br />
                <a href="mailto:admin@bustrack.in" style={{ color: '#ef3b3a', fontWeight: '700', textDecoration: 'none', fontSize: '0.85rem' }}>admin@bustrack.in</a>
              </div>

              <div className="text-center p-2" style={{ backgroundColor: '#f8f9fa', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '0.7rem', color: '#718096' }}>🔒 Secure Staff Access · All sessions are logged</span>
              </div>

            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default StaffLogin;