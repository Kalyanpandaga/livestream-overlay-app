// src/context/OverlayContext.js
import { createContext, useContext } from "react";
import { useOverlays } from "../hooks/useOverlays";

// 1. Create the context
const OverlayContext = createContext(null);

// 2. Create the Provider component
export const OverlayProvider = ({ children }) => {
  const overlayData = useOverlays();

  return (
    <OverlayContext.Provider value={overlayData}>
      {children}
    </OverlayContext.Provider>
  );
};

// 3. Create a custom hook for easy consumption
export const useOverlayContext = () => {
  const context = useContext(OverlayContext);
  if (!context) {
    throw new Error("useOverlayContext must be used within an OverlayProvider");
  }
  return context;
};
