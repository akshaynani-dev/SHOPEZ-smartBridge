import React, { useEffect, useState, useContext } from 'react';
import { Container, Row, Col, Card, Button, Modal, Form } from 'react-bootstrap';
import { AuthContext } from '../context/AuthContext';
import portfolioService from '../services/portfolioService';
import tradeService from '../services/tradeService';
import LoadingSpinner from '../components/LoadingSpinner';

const PortfolioPage = () => {
    const { user } = useContext(AuthContext);
    const [portfolio, setPortfolio] = useState(null);
    const [performance, setPerformance] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [portRes, perfRes] = await Promise.all([
                    portfolioService.getPortfolio(),
                    portfolioService.getPerformance(),
                ]);
                setPortfolio(portRes.data.data.portfolio);
                setPerformance(perfRes.data.data);
            } catch {
                // handle error
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <LoadingSpinner />;

    return (
        <Container className="mt-5">
            <h1>My Portfolio</h1>

            <Row className="mb-4">
                <Col md={3}>
                    <Card>
                        <Card.Body>
                            <Card.Title>Cash Balance</Card.Title>
                            <h3>${user?.balance?.toFixed(2)}</h3>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={3}>
                    <Card>
                        <Card.Body>
                            <Card.Title>Invested Value</Card.Title>
                            <h3>${performance?.investedValue?.toFixed(2)}</h3>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={3}>
                    <Card>
                        <Card.Body>
                            <Card.Title>Current Value</Card.Title>
                            <h3>${performance?.currentValue?.toFixed(2)}</h3>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={3}>
                    <Card>
                        <Card.Body>
                            <Card.Title>Profit/Loss</Card.Title>
                            <h3 className={performance?.profitLoss >= 0 ? 'text-success' : 'text-danger'}>
                                ${performance?.profitLoss?.toFixed(2)}
                            </h3>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <h2>Holdings</h2>
            {portfolio?.holdings?.length > 0 ? (
                <div>
                    {portfolio.holdings.map((holding) => (
                        <Card key={holding.stockId?._id} className="mb-3">
                            <Card.Body>
                                <Row>
                                    <Col md={3}>
                                        <strong>{holding.stockId?.symbol}</strong>
                                        <p className="text-muted">{holding.stockId?.companyName}</p>
                                    </Col>
                                    <Col md={3}>Quantity: {holding.quantity}</Col>
                                    <Col md={3}>Avg Price: ${holding.averagePrice?.toFixed(2)}</Col>
                                    <Col md={3}>Current: ${holding.stockId?.currentPrice?.toFixed(2)}</Col>
                                </Row>
                            </Card.Body>
                        </Card>
                    ))}
                </div>
            ) : (
                <p>No holdings yet. Start trading!</p>
            )}
        </Container>
    );
};

export default PortfolioPage;
