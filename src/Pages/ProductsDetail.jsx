import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router'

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
      <h1>{product.title}</h1>
      <img src={product.image} alt={product.title} />
      <p>{product.description}</p>
      <p>Price: {product.price} €</p>
    </div>
  );
}

export default ProductsDetail;  