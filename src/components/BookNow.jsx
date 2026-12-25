

const BookNow = () => {
  return (
    <>
      <div
        className="container-fluid p-0"
        style={{
          backgroundColor: "#f7f6f2",
          minHeight: "100vh",
          fontFamily: "Arial",
        }}
      >
        {/* Navbar */}

        <div className="container-fluid bg-white border-bottom px-5 py-3">
          <div className="row align-items-center">

            <div className="col-6">
              <a href="/">
              <img
                src="./leela-logo-ed7eb84b16f5.svg"
                alt="The Leela"
                style={{ width: "50px" }}
              />
              </a>
            </div>

            <div className="col-6 text-end">
              <a
                href="/"
                className="text-dark text-decoration-none"
              >
                <i className="fa-solid fa-xmark me-2"></i>
                EXIT
              </a>
            </div>

          </div>
        </div>


        {/* Heading */}

        <div className="container-fluid px-5">

          <h1
            className="text-center mt-4 mb-4"
            style={{
              fontFamily: "Georgia",
              fontSize: "38px",
              color: "#111",
            }}
          >
            Plan Your Stay
          </h1>


          {/* Main Row */}

          <div className="row px-4">

            {/* Left Side */}

            <div className="col-md-4">

              {/* Destination */}

              <div className="card border-0 shadow-sm rounded-4 mb-3">
                <div className="card-body p-4">

                  <div className="row align-items-center">

                    <div className="col-1">
                      <i className="fa-regular fa-building text-secondary"></i>
                    </div>

                    <div className="col-9">
                      <h5 style={{ color: "#a2764d", fontFamily: "Georgia" }}>
                        Destination
                      </h5>

                      <p className="text-secondary mb-0">
                        Search your Destination
                      </p>
                    </div>

                    <div className="col-2 text-end">
                      <i className="fa-solid fa-magnifying-glass text-secondary"></i>
                    </div>

                  </div>

                </div>
              </div>


              {/* Dates */}

              <div className="card border-0 shadow-sm rounded-4 mb-3">
                <div className="card-body p-4">

                  <div className="row align-items-center">

                    <div className="col-1">
                      <i className="fa-regular fa-calendar text-secondary"></i>
                    </div>

                    <div className="col-8">
                      <h5 style={{ color: "#a2764d", fontFamily: "Georgia" }}>
                        Dates
                      </h5>

                      <p className="text-secondary mb-0">
                        25 - 26 December 2026
                      </p>
                    </div>

                    <div className="col-3 text-end">
                      <p className="text-secondary">1 Night</p>
                    </div>

                  </div>

                </div>
              </div>


              {/* Rooms and Guests */}

              <div className="card border-0 shadow-sm rounded-4 mb-3">
                <div className="card-body p-4">

                  <div className="row align-items-center">

                    <div className="col-1">
                      <i className="fa-solid fa-users text-secondary"></i>
                    </div>

                    <div className="col-10">
                      <h5 style={{ color: "#a2764d", fontFamily: "Georgia" }}>
                        Rooms & Guests
                      </h5>

                      <p className="text-secondary mb-0">
                        2 Adults, 1 Room
                      </p>
                    </div>

                  </div>

                </div>
              </div>


              {/* Promo Code */}

              <div className="card border-0 shadow-sm rounded-4 mb-3">
                <div className="card-body p-4">

                  <div className="row align-items-center">

                    <div className="col-1">
                      <i className="fa-solid fa-ticket text-secondary"></i>
                    </div>

                    <div className="col-7">
                      <h5 style={{ color: "#a2764d", fontFamily: "Georgia" }}>
                        Promo Code
                      </h5>

                      <p className="text-secondary mb-0">
                        Enter promo code
                      </p>
                    </div>

                    <div className="col-4 text-end">
                      <small style={{ color: "#a2764d" }}>
                        Promotion ▾
                      </small>

                      <p className="mb-0 text-secondary">APPLY</p>
                    </div>

                  </div>

                </div>
              </div>


            </div>


            {/* Right Side Hotels List */}

            <div className="col-md-8">

              <div
                className="card border-0 shadow-sm rounded-4 p-4"
                style={{
                  height: "468px",
                  overflowY: "auto",
                  backgroundColor: "#fff",
                }}
              >

                {/* Ashtamudi */}

                <h4 className="text-secondary" style={{ fontFamily: "Georgia" }}>
                  Ashtamudi
                </h4>

                <div className="row align-items-center border-bottom pb-2 mb-2">

                  <div className="col-md-2">
                    <img
                      src="./tl ashtamudi.png"
                      className="w-100 rounded-3"
                      style={{ height: "80px", objectFit: "cover" }}
                      alt="Ashtamudi"
                    />
                  </div>

                  <div className="col-md-10">
                    <h5>The Leela Ashtamudi, A Raviz Hotel</h5>
                    <p className="text-secondary mb-0">
                      Thevally Bridge, Kollam - Elamballoor Rd, Kerala
                    </p>
                  </div>

                </div>


                {/* Bengaluru */}

                <h4 className="text-secondary mt-2" style={{ fontFamily: "Georgia" }}>
                  Bengaluru
                </h4>

                <div className="row align-items-center border-bottom pb-2 mb-2">

                  <div className="col-md-2">
                    <img
                      src="./bengaluru.png"
                      className="w-100 rounded-3"
                      style={{ height: "80px", objectFit: "cover" }}
                      alt="Bengaluru"
                    />
                  </div>

                  <div className="col-md-10">
                    <h5>The Leela Palace Bengaluru</h5>
                    <p className="text-secondary mb-0">
                      23 HAL Airport Road, Bengaluru
                    </p>
                  </div>

                </div>

                <div className="row align-items-center border-bottom pb-2 mb-2">

                  <div className="col-md-2">
                    <img
                      src="./tl bhartiyacity.png"
                      className="w-100 rounded-3"
                      style={{ height: "80px", objectFit: "cover" }}
                      alt="Bhartiya City"
                    />
                  </div>

                  <div className="col-md-10">
                    <h5>The Leela Bhartiya City Bengaluru</h5>
                    <p className="text-secondary mb-0">
                      Thanisandra Main Road, Bengaluru
                    </p>
                  </div>

                </div>


                {/* Chennai */}

                <h4 className="text-secondary mt-2" style={{ fontFamily: "Georgia" }}>
                  Chennai
                </h4>

                <div className="row align-items-center border-bottom pb-2 mb-2">

                  <div className="col-md-2">
                    <img
                      src="./chennai-opt-.png"
                      className="w-100 rounded-3"
                      style={{ height: "80px", objectFit: "cover" }}
                      alt="Chennai"
                    />
                  </div>

                  <div className="col-md-10">
                    <h5>The Leela Palace Chennai</h5>
                    <p className="text-secondary mb-0">
                      Adyar Sea Face, M.R.C Nagar, Chennai
                    </p>
                  </div>

                </div>


                {/* Coorg */}

                <h4 className="text-secondary mt-2" style={{ fontFamily: "Georgia" }}>
                  Coorg
                </h4>

                <div className="row align-items-center border-bottom pb-2 mb-2">

                  <div className="col-md-2">
                    <img
                      src="./tl coorg.png"
                      className="w-100 rounded-3"
                      style={{ height: "80px", objectFit: "cover" }}
                      alt="Coorg"
                    />
                  </div>

                  <div className="col-md-10">
                    <h5>The Leela Coorg Forest Sanctuary</h5>
                    <p className="text-secondary mb-0">
                      Kadagadal Post, Modur Village, Madikeri
                    </p>
                  </div>

                </div>


                {/* Delhi */}

                <h4 className="text-secondary mt-2" style={{ fontFamily: "Georgia" }}>
                  Delhi NCR
                </h4>

                <div className="row align-items-center border-bottom pb-2 mb-2">

                  <div className="col-md-2">
                    <img
                      src="./tlach.png"
                      className="w-100 rounded-3"
                      style={{ height: "80px", objectFit: "cover" }}
                      alt="Delhi"
                    />
                  </div>

                  <div className="col-md-10">
                    <h5>The Leela Palace New Delhi</h5>
                    <p className="text-secondary mb-0">
                      Diplomatic Enclave, New Delhi
                    </p>
                  </div>

                </div>

              </div>

            </div>

          </div>


          {/* Bottom Guarantee */}

          <div className="row mt-4">

  <div className="col-md-4">
    <button
      className="btn w-100 py-3 text-white"
      style={{ backgroundColor: "#a4774b" }}
    >
      SEARCH
    </button>
  </div>

  <div className="col-md-8">
    <div className="bg-white border rounded d-flex align-items-center h-100">
      <div className="border-end p-3">
        <i className="fa-regular fa-circle-check"></i>
      </div>

      <p className="mb-0 ps-3">
        The best price for luxury, guaranteed.
      </p>
    </div>
  </div>

</div>

        </div>

      </div>
    </>
  );
};

export default BookNow;