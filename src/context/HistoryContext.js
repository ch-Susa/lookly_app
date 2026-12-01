import React, { createContext, useContext, useState } from "react";

const HistoryContext = createContext();

export function HistoryProvider({ children }) {
  const [history, setHistory] = useState([]);

  const addSearch = (search) => {
    const newSearch = {
      id: `${Date.now()}-${Math.random()}`,
      ...search,
      date: new Date().toISOString(),
    };

    setHistory((currentHistory) => [newSearch, ...currentHistory]);
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return (
    <HistoryContext.Provider
      value={{
        history,
        addSearch,
        clearHistory,
      }}
    >
      {children}
    </HistoryContext.Provider>
  );
}

export function useHistory() {
  return useContext(HistoryContext);
}