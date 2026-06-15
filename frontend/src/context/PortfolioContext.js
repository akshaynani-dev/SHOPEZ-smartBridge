import React, { createContext, useState, useCallback } from 'react';

export const PortfolioContext = createContext();

export const PortfolioProvider = ({ children }) => {
    const [portfolio, setPortfolio] = useState(null);
    const [performance, setPerformance] = useState(null);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(false);

    const updatePortfolio = useCallback((data) => {
        setPortfolio(data);
    }, []);

    const updatePerformance = useCallback((data) => {
        setPerformance(data);
    }, []);

    const updateHistory = useCallback((data) => {
        setHistory(data);
    }, []);

    return (
        <PortfolioContext.Provider value={{
            portfolio, performance, history, loading,
            setLoading, updatePortfolio, updatePerformance, updateHistory,
        }}
        >
            {children}
        </PortfolioContext.Provider>
    );
};
