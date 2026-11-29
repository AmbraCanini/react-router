import productsImg from "../../img/products-img.jpg";

function Products() {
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
    </div>
  )
}

export default Products