import aboutImg from "../../img/about-img.jpg";
import AppNavbar from "./AppNavbar";


function About() {
  return (
    <div>
      <AppNavbar/>
      <img className="headerImg" src={aboutImg} alt="About Image" />
    <div className="content">
      <h1>About Us</h1>
      <p>This page provides information about our company and team.</p>
    </div>
    </div>
  )
}

export default About

