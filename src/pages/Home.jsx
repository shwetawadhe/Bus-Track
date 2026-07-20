import React from 'react';
import { Container, Row, Col, Button, Badge, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import bannerImg from '../assets/Images/banner.svg';
import smallBusImg from '../assets/Images/sbus.svg';

const Home = () => {
  return (
    <div style={{ backgroundColor: '#ffffff', minHeight: '100vh', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
      
      <div style={{ backgroundColor: '#fffcf0', borderBottom: '1px solid #f6f0db', padding: '10px 0', fontSize: '0.85rem' }}>
        <Container fluid className="px-5 d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center">
            <Badge 
              style={{ 
                backgroundColor: '#ff9800', 
                color: '#ffffff', 
                fontSize: '0.65rem', 
                fontWeight: '800', 
                padding: '4px 8px', 
                borderRadius: '4px',
                letterSpacing: '0.5px'
              }} 
              className="me-2"
            >
              NEW USER
            </Badge>
            <span style={{ color: '#3c352d', fontWeight: '400' }}>
              Get <strong style={{ fontWeight: '700' }}>5 Free Transit Passes</strong> on first sign-up — worth ₹150. Auto-credited on verification.
            </span>
          </div>
          <Link to="/login" style={{ color: '#ef3b3a', fontWeight: '700', textDecoration: 'none', fontSize: '0.85rem' }}>
            Claim Now <span style={{ fontSize: '1.1rem', verticalAlign: 'middle', lineHeight: '1' }}>&rarr;</span>
          </Link>
        </Container>
      </div>

      <div style={{ backgroundColor: '#161616', color: '#ffffff', padding: '70px 0 90px 0' }}>
        <Container fluid className="px-5">
          <Row className="align-items-center">
            
            <Col lg={6} md={12} className="pr-lg-5">
              <div className="mb-4">
                <span 
                  style={{ 
                    backgroundColor: 'rgba(239, 59, 58, 0.08)', 
                    color: '#ef3b3a', 
                    border: '1px solid rgba(239, 59, 58, 0.25)',
                    fontSize: '0.7rem',
                    fontWeight: '700',
                    padding: '5px 14px',
                    borderRadius: '20px',
                    letterSpacing: '0.5px',
                    display: 'inline-flex',
                    alignItems: 'center'
                  }}
                >
                  <span style={{ display: 'inline-block', width: '6px', height: '6px', backgroundColor: '#ef3b3a', borderRadius: '50%', marginRight: '8px' }}></span>
                  LIVE TRACKING ACTIVE
                </span>
              </div>

              <h1 style={{ fontSize: '4.2rem', fontWeight: '800', lineHeight: '1.1', letterSpacing: '-1.5px' }} className="mb-4">
                Know where <br />
                <span style={{ color: '#ef3b3a' }}>your bus</span> <br />
                is, right now.
              </h1>

              <p style={{ color: '#999999', fontSize: '1.05rem', lineHeight: '1.6', maxWidth: '480px' }} className="mb-4">
                Crowd-powered real-time bus tracking. Earn Transit Points by sharing your ride — spend them to track any bus for free.
              </p>

              <div className="d-flex gap-3 mb-5">
                <Button 
                  style={{ 
                    backgroundColor: '#ef3b3a', 
                    border: 'none', 
                    fontWeight: '700', 
                    fontSize: '0.9rem',
                    padding: '12px 28px', 
                    borderRadius: '6px' 
                  }}
                >
                  Track My Bus
                </Button>
                <Button 
                  variant="outline-light" 
                  style={{ 
                    borderColor: '#333333', 
                    color: '#cccccc', 
                    fontWeight: '700', 
                    fontSize: '0.9rem',
                    padding: '12px 28px', 
                    borderRadius: '6px',
                    backgroundColor: 'rgba(255,255,255,0.02)'
                  }}
                >
                  View Routes
                </Button>
              </div>

              <div className="d-flex pt-4" style={{ borderTop: '1px solid #262626', maxWidth: '450px', gap: '40px' }}>
                <div>
                  <h3 className="m-0" style={{ fontSize: '1.75rem', fontWeight: '800', letterSpacing: '-0.5px' }}>2,400+</h3>
                  <div style={{ fontSize: '0.65rem', color: '#555555', fontWeight: '700', letterSpacing: '0.5px', marginTop: '4px' }}>ACTIVE RIDERS</div>
                </div>
                <div style={{ borderLeft: '1px solid #262626', paddingLeft: '40px' }}>
                  <h3 className="m-0" style={{ fontSize: '1.75rem', fontWeight: '800', letterSpacing: '-0.5px' }}>48</h3>
                  <div style={{ fontSize: '0.65rem', color: '#555555', fontWeight: '700', letterSpacing: '0.5px', marginTop: '4px' }}>ROUTES COVERED</div>
                </div>
                <div style={{ borderLeft: '1px solid #262626', paddingLeft: '40px' }}>
                  <h3 className="m-0" style={{ fontSize: '1.75rem', fontWeight: '800', letterSpacing: '-0.5px' }}>94%</h3>
                  <div style={{ fontSize: '0.65rem', color: '#555555', fontWeight: '700', letterSpacing: '0.5px', marginTop: '4px' }}>ETA ACCURACY</div>
                </div>
              </div>
            </Col>

            <Col lg={6} md={12} className="d-flex flex-column align-items-center justify-content-center position-relative mt-5 mt-lg-0">
              <div style={{ maxWidth: '480px', width: '100%', position: 'relative' }}>
                <img src={bannerImg} alt="Bus Vector Art" className="img-fluid" style={{ display: 'block', width: '100%' }} />
                
                {/* <div 
                  className="p-3 d-flex justify-content-between align-items-center mx-auto" 
                  style={{ 
                    backgroundColor: '#111111', 
                    borderRadius: '8px', 
                    border: '1px solid #222222',
                    width: '78%',
                    marginTop: '-25px',
                    position: 'relative',
                    zIndex: '2',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.4)'
                  }}
                >
                  <div>
                    <div style={{ color: '#ffffff', fontSize: '0.85rem', fontWeight: '700' }}>Route 42 — City Center</div>
                    <div style={{ color: '#555555', fontSize: '0.7rem', marginTop: '2px', fontWeight: '500' }}>Next arrival</div>
                  </div>
                  <div className="text-end">
                    <div style={{ color: '#ef3b3a', fontSize: '1.25rem', fontWeight: '800', lineHeight: '1' }}>4 min</div>
                    <div style={{ color: '#555555', fontSize: '0.7rem', marginTop: '4px', fontWeight: '500' }}>2 stops away</div>
                  </div>
                </div> */}
              </div>
            </Col>

          </Row>
        </Container>
      </div>

      <div style={{ backgroundColor: '#ffffff', padding: '90px 0' }}>
        <Container fluid className="px-5">
          
          <div className="mb-5">
            <div style={{ color: '#ef3b3a', fontSize: '0.75rem', fontWeight: '800', letterSpacing: '0.5px' }}>
              HOW IT WORKS
            </div>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#111111', letterSpacing: '-0.5px' }} className="mt-1 mb-2">
              Track, Share, Earn.
            </h2>
            <p style={{ color: '#666666', fontSize: '1.05rem', fontWeight: '400' }}>
              BUS TRACK turns every passenger into a live GPS signal — no hardware needed.
            </p>
          </div>

          <Row className="align-items-center">
            
            <Col lg={3} md={12} className="mb-4 lg-mb-0">
              <Card className="border-0 p-4 shadow-sm" style={{ borderRadius: '8px', backgroundColor: '#ffffff', minHeight: '210px', border: '1px solid #f0f0f0' }}>
                <Card.Body className="p-0">
                  <div 
                    className="d-flex align-items-center justify-content-center mb-4" 
                    style={{ width: '32px', height: '32px', backgroundColor: '#ef3b3a', color: '#ffffff', borderRadius: '50%', fontWeight: '700', fontSize: '0.85rem' }}
                  >
                    1
                  </div>
                  <Card.Title style={{ fontSize: '1.05rem', fontWeight: '700', color: '#111111' }} className="mb-2">
                    Board your bus
                  </Card.Title>
                  <Card.Text style={{ color: '#666666', fontSize: '0.85rem', lineHeight: '1.6', fontWeight: '400' }}>
                    Open BUS TRACK and tap "I'm on this bus." Your phone silently shares anonymous location data to the network.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={1} className="d-none d-lg-flex justify-content-center" style={{ color: '#ef3b3a', fontSize: '1.8rem', fontWeight: '300' }}>
              &rsaquo;
            </Col>

            <Col lg={3} md={12} className="mb-4 lg-mb-0">
              <Card className="border-0 p-4 shadow-sm" style={{ borderRadius: '8px', backgroundColor: '#ffffff', minHeight: '210px', border: '1px solid #f0f0f0' }}>
                <Card.Body className="p-0">
                  <div 
                    className="d-flex align-items-center justify-content-center mb-4" 
                    style={{ width: '32px', height: '32px', backgroundColor: '#ef3b3a', color: '#ffffff', borderRadius: '50%', fontWeight: '700', fontSize: '0.85rem' }}
                  >
                    2
                  </div>
                  <Card.Title style={{ fontSize: '1.05rem', fontWeight: '700', color: '#111111' }} className="mb-2">
                    Earn Transit Points
                  </Card.Title>
                  <Card.Text style={{ color: '#666666', fontSize: '0.85rem', lineHeight: '1.6', fontWeight: '400' }}>
                    Every trip you share earns you Transit Points. The more you contribute, the more points you accumulate.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={1} className="d-none d-lg-flex justify-content-center" style={{ color: '#ef3b3a', fontSize: '1.8rem', fontWeight: '300' }}>
              &rsaquo;
            </Col>

            <Col lg={3} md={12}>
              <Card className="border-0 p-4 shadow-sm" style={{ borderRadius: '8px', backgroundColor: '#ffffff', minHeight: '210px', border: '1px solid #f0f0f0' }}>
                <Card.Body className="p-0">
                  <div 
                    className="d-flex align-items-center justify-content-center mb-4" 
                    style={{ width: '32px', height: '32px', backgroundColor: '#ef3b3a', color: '#ffffff', borderRadius: '50%', fontWeight: '700', fontSize: '0.85rem' }}
                  >
                    3
                  </div>
                  <Card.Title style={{ fontSize: '1.05rem', fontWeight: '700', color: '#111111' }} className="mb-2">
                    Track or redeem
                  </Card.Title>
                  <Card.Text style={{ color: '#666666', fontSize: '0.85rem', lineHeight: '1.6', fontWeight: '400' }}>
                    Spend points to view any bus live — or redeem for free travel passes worth ₹150 each.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

          </Row>
        </Container>
      </div>

      <div style={{ backgroundColor: '#f5f5f5', padding: '80px 0' }}>
        <Container fluid className="px-5">
          
          <div className="mb-5">
            <span style={{ color: '#ef3b3a', fontSize: '0.75rem', fontWeight: '800', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
              FEATURES
            </span>
            <h2 style={{ fontSize: '2.3rem', fontWeight: '800', color: '#111111', letterSpacing: '-0.5px' }} className="mt-1 mb-2">
              Built for daily commuters.
            </h2>
            <p style={{ color: '#666666', fontSize: '1rem', fontWeight: '400' }}>
              Everything you need to stop guessing and start commuting with confidence.
            </p>
          </div>

          <Row>
            <Col lg={6} md={12}>
              <div className="p-4 mb-4 d-flex align-items-start" style={{ backgroundColor: '#eeeeee', borderRadius: '8px', minHeight: '110px' }}>
                <div className="me-3 p-2 d-flex align-items-center justify-content-center" style={{ backgroundColor: '#fcdede', color: '#ef3b3a', borderRadius: '8px', width: '40px', height: '40px' }}>
                  🎯
                </div>
                <div>
                  <h5 style={{ fontSize: '1rem', fontWeight: '700', color: '#111111' }} className="mb-1">Live Bus Tracking</h5>
                  <p style={{ fontSize: '0.82rem', color: '#555555', lineHeight: '1.5', margin: 0 }} className="mb-2">
                    See your bus move on a live map. Updated every few seconds using crowdsourced passenger GPS — zero hardware dependency.
                  </p>
                  <Badge style={{ backgroundColor: '#fcdede', color: '#ef3b3a', fontSize: '0.6rem', fontWeight: '800', padding: '4px 8px' }}>CROWD-POWERED</Badge>
                </div>
              </div>

              <div className="p-4 mb-4 d-flex align-items-start" style={{ backgroundColor: '#eeeeee', borderRadius: '8px', minHeight: '110px' }}>
                <div className="me-3 p-2 d-flex align-items-center justify-content-center" style={{ backgroundColor: '#fef3c7', color: '#d97706', borderRadius: '8px', width: '40px', height: '40px' }}>
                  ⭐
                </div>
                <div>
                  <h5 style={{ fontSize: '1rem', fontWeight: '700', color: '#111111' }} className="mb-1">Transit Points Economy</h5>
                  <p style={{ fontSize: '0.82rem', color: '#555555', lineHeight: '1.5', margin: 0 }} className="mb-2">
                    Earn points by sharing your ride location. Redeem for live tracking sessions or free passes worth ₹150.
                  </p>
                  <Badge style={{ backgroundColor: '#fef3c7', color: '#d97706', fontSize: '0.6rem', fontWeight: '800', padding: '4px 8px' }}>GIVE & TAKE</Badge>
                </div>
              </div>

              <div className="p-4 mb-4 mb-lg-0 d-flex align-items-start" style={{ backgroundColor: '#eeeeee', borderRadius: '8px', minHeight: '110px' }}>
                <div className="me-3 p-2 d-flex align-items-center justify-content-center" style={{ backgroundColor: '#fee2e2', color: '#dc2626', borderRadius: '8px', width: '40px', height: '40px' }}>
                  💬
                </div>
                <div>
                  <h5 style={{ fontSize: '1rem', fontWeight: '700', color: '#111111' }} className="mb-1">WhatsApp Location Share</h5>
                  <p style={{ fontSize: '0.82rem', color: '#555555', lineHeight: '1.5', margin: 0 }}>
                    1-tap share of your bus's live location via WhatsApp — help family or friends track when you'll arrive.
                  </p>
                </div>
              </div>
            </Col>

            <Col lg={6} md={12}>
              <div className="p-4 mb-4 d-flex align-items-start" style={{ backgroundColor: '#eeeeee', borderRadius: '8px', minHeight: '110px' }}>
                <div className="me-3 p-2 d-flex align-items-center justify-content-center" style={{ backgroundColor: '#dbeafe', color: '#2563eb', borderRadius: '8px', width: '40px', height: '40px' }}>
                  ⏱️
                </div>
                <div>
                  <h5 style={{ fontSize: '1rem', fontWeight: '700', color: '#111111' }} className="mb-1">Smart ETA Prediction</h5>
                  <p style={{ fontSize: '0.82rem', color: '#555555', lineHeight: '1.5', margin: 0 }} className="mb-2">
                    Arrival times adjusted in real-time for traffic and crowd levels. Know exactly when to leave home.
                  </p>
                  <Badge style={{ backgroundColor: '#dbeafe', color: '#2563eb', fontSize: '0.6rem', fontWeight: '800', padding: '4px 8px' }}>AI-POWERED</Badge>
                </div>
              </div>

              <div className="p-4 mb-4 d-flex align-items-start" style={{ backgroundColor: '#eeeeee', borderRadius: '8px', minHeight: '110px' }}>
                <div className="me-3 p-2 d-flex align-items-center justify-content-center" style={{ backgroundColor: '#dcfce7', color: '#16a34a', borderRadius: '8px', width: '40px', height: '40px' }}>
                  👥
                </div>
                <div>
                  <h5 style={{ fontSize: '1rem', fontWeight: '700', color: '#111111' }} className="mb-1">Crowd Status Reports</h5>
                  <p style={{ fontSize: '0.82rem', color: '#555555', lineHeight: '1.5', margin: 0 }} className="mb-2">
                    Live seat availability from fellow passengers — Empty, Moderate, or Full — before you even reach the stop.
                  </p>
                  <Badge style={{ backgroundColor: '#dcfce7', color: '#16a34a', fontSize: '0.6rem', fontWeight: '800', padding: '4px 8px' }}>LIVE DATA</Badge>
                </div>
              </div>

              <div className="p-4 d-flex align-items-start" style={{ backgroundColor: '#eeeeee', borderRadius: '8px', minHeight: '110px' }}>
                <div className="me-3 p-2 d-flex align-items-center justify-content-center" style={{ backgroundColor: '#e0f2fe', color: '#0369a1', borderRadius: '8px', width: '40px', height: '40px' }}>
                  📋
                </div>
                <div>
                  <h5 style={{ fontSize: '1rem', fontWeight: '700', color: '#111111' }} className="mb-1">Route & Schedule Explorer</h5>
                  <p style={{ fontSize: '0.82rem', color: '#555555', lineHeight: '1.5', margin: 0 }}>
                    Browse all routes, stops, and timetables. Plan trips ahead with predictive scheduling built on real ridership data.
                  </p>
                </div>
              </div>
            </Col>
          </Row>

        </Container>
      </div>

      <div style={{ backgroundColor: '#161616', color: '#ffffff', padding: '90px 0' }}>
        <Container fluid className="px-5">
          <Row className="align-items-center">
            
            <Col lg={7} md={12} className="mb-5 mb-lg-0 pr-lg-5">
              <span style={{ color: '#ef3b3a', fontSize: '0.75rem', fontWeight: '800', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                TRANSIT POINTS
              </span>
              <h2 style={{ fontSize: '2.5rem', fontWeight: '800', letterSpacing: '-0.5px' }} className="mt-1 mb-3">
                A fair deal for every rider.
              </h2>
              <p style={{ color: '#999999', fontSize: '1.05rem', lineHeight: '1.6', maxWidth: '550px' }} className="mb-5">
                Share location when you ride, earn points. Spend points to track buses or get free passes. No one rides free without contributing.
              </p>

              <div className="d-flex flex-column gap-3">
                <div className="d-flex align-items-center">
                  <span className="me-3 d-flex align-items-center justify-content-center" style={{ color: '#ef3b3a', width: '20px', height: '20px', backgroundColor: 'rgba(239, 59, 58, 0.1)', borderRadius: '50%', fontSize: '0.75rem', fontWeight: 'bold' }}>✓</span>
                  <span style={{ fontSize: '0.95rem', color: '#dddddd' }}><strong style={{ color: '#ffffff', fontWeight: '600' }}>Earn 10 points</strong> per ride you share location on</span>
                </div>
                <div className="d-flex align-items-center">
                  <span className="me-3 d-flex align-items-center justify-content-center" style={{ color: '#ef3b3a', width: '20px', height: '20px', backgroundColor: 'rgba(239, 59, 58, 0.1)', borderRadius: '50%', fontSize: '0.75rem', fontWeight: 'bold' }}>✓</span>
                  <span style={{ fontSize: '0.95rem', color: '#dddddd' }}><strong style={{ color: '#ffffff', fontWeight: '600' }}>Spend 5 points</strong> to view any bus live for 30 minutes</span>
                </div>
                <div className="d-flex align-items-center">
                  <span className="me-3 d-flex align-items-center justify-content-center" style={{ color: '#ef3b3a', width: '20px', height: '20px', backgroundColor: 'rgba(239, 59, 58, 0.1)', borderRadius: '50%', fontSize: '0.75rem', fontWeight: 'bold' }}>✓</span>
                  <span style={{ fontSize: '0.95rem', color: '#dddddd' }}><strong style={{ color: '#ffffff', fontWeight: '600' }}>Redeem 50 points</strong> for 1 Free Transit Pass (₹150 value)</span>
                </div>
                <div className="d-flex align-items-center">
                  <span className="me-3 d-flex align-items-center justify-content-center" style={{ color: '#ef3b3a', width: '20px', height: '20px', backgroundColor: 'rgba(239, 59, 58, 0.1)', borderRadius: '50%', fontSize: '0.75rem', fontWeight: 'bold' }}>✓</span>
                  <span style={{ fontSize: '0.95rem', color: '#dddddd' }}><strong style={{ color: '#ffffff', fontWeight: '600' }}>5 passes free</strong> just for signing up — worth ₹750</span>
                </div>
              </div>
            </Col>

            <Col lg={5} md={12} className="d-flex justify-content-center">
              <div 
                style={{ 
                  backgroundColor: '#1b1b1b', 
                  border: '1px solid #262626', 
                  borderRadius: '12px', 
                  width: '100%', 
                  maxWidth: '380px',
                  overflow: 'hidden'
                }}
              >
                <div style={{ backgroundColor: '#ef3b3a', padding: '24px' }}>
                  <span style={{ fontSize: '0.65rem', fontWeight: '700', letterSpacing: '0.5px', color: 'rgba(255,255,255,0.8)', textTransform: 'uppercase' }}>
                    TRANSIT POINTS
                  </span>
                  <h2 className="m-0 mt-1" style={{ fontSize: '2.2rem', fontWeight: '800', color: '#ffffff' }}>
                    240 pts
                  </h2>
                </div>

                <div className="p-4" style={{ backgroundColor: '#111111' }}>
                  <div className="d-flex justify-content-between align-items-center py-2.5" style={{ borderBottom: '1px solid #222222', fontSize: '0.85rem' }}>
                    <span style={{ color: '#888888' }}>Today's rides</span>
                    <span style={{ color: '#22c55e', fontWeight: '700' }}>+20 pts</span>
                  </div>
                  <div className="d-flex justify-content-between align-items-center py-2.5" style={{ borderBottom: '1px solid #222222', fontSize: '0.85rem' }}>
                    <span style={{ color: '#888888' }}>Tracking used</span>
                    <span style={{ color: '#ef3b3a', fontWeight: '700' }}>-5 pts</span>
                  </div>
                  <div className="d-flex justify-content-between align-items-center py-2.5" style={{ borderBottom: '1px solid #222222', fontSize: '0.85rem' }}>
                    <span style={{ color: '#888888' }}>Free passes left</span>
                    <span style={{ color: '#ffffff', fontWeight: '700' }}>4 passes</span>
                  </div>
                  <div className="d-flex justify-content-between align-items-center py-2.5 mb-4" style={{ fontSize: '0.85rem' }}>
                    <span style={{ color: '#888888' }}>Until next pass</span>
                    <span style={{ color: '#eab308', fontWeight: '700' }}>10 pts to go</span>
                  </div>

                  <Button 
                    as={Link}
                    to="/login"
                    style={{ 
                      backgroundColor: '#ef3b3a', 
                      border: 'none', 
                      width: '100%', 
                      fontWeight: '700', 
                      fontSize: '0.85rem',
                      padding: '10px 0',
                      borderRadius: '6px'
                    }}
                  >
                    Redeem Points &rarr;
                  </Button>
                </div>
              </div>
            </Col>

          </Row>
        </Container>
      </div>

      <div style={{ backgroundColor: '#ffffff', padding: '90px 0' }}>
        <Container fluid className="px-5">
          
          <div className="mb-5">
            <span style={{ color: '#ef3b3a', fontSize: '0.75rem', fontWeight: '800', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
              DATA QUALITY
            </span>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#111111', letterSpacing: '-0.5px' }} className="mt-1 mb-2">
              Three-tier GPS accuracy.
            </h2>
            <p style={{ color: '#666666', fontSize: '1.05rem', fontWeight: '400' }}>
              BUS TRACK intelligently blends multiple data sources for the most accurate position.
            </p>
          </div>

          <Row>
            <Col lg={4} md={12} className="mb-4 lg-mb-0">
              <Card className="border-0 p-4 text-center shadow-sm" style={{ borderRadius: '8px', backgroundColor: '#ffffff', minHeight: '260px', borderTop: '3px solid #2563eb', borderLeft: '1px solid #e5e5e5', borderRight: '1px solid #e5e5e5', borderBottom: '1px solid #e5e5e5' }}>
                <Card.Body className="p-0 position-relative">
                  <Badge style={{ backgroundColor: '#dbeafe', color: '#2563eb', fontSize: '0.65rem', fontWeight: '800', position: 'absolute', top: '-5px', right: '-5px', padding: '5px 8px' }}>TIER 1 — HIGHEST</Badge>
                  <div style={{ fontSize: '2.2rem', marginTop: '20px' }} className="mb-3">🚌</div>
                  <Card.Title style={{ fontSize: '1.1rem', fontWeight: '700', color: '#111111' }} className="mb-2">Staff GPS</Card.Title>
                  <Card.Text style={{ color: '#666666', fontSize: '0.85rem', lineHeight: '1.6' }} className="mb-4">
                    Authoritative location broadcast from the driver's device. Highest accuracy, always prioritised first.
                  </Card.Text>
                  <div style={{ color: '#ef3b3a', fontSize: '0.8rem', fontWeight: '700' }}>Priority: 1st</div>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={4} md={12} className="mb-4 lg-mb-0">
              <Card className="border-0 p-4 text-center shadow-sm" style={{ borderRadius: '8px', backgroundColor: '#ffffff', minHeight: '260px', borderTop: '3px solid #16a34a', borderLeft: '1px solid #e5e5e5', borderRight: '1px solid #e5e5e5', borderBottom: '1px solid #e5e5e5' }}>
                <Card.Body className="p-0 position-relative">
                  <Badge style={{ backgroundColor: '#dcfce7', color: '#16a34a', fontSize: '0.65rem', fontWeight: '800', position: 'absolute', top: '-5px', right: '-5px', padding: '5px 8px' }}>TIER 2 — CROWD</Badge>
                  <div style={{ fontSize: '2.2rem', marginTop: '20px' }} className="mb-3">👥</div>
                  <Card.Title style={{ fontSize: '1.1rem', fontWeight: '700', color: '#111111' }} className="mb-2">Passenger GPS</Card.Title>
                  <Card.Text style={{ color: '#666666', fontSize: '0.85rem', lineHeight: '1.6' }} className="mb-4">
                    Aggregated anonymous location from multiple riders on the same bus. Reliable and self-correcting.
                  </Card.Text>
                  <div style={{ color: '#ef3b3a', fontSize: '0.8rem', fontWeight: '700' }}>Priority: 2nd</div>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={4} md={12}>
              <Card className="border-0 p-4 text-center shadow-sm" style={{ borderRadius: '8px', backgroundColor: '#ffffff', minHeight: '260px', borderTop: '3px solid #7c3aed', borderLeft: '1px solid #e5e5e5', borderRight: '1px solid #e5e5e5', borderBottom: '1px solid #e5e5e5' }}>
                <Card.Body className="p-0 position-relative">
                  <Badge style={{ backgroundColor: '#f3e8ff', color: '#7c3aed', fontSize: '0.65rem', fontWeight: '800', position: 'absolute', top: '-5px', right: '-5px', padding: '5px 8px' }}>TIER 3 — FALLBACK</Badge>
                  <div style={{ fontSize: '2.2rem', marginTop: '20px' }} className="mb-3">📡</div>
                  <Card.Title style={{ fontSize: '1.1rem', fontWeight: '700', color: '#111111' }} className="mb-2">Hardware GPS</Card.Title>
                  <Card.Text style={{ color: '#666666', fontSize: '0.85rem', lineHeight: '1.6' }} className="mb-4">
                    Physical transponder fallback for routes with low ridership. Future integration with MSRTC hardware.
                  </Card.Text>
                  <div style={{ color: '#ef3b3a', fontSize: '0.8rem', fontWeight: '700' }}>Priority: 3rd</div>
                </Card.Body>
              </Card>
            </Col>
          </Row>

        </Container>
      </div>

      <div style={{ backgroundColor: '#fdfcf7', padding: '90px 0 110px 0', borderTop: '1px solid #f0ede4' }}>
        <Container fluid className="px-5">
          
          <div className="mb-5">
            <span style={{ color: '#ef3b3a', fontSize: '0.75rem', fontWeight: '800', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
              WHAT RIDERS SAY
            </span>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#111111', letterSpacing: '-0.5px' }} className="mt-1 mb-2">
              Trusted by daily commuters.
            </h2>
          </div>

          <Row>
            <Col lg={4} md={12} className="mb-4 lg-mb-0">
              <Card className="border-0 p-4 shadow-sm h-100 d-flex flex-column justify-content-between" style={{ borderRadius: '12px', backgroundColor: '#ffffff', minHeight: '230px', border: '1px solid #e8e5dc' }}>
                <Card.Body className="p-0">
                  <div style={{ color: '#ffb000', fontSize: '1.1rem' }} className="mb-3">★★★★★</div>
                  <Card.Text style={{ color: '#333333', fontSize: '0.9rem', lineHeight: '1.6', fontStyle: 'normal' }}>
                    "I used to wait 30+ minutes not knowing if the bus was coming. BUS TRACK changed my mornings completely."
                  </Card.Text>
                </Card.Body>
                <div className="d-flex align-items-center mt-4">
                  <div className="me-3 d-flex align-items-center justify-content-center text-white" style={{ width: '38px', height: '38px', backgroundColor: '#ef3b3a', borderRadius: '50%', fontWeight: '700', fontSize: '0.85rem' }}>
                    RP
                  </div>
                  <div>
                    <h6 style={{ fontSize: '0.9rem', fontWeight: '700', color: '#111111', margin: 0 }}>Ramesh Patil</h6>
                    <span style={{ fontSize: '0.72rem', color: '#777777' }}>Daily commuter, Khamgaon</span>
                  </div>
                </div>
              </Card>
            </Col>

            <Col lg={4} md={12} className="mb-4 lg-mb-0">
              <Card className="border-0 p-4 shadow-sm h-100 d-flex flex-column justify-content-between" style={{ borderRadius: '12px', backgroundColor: '#ffffff', minHeight: '230px', border: '1px solid #e8e5dc' }}>
                <Card.Body className="p-0">
                  <div style={{ color: '#ffb000', fontSize: '1.1rem' }} className="mb-3">★★★★★</div>
                  <Card.Text style={{ color: '#333333', fontSize: '0.9rem', lineHeight: '1.6', fontStyle: 'normal' }}>
                    "The points system is brilliant. I earn passes just by riding like I always do. Got 3 free passes this month."
                  </Card.Text>
                </Card.Body>
                <div className="d-flex align-items-center mt-4">
                  <div className="me-3 d-flex align-items-center justify-content-center text-white" style={{ width: '38px', height: '38px', backgroundColor: '#1d4ed8', borderRadius: '50%', fontWeight: '700', fontSize: '0.85rem' }}>
                    SK
                  </div>
                  <div>
                    <h6 style={{ fontSize: '0.9rem', fontWeight: '700', color: '#111111', margin: 0 }}>Sunita Kulkarni</h6>
                    <span style={{ fontSize: '0.72rem', color: '#777777' }}>Student, Buldhana</span>
                  </div>
                </div>
              </Card>
            </Col>

            <Col lg={4} md={12}>
              <Card className="border-0 p-4 shadow-sm h-100 d-flex flex-column justify-content-between" style={{ borderRadius: '12px', backgroundColor: '#ffffff', minHeight: '230px', border: '1px solid #e8e5dc' }}>
                <Card.Body className="p-0">
                  <div style={{ color: '#ffb000', fontSize: '1.1rem' }} className="mb-3">★★★★☆</div>
                  <Card.Text style={{ color: '#333333', fontSize: '0.9rem', lineHeight: '1.6', fontStyle: 'normal' }}>
                    "The crowd status feature is underrated. I skip the full buses and take the next one — saves me 45 minutes standing."
                  </Card.Text>
                </Card.Body>
                <div className="d-flex align-items-center mt-4">
                  <div className="me-3 d-flex align-items-center justify-content-center text-white" style={{ width: '38px', height: '38px', backgroundColor: '#15803d', borderRadius: '50%', fontWeight: '700', fontSize: '0.85rem' }}>
                    AM
                  </div>
                  <div>
                    <h6 style={{ fontSize: '0.9rem', fontWeight: '700', color: '#111111', margin: 0 }}>Arjun More</h6>
                    <span style={{ fontSize: '0.72rem', color: '#777777' }}>Office worker, Akola</span>
                  </div>
                </div>
              </Card>
            </Col>
          </Row>

        </Container>
      </div>

      <div style={{ backgroundColor: '#ef3b3a', color: '#ffffff', padding: '80px 0', textCenter: 'center' }} className="text-center">
        <Container>
          <h2 style={{ fontSize: '3rem', fontWeight: '800', letterSpacing: '-1px' }} className="mb-3">
            Start tracking buses for free.
          </h2>
          <p style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '1.1rem' }} className="mb-5">
            Create your account in 60 seconds. Get 5 free transit passes instantly.
          </p>
          
          <div className="d-flex justify-content-center gap-3 mb-4">
            <Button as={Link} to="/login" style={{ backgroundColor: '#ffffff', color: '#ef3b3a', border: 'none', fontWeight: '700', padding: '12px 32px', borderRadius: '6px', fontSize: '0.95rem' }}>
              Create Account
            </Button>
            <Button variant="outline-light" style={{ border: '1px solid #ffffff', color: '#ffffff', fontWeight: '700', padding: '12px 32px', borderRadius: '6px', fontSize: '0.95rem', backgroundColor: 'transparent' }}>
              View Live Map
            </Button>
          </div>

          <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.82rem', margin: 0 }}>
            New user bonus: 5 Free Transit Passes (₹150) credited on mobile verification.
          </p>
        </Container>
      </div>

      <footer style={{ backgroundColor: '#161616', color: '#ffffff', padding: '60px 0 30px 0', borderTop: '1px solid #222222' }}>
        <Container fluid className="px-5">
          <Row className="mb-5">
            
            <Col lg={4} md={12} className="mb-5 mb-lg-0">
              <div className="d-flex align-items-center mb-3">
                <img src={smallBusImg} alt="Bus Mini Graphic" style={{ height: '24px', marginRight: '10px' }} />
                <div>
                  <div style={{ fontSize: '0.95rem', fontWeight: '800', letterSpacing: '0.5px', lineHeight: '1.1' }}>BUS TRACK</div>
                  <span style={{ fontSize: '0.55rem', color: '#666666', letterSpacing: '0.5px' }}>REAL-TIME TRACKING</span>
                </div>
              </div>
              <p style={{ color: '#666666', fontSize: '0.85rem', lineHeight: '1.6', maxWidth: '280px' }}>
                A crowd-powered, real-time bus tracking platform. Turning passengers into infrastructure.
              </p>
            </Col>

            <Col lg={2} md={4} xs={6} className="mb-4 mb-md-0">
              <h6 style={{ fontSize: '0.78rem', fontWeight: '800', color: '#ffffff', letterSpacing: '0.5px' }} className="mb-3">PLATFORM</h6>
              <div className="d-flex flex-column gap-2" style={{ fontSize: '0.82rem' }}>
                <Link to="/track" style={{ color: '#666666', textDecoration: 'none' }}>Track Live</Link>
                <Link to="/routes" style={{ color: '#666666', textDecoration: 'none' }}>Routes</Link>
                <Link to="/schedule" style={{ color: '#666666', textDecoration: 'none' }}>Schedules</Link>
                <Link to="/login" style={{ color: '#666666', textDecoration: 'none' }}>Transit Points</Link>
              </div>
            </Col>

            <Col lg={2} md={4} xs={6} className="mb-4 mb-md-0">
              <h6 style={{ fontSize: '0.78rem', fontWeight: '800', color: '#ffffff', letterSpacing: '0.5px' }} className="mb-3">ACCOUNT</h6>
              <div className="d-flex flex-column gap-2" style={{ fontSize: '0.82rem' }}>
                <Link to="/login" style={{ color: '#666666', textDecoration: 'none' }}>Sign Up</Link>
                <Link to="/login" style={{ color: '#666666', textDecoration: 'none' }}>Login</Link>
                <Link to="/staff-login" style={{ color: '#666666', textDecoration: 'none' }}>Staff Portal</Link>
                <Link to="/admin" style={{ color: '#666666', textDecoration: 'none' }}>Admin Portal</Link>
              </div>
            </Col>

            <Col lg={2} md={4} xs={6}>
              <h6 style={{ fontSize: '0.78rem', fontWeight: '800', color: '#ffffff', letterSpacing: '0.5px' }} className="mb-3">COMPANY</h6>
              <div className="d-flex flex-column gap-2" style={{ fontSize: '0.82rem' }}>
                <Link to="/about" style={{ color: '#666666', textDecoration: 'none' }}>About</Link>
                <Link to="/privacy" style={{ color: '#666666', textDecoration: 'none' }}>Privacy Policy</Link>
                <Link to="/terms" style={{ color: '#666666', textDecoration: 'none' }}>Terms of Service</Link>
                <Link to="/contact" style={{ color: '#666666', textDecoration: 'none' }}>Contact</Link>
              </div>
            </Col>

          </Row>

          <div className="pt-4 d-flex flex-column flex-md-row justify-content-between align-items-center" style={{ borderTop: '1px solid #222222', fontSize: '0.78rem', color: '#444444' }}>
            <div className="mb-3 mb-md-0">
              © 2026 BUS TRACK · G.P. Khamgaon
            </div>
            <div className="d-flex gap-4">
              <Link to="/privacy" style={{ color: '#444444', textDecoration: 'none' }}>Privacy Policy</Link>
              <Link to="/terms" style={{ color: '#444444', textDecoration: 'none' }}>Terms of Service</Link>
              <Link to="/contact" style={{ color: '#444444', textDecoration: 'none' }}>Contact</Link>
            </div>
          </div>

        </Container>
      </footer>

    </div>
  );
};

export default Home;