const ArqHero = () => {
  return (
    <>
      <div
        className="container-fluid  p-0 "
        style={{
          backgroundColor: "#00515e",
          marginTop: "100px",
          color: "#fff1c1",
        }}
      >
        <div id="carouselExampleFade" class="carousel slide carousel-fade ">
          <div class="carousel-inner">
            <div class="carousel-item active">
              <img
                src="./arq-banner-1-306d6fc6811eb1d5.avif"
                class="d-block w-100"
                alt="..."
              />
            </div>
            <div class="carousel-item">
              <img
                src="./arq-banner-2-0-af6ea10dd46a99a0.avif"
                class="d-block w-100"
                alt="..."
              />
            </div>
            <div class="carousel-item">
              <img
                src="./arq-banner-3-8ac86a25aa4bfd1e.webp"
                class="d-block w-100"
                alt="..."
              />
            </div>
          </div>
          <button
            class="carousel-control-prev"
            type="button"
            data-bs-target="#carouselExampleFade"
            data-bs-slide="prev"
          >
            <span class="carousel-control-prev-icon" aria-hidden="true"></span>
            <span class="visually-hidden">Previous</span>
          </button>
          <button
            class="carousel-control-next"
            type="button"
            data-bs-target="#carouselExampleFade"
            data-bs-slide="next"
          >
            <span class="carousel-control-next-icon" aria-hidden="true"></span>
            <span class="visually-hidden">Next</span>
          </button>
        </div>

        <div className="arq-by-leela text-center mt-5 pt-4">
          <h1 className=" ">Reserved for the Distinguished</h1>
          <p className="para w-50 mx-auto mt-4">
            Reserved for the Distinguished At its core, Arq By The Leela
            represents a distilled essence of contemporary luxury and meaningful
            connection.
          </p>
          <p className="para w-50 mx-auto mt-2">
            This is an eclectic community of innovators, change-makers and
            paradigm shifters fostering a bond through shared appreciation for
            culture, art, creativity and more.
          </p>
          <p className="para w-50 mx-auto mt-2 mb-5 ">By invitation only. </p>
        </div>
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-4"></div>
            <div className="col-md-4">
              <div className="row ">
                <div className="col-md-4  ps-5 b-right">
                  <p class="mb-1  ">Privilege at its</p>
                  <h5 class="ps-3">Rarest</h5>
                </div>
                <div className="col-md-4 ps-4 ">
                  <p class="mb-1">Indulgence at its</p>
                  <h5 class="ps-3">Finest</h5>
                </div>
                <div className="col-md-4 b-left ps-5">
                  <p class="mb-1">Luxury at its</p>
                  <h5 class="ps-3">Purest</h5>
                </div>
              </div>
            </div>
            <div className="col-md-4"></div>
          </div>
        </div>
        <div className="hotels text-center pt-5 pb-3  ">
          <h2 className="" style={{fontSize: "37px" }}>
            Locations
          </h2>
        </div>
        <div className="devider text-center ">
          <img src="./divider-img-arq.svg" style={{ width: "480px" }} alt="" />
        </div>
      </div>
    </>
  );
};

export default ArqHero;
