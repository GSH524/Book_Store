import React from 'react'
import BookList from '../pages/BookList'

const NavBar = () => {
  return (
    <>

<nav className="navbar navbar-expand-lg navbar-dark bg-dark py-3">
  <div className="container">
    <a className="navbar-brand fw-bold" href="#">GSH</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#centerNav">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse justify-content-center" id="centerNav">
      <ul className="navbar-nav gap-3">

        <li className="nav-item"><a className="nav-link" href="#">Home</a></li>
        <li className="nav-item"><a className="nav-link" href="#">Books</a></li>
        <li className="nav-item"><a className="nav-link" href="#">🛒Cart</a></li>
        <li className="nav-item"><a className="nav-link" href="#">About</a></li>
        <li className="nav-item"><a className="nav-link" href="#">Contact</a></li>
        <li className="nav-item d-flex align-items-center">
          <input type="text" className="form-control form-control-sm" placeholder="Search"/>
        </li>
        <li className="nav-item d-flex align-items-center">
          <button className="btn btn-sm btn-light ms-2">
            👤
          </button>
        </li>

      </ul>
    </div>

  </div>
</nav>

    </>
  )
}

export default NavBar
