import React from 'react'
import { Link } from 'react-router-dom'

function NavbarDemo() {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container-fluid">
    <Link className="navbar-brand" to="/">Home</Link>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav">
        <li className="nav-item">
          <Link className="nav-link" to="/events">Events</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/list">List</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/prop">Prop</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/hook">Hook</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/pokemon">Pokemon</Link>
        </li>
      </ul>
    </div>
  </div>
</nav>
  )
}

export default NavbarDemo