import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router'
import AppNavbar from "./AppNavbar";

function ProductsDetail() {
  const [product, setProduct] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data))
      .catch(error => {
        console.error("Prodotto non trovato");
        navigate('/products');
        });
  }, [id]);

    if (!product) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <AppNavbar />

       <div className="productDetail">
      <img src={product.image} alt={product.title} />
   <div className="productInfo">
        <h1>{product.title}</h1>
        <p>{product.description}</p>
        <h2>{product.price} €</h2>
      </div>
    </div>
  </div>
  );
}

export default ProductsDetail;  