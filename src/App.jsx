import { BrowserRouter, Routes, Route } from "react-router";
import HomePage from './pages/HomePage'
import About from './pages/About'
import Products from './pages/Products'
import ProductsDetail from './pages/ProductsDetail'
import { LowPriceProvider } from "./contexts/LowpriceContext";
import './App.css'


function App() {
	
  return (
    <LowPriceProvider>
     <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductsDetail />} />
      </Routes>
    </BrowserRouter>
    </LowPriceProvider>
);
}

export default App


