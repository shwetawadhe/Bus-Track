import React from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
// import bus-left from "../assets/Images/bus-left.svg";

// import clock from "../assets/clock.svg";
// import clock from "../assets/clock.svg";
// import clock from "../assets/clock.svg";

// import bus-left  from '../assets/images/bus-left.png';

const UserLogin = () => {
  return (
 <div
  style={{
    backgroundColor: "#eceff1",
    minHeight: "100vh",
    width: "100%",
  }}
>
  
    <Container fluid>
      <Row className="g-0">
          
          <Col lg={5} className="d-none d-lg-flex flex-column align-items-center justify-content-center p-5" style={{
  backgroundColor: "transparent",
  borderRight: "none",
}}>

            <div className="text-center mb-5">
              <div 
                className="mx-auto d-flex align-items-center justify-content-center mb-3" 
                style={{ width: '120px', height: '120px', backgroundColor: '#fce8e8', borderRadius: '50%' }}
              >
                <span style={{ fontSize: '3.5rem' }}></span>
              </div>
              <h4 style={{ fontWeight: '800', color: '#4a5568', letterSpacing: '1px' }}>BUS TRACK</h4>
              <h2 style={{ fontWeight: '800', fontSize: '2.2rem', color: '#111' }} className="mt-2">Welcome Back!</h2>
              <p style={{ color: '#718096' }}>Sign in to track your bus in real-time</p>
            </div>

            <div className="w-100" style={{ maxWidth: '400px' }}>
              <Card className="border-0 shadow-sm mb-3" style={{ borderRadius: '12px' }}>
                <Card.Body className="d-flex align-items-center p-3">
                  <div className="me-3 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px', backgroundColor: '#fce8e8', borderRadius: '50%', color: '#ef3b3a' }}>
                    
                  </div>
                  <div>
                    <h6 className="m-0" style={{ fontWeight: '700', fontSize: '0.9rem' }}>Live Bus Tracking</h6>
                    <small style={{ color: '#a0aec0', fontSize: '0.75rem' }}>Know exactly where your bus is</small>
                  </div>
                </Card.Body>
              </Card>

              <Card className="border-0 shadow-sm mb-3" style={{ borderRadius: '12px' }}>
                <Card.Body className="d-flex align-items-center p-3">
                  <div className="me-3 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px', backgroundColor: '#f3f4f6', borderRadius: '50%', color: '#4a5568' }}>⏱️</div>
                  <div>
                    <h6 className="m-0" style={{ fontWeight: '700', fontSize: '0.9rem' }}>Real-Time ETAs</h6>
                    <small style={{ color: '#a0aec0', fontSize: '0.75rem' }}>Accurate arrival predictions</small>
                  </div>
                </Card.Body>
              </Card>

              <Card className="border-0 shadow-sm" style={{ borderRadius: '12px' }}>
                <Card.Body className="d-flex align-items-center p-3">
                  <div className="me-3 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px', backgroundColor: '#fffaf0', borderRadius: '50%', color: '#dd6b20' }}>🎁</div>
                  <div>
                    <h6 className="m-0" style={{ fontWeight: '700', fontSize: '0.9rem' }}>New User: 5 Free Passes</h6>
                    <small style={{ color: '#a0aec0', fontSize: '0.75rem' }}>Signup bonus — worth ₹150</small>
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
                <h2 style={{ fontWeight: '800', color: '#111' }}>Sign In</h2>
                <p style={{ color: '#718096', fontSize: '0.9rem' }}>Choose your role to continue</p>
              </div>

              {/* Role Toggle */}
              <div className="d-flex p-1 mb-4" style={{ backgroundColor: '#f3f4f6', borderRadius: '8px' }}>
                <Link to="/login" className="flex-fill text-center py-2" style={{ backgroundColor: '#111', color: '#fff', borderRadius: '6px', textDecoration: 'none', fontWeight: '600', fontSize: '0.85rem' }}>
                  User
                </Link>
                <Link to="/staff-login" className="flex-fill text-center py-2" style={{ color: '#718096', borderRadius: '6px', textDecoration: 'none', fontWeight: '500', fontSize: '0.85rem' }}>
                  Staff
                </Link>
                <div className="flex-fill text-center py-2" style={{ color: '#a0aec0', borderRadius: '6px', fontWeight: '500', fontSize: '0.85rem', cursor: 'not-allowed' }}>
                  Admin
                </div>
              </div>

              {/* Offer Alert */}
              <div className="d-flex align-items-center p-3 mb-4" style={{ backgroundColor: '#fffaf0', border: '1px solid #fbd38d', borderRadius: '8px' }}>
                <span className="me-3">🎁</span>
                <div>
                  <div style={{ color: '#9c4221', fontWeight: '700', fontSize: '0.8rem' }}>New User Offer!</div>
                  <div style={{ color: '#c05621', fontSize: '0.75rem' }}>Get 5 Free Transit Passes on first sign-up · Worth ₹150</div>
                </div>
              </div>

              <Form>
                <Form.Group className="mb-4">
                  <Form.Label style={{ fontSize: '0.75rem', fontWeight: '700', color: '#111', letterSpacing: '0.5px' }}>MOBILE NUMBER</Form.Label>
                  <div className="d-flex" style={{ border: '1px solid #e2e8f0', borderRadius: '8px', overflow: 'hidden' }}>
                    <div className="d-flex align-items-center justify-content-center px-3" style={{ backgroundColor: '#f8f9fa', borderRight: '1px solid #e2e8f0', fontWeight: '600' }}>
                      +91
                    </div>
                    <Form.Control type="tel" placeholder="Enter your mobile number" className="border-0 shadow-none py-2" style={{ fontSize: '0.9rem' }} />
                  </div>
                </Form.Group>

                <Form.Group className="mb-4">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <Form.Label className="m-0" style={{ fontSize: '0.75rem', fontWeight: '700', color: '#111', letterSpacing: '0.5px' }}>OTP VERIFICATION</Form.Label>
                    <a href="#resend" style={{ fontSize: '0.75rem', color: '#ef3b3a', fontWeight: '600', textDecoration: 'none' }}>Resend OTP</a>
                  </div>
                  <div className="d-flex justify-content-between gap-2">
                    {[1, 2, 3, 4].map((i) => (
                      <Form.Control key={i} type="text" maxLength="1" className="text-center py-2 shadow-none" style={{ width: '60px', height: '50px', fontSize: '1.2rem', fontWeight: '700', borderRadius: '8px', border: i === 1 ? '2px solid #111' : '1px solid #e2e8f0' }} defaultValue={i === 1 ? '•' : ''} />
                    ))}
                  </div>
                </Form.Group>

                <Button className="w-100 py-2.5 mb-4" style={{ backgroundColor: '#ef3b3a', border: 'none', borderRadius: '8px', fontWeight: '700' }}>
                  Send OTP &rarr;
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

              <div className="text-center mb-3">
                <span style={{ color: '#a0aec0', fontSize: '0.8rem' }}>Don't have an account?</span>
              </div>
              <Button variant="outline-dark" className="w-100 py-2 mb-4 shadow-none" style={{ borderRadius: '8px', borderColor: '#e2e8f0', color: '#111', fontWeight: '700' }}>
                Create Account
              </Button>

              <div className="text-center">
                <span style={{ fontSize: '0.7rem', color: '#a0aec0' }}>🔒 Secured with OTP · Your data is safe</span>
              </div>

            </div>
          </Col>

        </Row>
      </Container>
    </div>
  );
};

export default UserLogin;