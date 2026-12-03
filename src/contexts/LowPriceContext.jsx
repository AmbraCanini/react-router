import { createContext, useContext, useState } from "react";

const LowPriceContext = createContext();

function LowPriceProvider({ children }) {
  //const [lowPrice, setLowPrice] = useState(true); primo filtraggio con un booleano
  const [lowPrice, setLowPrice] = useState(100);

  const lowPriceValue = { lowPrice,
    setLowPrice,
  };
  

  return (
    <LowPriceContext.Provider value={lowPriceValue}>
      {children}
    </LowPriceContext.Provider>
  );
}

function useLowPrice() {
    return useContext(LowPriceContext);
}

export { LowPriceProvider, useLowPrice };