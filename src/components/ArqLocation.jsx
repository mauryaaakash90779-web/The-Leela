
const ArqLocation = () => {
  return (
    <>
      <div
        className="container-fluid p-0"
        style={{
          backgroundColor: "#00515e",
          color: "#fff1c1",
        }}
      >
        <div className="container-fluid px-5 py-5">

          {/* Cards Section */}

          <div className="row">

            {/* Bengaluru Card */}

            <div className="col-md-4 mb-4">
              <div
                className="card rounded-0 h-100"
                style={{
                  backgroundColor: "#00515e",
                  border: "1px solid #b9a66b",
                  color: "#fff1c1",
                }}
              >
                <div style={{ position: "relative" }}>
                  <img
                    src="./location-thum-1-1-fd61fb286bd51f5c.webp"
                    className="card-img-top rounded-0"
                    alt="Bengaluru"
                    style={{
                      height: "440px",
                      objectFit: "cover",
                    }}
                  />

                  <span
                    className="badge rounded-0 position-absolute top-0 end-0 p-3"
                    style={{
                      backgroundColor: "#fff",
                      color: "#a58a55",
                      fontSize: "15px",
                      fontWeight: "400",
                    }}
                  >
                    Now Open
                  </span>
                </div>

                <div className="card-body text-center py-4">
                  <h5
                    className="card-title mb-0"
                    style={{
                      fontFamily: "Georgia",
                      fontSize: "21px",
                      fontWeight: "400",
                    }}
                  >
                    Bengaluru
                  </h5>
                </div>
              </div>
            </div>

            {/* New Delhi Card */}

            <div className="col-md-4 mb-4">
              <div
                className="card rounded-0 h-100"
                style={{
                  backgroundColor: "#00515e",
                  border: "1px solid #b9a66b",
                  color: "#fff1c1",
                }}
              >
                <div style={{ position: "relative" }}>
                  <img
                    src="./location-thum-2-1-61c82f3637318776.webp"
                    className="card-img-top rounded-0"
                    alt="New Delhi"
                    style={{
                      height: "440px",
                      objectFit: "cover",
                    }}
                  />

                  <span
                    className="badge rounded-0 position-absolute top-0 end-0 p-3"
                    style={{
                      backgroundColor: "#fff",
                      color: "#a58a55",
                      fontSize: "15px",
                      fontWeight: "400",
                    }}
                  >
                    Now Open
                  </span>
                </div>

                <div className="card-body text-center py-4">
                  <h5
                    className="card-title mb-0"
                    style={{
                      fontFamily: "Georgia",
                      fontSize: "21px",
                      fontWeight: "400",
                    }}
                  >
                    New Delhi
                  </h5>
                </div>
              </div>
            </div>

            {/* Chennai Card */}

            <div className="col-md-4 mb-4">
              <div
                className="card rounded-0 h-100"
                style={{
                  backgroundColor: "#00515e",
                  border: "1px solid #b9a66b",
                  color: "#fff1c1",
                }}
              >
                <div style={{ position: "relative" }}>
                  <img
                    src="./location-thum-3-1-711e161a0227b21d.webp"
                    className="card-img-top rounded-0"
                    alt="Chennai"
                    style={{
                      height: "440px",
                      objectFit: "cover",
                    }}
                  />

                  <span
                    className="badge rounded-0 position-absolute top-0 end-0 p-3"
                    style={{
                      backgroundColor: "#fff",
                      color: "#a58a55",
                      fontSize: "15px",
                      fontWeight: "400",
                    }}
                  >
                    Now Open
                  </span>
                </div>

                <div className="card-body text-center py-4">
                  <h5
                    className="card-title mb-0"
                    style={{
                      fontFamily: "Georgia",
                      fontSize: "21px",
                      fontWeight: "400",
                    }}
                  >
                    Chennai
                  </h5>
                </div>
              </div>
            </div>

          </div>

          

        </div>
      </div>
    </>
  );
};

export default ArqLocation;