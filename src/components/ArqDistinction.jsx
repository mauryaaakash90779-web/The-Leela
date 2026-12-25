

const ArqDistinction = () => {
  return (
    <>
      <div
        className="container-fluid px-5 py-4"
        style={{
          backgroundColor: "#00515e",
          color: "#fff1c1",
        }}
      >
        <div className="hotels text-center  pb-3  ">
          <h2 className="" style={{fontSize: "37px" }}>
            Distinction
          </h2>
        </div>
        <div className="devider text-center ">
          <img src="./divider-img-arq.svg" style={{ width: "480px" }} alt="" />
        </div>
        {/* Top Navigation */}

        <div className="row g-0 mt-5">

          <div className="col-md-3">
            <button className="btn w-100 rounded-0 text-white"
              style={{ backgroundColor: "#a68127", border: "1px solid" }}>
              RAREFIED SPACES
            </button>
          </div>

          <div className="col-md-3">
            <button className="btn w-100 rounded-0 text-white btn-c"
              style={{  border: "1px solid" }}>
              INDELIBLE GETAWAYS AND PRIVILEGES
            </button>
          </div>

          <div className="col-md-3">
            <button className="btn w-100 rounded-0 text-white btn-c"
              style={{ border: "1px solid" }}>
              EVENTS AND EXPERIENCES
            </button>
          </div>

          <div className="col-md-3">
            <button className="btn w-100 rounded-0 text-white btn-c"
              style={{ border: "1px solid " }}>
              PRESTIGE ACCESS
            </button>
          </div>

        </div>

        {/* Main Image */}

        <div className="position-relative mt-0">

          <img
            src="./slider-1-1-cbe79e5a6004bbd8.webp"
            className="w-100"
            alt="Rarefied Spaces"
            style={{
              height: "510px",
              objectFit: "cover",
            }}
          />

          <div
            className="position-absolute bottom-0 start-0 p-4 text-white"
            style={{
              background: "rgba(0,0,0,0.75)",
              width: "40%",
            }}
          >
            <h4 style={{ fontFamily: "Georgia", fontWeight: "400" }}>
              Rarefied spaces
            </h4>

            <p className="mb-0">
              Step into spaces that are immersed in
              artistry, opulence and magnificence
            </p>
          </div>

        </div>

        {/* Small Image Cards */}

        <div className="row g-0">

          <div className="col">
            <div className="position-relative" role="button">
              <img
                src="./thum-1-1-0-635994a2170ca5f2.webp"
                className="w-100"
                alt="Reception"
                style={{ height: "110px", objectFit: "cover" }}
              />

              <div className="position-absolute bottom-0 w-100 text-center p-2 text-white "
                style={{ backgroundColor: "rgba(0,0,0,0.5)", fontSize: "12px", borderBottom:"3px solid #b9a66b" }} >
                RECEPTION

              </div>
            </div>
          </div>

          <div className="col">
            <div className="position-relative" role="button">
              <img
                src="./thum-1-2-49b665d03ade6d8c.webp"
                className="w-100"
                alt="Reading Lounge"
                style={{ height: "110px", objectFit: "cover" }}
              />

              <div className="position-absolute bottom-0 w-100 text-center p-2 text-white"
                style={{ backgroundColor: "rgba(0,0,0,0.5)", fontSize: "12px" }}>
                THE READING LOUNGE
              </div>
            </div>
          </div>

          <div className="col">
            <div className="position-relative" role="button">
              <img
                src="./thum-1-3-21157e05f896669c.webp"
                className="w-100"
                alt="Art Studio"
                style={{ height: "110px", objectFit: "cover" }}
              />

              <div className="position-absolute bottom-0 w-100 text-center p-2 text-white"
                style={{ backgroundColor: "rgba(0,0,0,0.5)", fontSize: "12px" }}>
                THE ART STUDIO
              </div>
            </div>
          </div>

          <div className="col">
            <div className="position-relative" role="button">
              <img
                src="./thum-1-4-b722c9db83cb0d16.webp"
                className="w-100"
                alt="Living Room"
                style={{ height: "110px", objectFit: "cover" }}
              />

              <div className="position-absolute bottom-0 w-100 text-center p-2 text-white"
                style={{ backgroundColor: "rgba(0,0,0,0.5)", fontSize: "12px" }}>
                THE LIVING ROOM
              </div>
            </div>
          </div>

          <div className="col">
            <div className="position-relative" role="button">
              <img
                src="./thum-1-5-9160bfbf18200b4a.webp"
                className="w-100"
                alt="Cigar Dewan"
                style={{ height: "110px", objectFit: "cover" }}
              />

              <div className="position-absolute bottom-0 w-100 text-center p-2 text-white"
                style={{ backgroundColor: "rgba(0,0,0,0.5)", fontSize: "12px" }}>
                CIGAR DEWAN
              </div>
            </div>
          </div>
             
        </div>

      </div>
    </>
  );
};

export default ArqDistinction;