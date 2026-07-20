import React from 'react';
import { Container, Navbar, Nav, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import logo from '../assets/Images/Bus-track-logo.svg'; 

const Navbars = () => {
  return (
    <Navbar 
      data-bs-theme="dark" 
      className="py-1" 
      style={{ backgroundColor: '#000000', height: '45px', borderBottom: '1px solid #1f1f1f' }}
    >
      <Container fluid className="px-4 d-flex align-items-center justify-content-between">
        
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center m-0">
          <img
            src={logo}
            alt="Bus Track Logo"
            height="30" 
            className="m-0"
          />
        </Navbar.Brand>

        <Nav className="d-flex flex-row align-items-center" style={{ gap: '1.2rem' }}>
          <Nav.Link 
            as={Link} 
            to="/" 
            className="text-white px-0 position-relative" 
            style={{ fontWeight: '500', fontSize: '0.8rem' }} 
          >
            Home
            <div style={{ position: 'absolute', bottom: '-4px', left: 0, right: 0, height: '2px', backgroundColor: '#ef3b3a' }} />
          </Nav.Link>
          <Nav.Link as={Link} to="/routes" className="text-secondary px-0" style={{ fontSize: '0.8rem' }}>
            Routes
          </Nav.Link>
          <Nav.Link as={Link} to="/schedule" className="text-secondary px-0" style={{ fontSize: '0.8rem' }}>
            Schedule
          </Nav.Link>
          <Nav.Link as={Link} to="/track" className="text-secondary px-0" style={{ fontSize: '0.8rem' }}>
            Track
          </Nav.Link>
        </Nav>

        <div className="d-flex align-items-center" style={{ gap: '8px' }}>
          <Button 
            as={Link}
            to="/login"
            variant="outline-light" 
            className="px-2 py-0.5" 
            style={{ borderRadius: '4px', borderColor: '#222', color: '#aaa', fontSize: '0.75rem' }}
          >
            Sign Up
          </Button>
          <Button 
            as={Link}
            to="/login"
            variant="danger" 
            className="px-3 py-0.5" 
            style={{ borderRadius: '4px', backgroundColor: '#ef3b3a', border: 'none', fontWeight: '500', fontSize: '0.75rem' }}
          >
            Login
          </Button>
        </div>

      </Container>
    </Navbar>
  );
};

export default Navbars;