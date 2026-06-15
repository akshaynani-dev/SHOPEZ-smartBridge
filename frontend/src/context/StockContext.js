import React, { createContext, useState, useCallback } from 'react';

export const StockContext = createContext();

export const StockProvider = ({ children }) => {
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentStock, setCurrentStock] = useState(null);

  const setStockList = useCallback((data) => {
    setStocks(data);
  }, []);

  const setCurrentStockData = useCallback((stock) => {
    setCurrentStock(stock);
  }, []);

  return (
    <StockContext.Provider value={{ stocks, loading, currentStock, setLoading, setStockList, setCurrentStockData }}>
      {children}
    </StockContext.Provider>
  );
};
