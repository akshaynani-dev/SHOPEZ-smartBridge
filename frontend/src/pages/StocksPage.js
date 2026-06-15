import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Form } from 'react-bootstrap';
import stockService from '../services/stockService';
import StockCard from '../components/StockCard';
import LoadingSpinner from '../components/LoadingSpinner';

const StocksPage = () => {
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchStocks = async () => {
      try {
        const { data } = await stockService.getStocks(1, 50, search);
        setStocks(data.data.items);
      } catch {
        // handle error
      } finally {
        setLoading(false);
      }
    };
    fetchStocks();
  }, [search]);

  if (loading) return <LoadingSpinner />;

  return (
    <Container className="mt-5">
      <h1>Stocks Market</h1>
      <Form.Group className="mb-4">
        <Form.Control
          type="text"
          placeholder="Search by symbol or company name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </Form.Group>

      <Row>
        {stocks.map((stock) => (
          <Col key={stock._id} md={4} className="mb-4">
            <StockCard stock={stock} onSelect={() => window.location.href = `/stocks/${stock._id}`} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default StocksPage;
