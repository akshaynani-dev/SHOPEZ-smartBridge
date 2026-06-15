import React from 'react';
import { Container, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const NotFoundPage = () => (
  <Container className="mt-5">
    <div className="text-center">
      <h1>404 - Page Not Found</h1>
      <p className="lead mb-4">Sorry, the page you're looking for doesn't exist.</p>
      <Link to="/">
        <Button variant="primary">Back to Home</Button>
      </Link>
    </div>
  </Container>
);

export default NotFoundPage;
