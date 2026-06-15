import React from 'react';
import { Container, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const HomePage = () => (
  <Container className="mt-5">
    <div className="text-center">
      <h1 className="mb-4">Welcome to TradePro</h1>
      <p className="lead mb-4">Your premier virtual stock trading platform</p>
      <Link to="/stocks">
        <Button size="lg" variant="primary" className="me-2">
          Browse Stocks
        </Button>
      </Link>
      <Link to="/register">
        <Button size="lg" variant="outline-primary">
          Get Started
        </Button>
      </Link>
    </div>
  </Container>
);

export default HomePage;
