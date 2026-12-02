import { createContext } from "react";
import { createContext, useContext, useState } from "react";

const LowPriceContext = createContext();

function LowPriceProvider({ children }) {
  const [lowPrice, setLowPrice] = useState(false);

  const lowPriceValue = { lowPrice,
    setLowPrice,
  };

  return (
    <LowPriceContext.Provider value={lowPriceValue}>
      {children}
    </LowPriceContext.Provider>
  );
}

export { LowPriceContext, LowPriceProvider };