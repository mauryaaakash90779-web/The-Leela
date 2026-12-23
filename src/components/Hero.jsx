
const Hero = () => {
  return (
    <>
    {/* <div className="row"> */}
    <div className="container-fluid p-0 m-0 position-relative">
      <div className="row g-0">
        <div id="carouselExample" className="carousel slide">
  <div className="carousel-inner">
    <div className="carousel-item active">
      {/* <img src="..." className="d-block w-100" alt="..."/> */}
      <video src="./video/coorg-desktop-13th-nov-banner-video-20261118-105954-726483.mp4" className="d-block w-100 hero-media" autoPlay muted playsInline></video>
    </div>
    <div className="carousel-item">
      <img src="./40-year-jamavar-desk-banner-with-logo-20261204-090609-646115.jpg" className="d-block w-100 hero-media" alt="..."/>
    </div>
    <div className="carousel-item">
      <img src="./t-l-vote-appeal-desk-20261204-090714-666167.jpg" className="d-block w-100 hero-media" alt="..."/>
    </div>
    <div className="carousel-item">
      <img src="./stay-discovery-belong-desktop-20261104-114412-550493.webp" className="d-block w-100 hero-media" alt="..."/>
    </div>
    <div className="carousel-item">
      <img src="./coorg-desktop-banner-20261104-114737-324704.webp" className="d-block w-100 hero-media" alt="..."/>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
      </div>
    </div>
    {/* </div> */}

    <div className="position-absolute booking-rows  translate-middle-x p-2 bg-abs" >
      <div className="row flex-nowrap booking-row px-3 me-4" >
        <div className="col-md-3 btns1">
          <div className="btn text-white"><i className="fa-solid fa-hotel"></i>Select A Hotel</div>
        </div>
        <div className="col-md-3 btns1 ">
          <div className="btn text-white ">
            <i className="fa-regular fa-calendar-days"></i>
            Dec 20, 2026 - Dec 21, 2026
            </div>
        </div>
        <div className="col-md-3 btns1">
          <div className="btn text-white">
            <i className="fa-solid fa-user-group"></i>
            1 Room, 2 Adults, 0 Children
          </div>
        </div>
        <div className="col-md-2 btns1">
          <div className="btn text-white" >
            <i className="fa-solid fa-tag"></i>
            Promo Code
          </div>
        </div>
        <div className="col-md-1  btns1 border-2" style={{borderColor:"#d5c28a"}}>
          <div className="btn text-white fs-6">
            BOOK
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default Hero