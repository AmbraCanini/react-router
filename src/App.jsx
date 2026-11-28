import { useState } from 'react'
import { BrowserRouter } from "react-router";
import homePage from './pages/HomePage'
import about from './pages/About'
import prodocts from './pages/Products'
import './App.css'

function App() {
	
  return (
     <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
      </Routes>
    </BrowserRouter>
)
}

export default App
