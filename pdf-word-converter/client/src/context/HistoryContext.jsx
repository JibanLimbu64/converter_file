import React, { createContext, useContext, useState } from 'react';

const HistoryContext = createContext(null);

export function HistoryProvider({ children }) {
  // Intentionally kept in memory only (not localStorage) so history clears
  // when the tab/session ends, matching the "current session only" requirement.
  const [history, setHistory] = useState([]);

  const addEntry = (entry) => {
    setHistory((prev) => [
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        timestamp: new Date(),
        ...entry,
      },
      ...prev,
    ]);
  };

  const clearHistory = () => setHistory([]);

  return (
    <HistoryContext.Provider value={{ history, addEntry, clearHistory }}>
      {children}
    </HistoryContext.Provider>
  );
}

export function useHistory() {
  const ctx = useContext(HistoryContext);
  if (!ctx) throw new Error('useHistory must be used within a HistoryProvider');
  return ctx;
}
