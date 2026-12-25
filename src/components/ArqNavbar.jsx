// import { Link } from "react-router-dom";
import Sidebar from './Sidebar'


const ArqNavbar = () => {
  return (
    <>
    <div className="container-fluid m-0 fixed-top trans-nav" >
      <div className="row">
        <nav className="navbar navbar-expand-lg navbar z-3">
  <div className="container-fluid">
    <div className="collapse navbar-collapse " id="navbarText">
      <div className="col-md-4">
        <ul className='list-unstyled d-flex justify-content-evenly pt-3'>
        <li className="nav-item ">
          <i className="fa-solid fa-bars fs-2  " role='button' data-bs-toggle="offcanvas"
data-bs-target="#offcanvasNavbar"></i>
        </li>
        <li className="nav-item me-5 pe-5">
          <a className="nav-link active fs-5 me-5 pe-5 " aria-current="page" href="/">Hotels</a>
        </li>
        
        </ul>
      </div>
      <div className="col-md-4">
        <ul className='list-unstyled d-flex justify-content-center'>
        <li className="nav-item">
          {/* <a className="nav-link active" aria-current="page" href="#"><img src="https://theleelaassets.com/static/themes/custom/leela/app/images/icons/leelalogo-black-731dac2c57c5.svg" alt="" /></a> */}
          <a w href="/"><img src="./arq-leela-logo-77aa76dc0655-a01be53d79cd8070.webp" width={130} role='button'  alt="The Leela" /></a>
          
        </li>
        </ul>
      </div>
      <div className="col-md-4 pt-3">
        <ul className='list-unstyled d-flex justify-content-end'>
        <li className="nav-item">
          <a href="/book">
          <button type="button" className="btn btn-r rounded-0 me-2 text-white fs-6">BOOK NOW</button>
          </a>
        </li>
        </ul>
      </div>
    </div>
  </div>
</nav>
      </div>
    </div>
    <Sidebar/>
    </>
  )
}

export default ArqNavbar