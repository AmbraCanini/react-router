import { NavLink } from 'react-router'

function AppNavbar() {
  return (
  <header className="header">
        <NavLink to ="/">Home</NavLink>
        <NavLink to ="/about">About</NavLink>
        <NavLink to ="/products">Products</NavLink>
      </header>
  )
}

export default AppNavbar