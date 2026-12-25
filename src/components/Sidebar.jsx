const Sidebar = () => {
  return (
    <>
    {/* <nav className="navbar bg-body-tertiary fixed-top">
  <div className="container-fluid "> */}
    {/* <button className="navbar-toggler" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasNavbar" aria-controls="offcanvasNavbar" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button> */}
    {/* <a className="navbar-brand" href="#">Offcanvas navbar</a> */}
    <div className="offcanvas offcanvas-start mt-5  side-bar z-2 " tabindex="-1" id="offcanvasNavbar" data-bs-backdrop="false"aria-labelledby="offcanvasNavbarLabel">
      <div className="offcanvas-header">
        {/* <h5 className="offcanvas-title" id="offcanvasNavbarLabel">Offcanvas</h5> */}
        {/* <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button> */}
      </div>
      <div className="offcanvas-body px-4">
        <ul className="navbar-nav justify-content-end flex-grow-1 pe-3">
          <li className="nav-item">
            {/* <a className="nav-link active" aria-current="page" href="#">Home</a> */}
            <a href="/book">
            <button type="button" className="btn btn-r rounded-0 ms-2 py-2 text-white mt-4 w-100">BOOK A STAY</button>
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link ms-2 pt-2 pb-0 fs-6 mt-2 text-dark side-links" href="/dining">Dining</a>
            <hr className="ms-2 pt-0 mt-3 pb-0 mb-0" />
          </li>
          <li className="nav-item">
            <a className="nav-link ms-2 pt-2 pb-0 fs-6 mt-2 text-dark side-links" href="/arq">Arq By The Leela</a>
            <hr className="ms-2 pt-0 mt-3 pb-0 mb-0" />
          </li>
          <li className="nav-item">
            <a className="nav-link ms-2 pt-2 pb-0 fs-6 mt-2 text-dark side-links" href="#">Meeting & Confrences</a>
            <hr className="ms-2 pt-0 mt-3 pb-0 mb-0" />
          </li>
          <li className="nav-item">
            <a className="nav-link ms-2 pt-2 pb-0 fs-6 mt-2 text-dark side-links" href="#">Wellness</a>
            <hr className="ms-2 pt-0 mt-3 pb-0 mb-0" />
          </li>
          <li className="nav-item">
            <a className="nav-link ms-2 pt-2 pb-0 fs-6 mt-2 text-dark side-links" href="#">Brand Programmes</a>
            <hr className="ms-2 pt-0 mt-3 pb-0 mb-0" />
          </li>
          
          <li className="nav-item dropdown ">
            <a className="nav-link dropdown-toggle  ms-2 pt-2 pb-0 fs-6 mt-2 text-dark side-links" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
              Brand Programmes
            </a>
            <ul className="dropdown-menu border-0">
              <li><a className="dropdown-item side-links" href="#">Tishya by The Leela</a></li>
              <li><a className="dropdown-item side-links" href="#">Signatures by The Leela</a></li>
              <li><a className="dropdown-item side-links" href="#">Melodies by The Leela</a></li>
              <li><a className="dropdown-item side-links" href="#">A Table For Good</a></li>
              <li><a className="dropdown-item side-links" href="#">The Leela Palace Service</a></li>
              <li><a className="dropdown-item side-links" href="#">The Leela Palace Trail</a></li>
            </ul>
            <hr className="ms-2 pt-0 mt-3 pb-0 mb-0" />
          </li>
          <li className="nav-item">
            <a className="nav-link ms-2 pt-2 pb-0 fs-6 mt-2 text-dark side-links" href="#">Loyalty & Rewards</a>
            <hr className="ms-2 pt-0 mt-3 pb-0 mb-0" />
          </li>
          <li className="nav-item">
            <a className="nav-link ms-2 pt-2 pb-0 fs-6 mt-2 text-dark side-links" href="#">Alliances</a>
            <hr className="ms-2 pt-0 mt-3 pb-0 mb-0" />
          </li>
          <li className="nav-item">
            <a className="nav-link ms-2 pt-2 pb-0 fs-6 mt-2 text-dark side-links" href="#">Sustainability</a>
            <hr className="ms-2 pt-0 mt-3 pb-0 mb-0" />
          </li>
          <li className="nav-item">
            <a className="nav-link ms-2 pt-2 pb-0 fs-6 mt-2 text-dark side-links" href="#">Future Openings</a>
            <hr className="ms-2 pt-0 mt-3 pb-0 mb-0" />
          </li>
          <li className="nav-item">
            <a className="nav-link ms-2 pt-2 pb-0 fs-6 mt-2 text-dark side-links" href="#">Investors</a>
          </li>
        </ul>
        {/* <form className="d-flex mt-3" role="search">
          <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
          <button className="btn btn-outline-success" type="submit">Search</button>
        </form> */}
      </div>
    </div>
  {/* </div>
</nav> */}
    </>
  )
}

export default Sidebar