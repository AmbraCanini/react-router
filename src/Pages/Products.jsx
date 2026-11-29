import { useState } from 'react'

function Products() {
  return (
    <div>
      <header>
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/products">Products</a>
      </header>
     <div className="content">
      <h1>Our Products</h1>
      <p>This page showcases the products we offer.</p>
    </div>
    </div>
  )
}

export default Products