import { useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router";
import HomePage from './pages/HomePage'
import About from './pages/About'
import Products from './pages/Products'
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


