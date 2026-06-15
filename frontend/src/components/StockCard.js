import React from 'react';
import { Card, Badge } from 'react-bootstrap';

const StockCard = ({ stock, onSelect }) => {
    const changePercent = stock.previousClose
        ? ((stock.currentPrice - stock.previousClose) / stock.previousClose) * 100
        : 0;
    const isPositive = changePercent >= 0;

    return (
        <Card className="h-100 shadow-sm cursor-pointer" role="button" onClick={() => onSelect(stock)} style={{ cursor: 'pointer' }}>
            <Card.Body>
                <Card.Title className="d-flex justify-content-between align-items-start">
                    <div>
                        <div className="fw-bold">{stock.symbol}</div>
                        <small className="text-muted">{stock.companyName}</small>
                    </div>
                    <Badge bg={isPositive ? 'success' : 'danger'}>{isPositive ? '+' : ''}{changePercent.toFixed(2)}%</Badge>
                </Card.Title>
                <div className="mt-3">
                    <div className="fs-4 fw-bold">${stock.currentPrice.toFixed(2)}</div>
                    <div className="text-muted small">
                        High: ${stock.dayHigh.toFixed(2)} • Low: ${stock.dayLow.toFixed(2)}
                    </div>
                </div>
            </Card.Body>
        </Card>
    );
};

export default StockCard;
