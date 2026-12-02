import productsImg from "../../img/products-img.jpg";
import { useState, useEffect } from 'react'
import AppNavbar from "./AppNavbar";
import { useContext } from "react";
import LowPriceContext from "../contexts/LowpriceContext";
import {LowPriceProvider} from "../contexts/LowpriceContext";
import { Link } from 'react-router';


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
      <AppNavbar/>
      <img className="headerImg" src={productsImg} alt="Products Image" />
     <div className="content">
      <h1>Our Products</h1>
      <p>This page showcases the products we offer.</p>
    </div>
    
    <div className="productsList">
  {products.map(product => (
     <Link to={`/products/${product.id}`} key={product.id}>
       <div className="productCard">
         <img className="productImg" src={product.image} alt={product.title} />
         <h2>{product.title}</h2>
         <p>{product.price} €</p>
       </div>
     </Link>
   ))}
 </div>
  </div>
   )
}

export default Products