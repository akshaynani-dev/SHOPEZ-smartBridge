import React, { useEffect, useState, useContext } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { AuthContext } from '../context/AuthContext';
import dashboardService from '../services/dashboardService';
import LoadingSpinner from '../components/LoadingSpinner';

const DashboardPage = () => {
    const { user } = useContext(AuthContext);
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const { data } = await dashboardService.getMarketDashboard();
                setDashboard(data.data);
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
            <h1>Welcome, {user?.name}!</h1>
            <p>Balance: <strong>${user?.balance?.toFixed(2)}</strong></p>

            <Row className="mt-4 mb-4">
                <Col md={4}>
                    <Card className="text-center">
                        <Card.Body>
                            <Card.Title>Total Stocks</Card.Title>
                            <h3>{dashboard?.summary?.totalStocks}</h3>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4}>
                    <Card className="text-center">
                        <Card.Body>
                            <Card.Title>Market Cap</Card.Title>
                            <h3>${(dashboard?.summary?.totalMarketCap / 1e12).toFixed(2)}T</h3>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4}>
                    <Card className="text-center">
                        <Card.Body>
                            <Card.Title>Market Volume</Card.Title>
                            <h3>{(dashboard?.summary?.totalVolume / 1e6).toFixed(0)}M</h3>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <h2>Top Stocks</h2>
            <Row>
                {dashboard?.stocks?.slice(0, 3).map((stock) => (
                    <Col key={stock._id} md={4} className="mb-3">
                        <Card>
                            <Card.Body>
                                <Card.Title>{stock.symbol}</Card.Title>
                                <p>${stock.currentPrice.toFixed(2)}</p>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    );
};

export default DashboardPage;
