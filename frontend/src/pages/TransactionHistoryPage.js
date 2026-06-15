import React, { useEffect, useState, useContext } from 'react';
import { Container, Table } from 'react-bootstrap';
import { AuthContext } from '../context/AuthContext';
import portfolioService from '../services/portfolioService';
import LoadingSpinner from '../components/LoadingSpinner';

const TransactionHistoryPage = () => {
    const { user } = useContext(AuthContext);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const { data } = await portfolioService.getHistory();
                setHistory(data.data.history);
            } catch {
                // handle error
            } finally {
                setLoading(false);
            }
        };
        fetchHistory();
    }, [user]);

    if (loading) return <LoadingSpinner />;

    return (
        <Container className="mt-5">
            <h1>Transaction History</h1>

            <Table striped bordered hover className="mt-4">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Stock</th>
                        <th>Type</th>
                        <th>Quantity</th>
                        <th>Price</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
                    {history.map((tx) => (
                        <tr key={tx._id}>
                            <td>{new Date(tx.timestamp).toLocaleDateString()}</td>
                            <td>{tx.stockId?.symbol}</td>
                            <td><span className={`badge bg-${tx.transactionType === 'BUY' ? 'success' : 'danger'}`}>{tx.transactionType}</span></td>
                            <td>{tx.quantity}</td>
                            <td>${tx.price?.toFixed(2)}</td>
                            <td>${tx.totalAmount?.toFixed(2)}</td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </Container>
    );
};

export default TransactionHistoryPage;
