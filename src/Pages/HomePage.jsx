import headerImg from "../../img/header-img.jpg";

function HomePage() {
  return (
    <div>
      <header className="header">
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/products">Products</a>
      </header>
      <img className="headerImg" src={headerImg} alt="Header Image" />
      <div className="content">
        <h1>Pagina Home Page</h1>
        <p>This is the main landing page of my application.</p>
      </div>
    </div>
  )
}

export default HomePage



