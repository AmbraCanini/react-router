import productsImg from "../../img/products-img.jpg";
import { useState, useEffect } from 'react'

function Products() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(error => console.error('Error fetching products:', error));
  }, []);

  return (
    <div>
      <header>
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/products">Products</a>
      </header>
      <img className="headerImg" src={productsImg} alt="Products Image" />
     <div className="content">
      <h1>Our Products</h1>
      <p>This page showcases the products we offer.</p>
    </div>
    <div className="productsList">
  {products.map(product => (
   <div className="productCard" key={product.id}>
       <img className="productImg" src={product.image} alt={product.title} />
      <h2>{product.title}</h2>
      <p>{product.price} €</p>
   
    </div>
  ))}
</div>
    </div>
  )
}

export default Products