import headerImg from "../../img/header-img.jpg";
import AppNavbar from "./AppNavbar";

function HomePage() {
  return (
    <div>
      <AppNavbar />
      <img className="headerImg" src={headerImg} alt="Header Image" />
      <div className="content">
        <h1>Pagina Home Page</h1>
        <p>This is the main landing page of my application.</p>
      </div>
    </div>
  )
}

export default HomePage



