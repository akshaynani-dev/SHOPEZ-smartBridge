import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Table } from 'react-bootstrap';
import adminService from '../services/adminService';
import LoadingSpinner from '../components/LoadingSpinner';

const AdminDashboardPage = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const { data } = await adminService.getStats();
                setStats(data.data);
            } catch {
                // handle error
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) return <LoadingSpinner />;

    return (
        <Container className="mt-5">
            <h1>Admin Dashboard</h1>

            <Row className="mb-4 mt-4">
                <Col md={3}>
                    <Card className="text-center">
                        <Card.Body>
                            <Card.Title>Total Users</Card.Title>
                            <h3>{stats?.totalUsers}</h3>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={3}>
                    <Card className="text-center">
                        <Card.Body>
                            <Card.Title>Total Stocks</Card.Title>
                            <h3>{stats?.totalStocks}</h3>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={3}>
                    <Card className="text-center">
                        <Card.Body>
                            <Card.Title>Total Trades</Card.Title>
                            <h3>{stats?.totalTrades}</h3>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={3}>
                    <Card className="text-center">
                        <Card.Body>
                            <Card.Title>Platform Volume</Card.Title>
                            <h3>${(stats?.platformVolume / 1e6).toFixed(1)}M</h3>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default AdminDashboardPage;
