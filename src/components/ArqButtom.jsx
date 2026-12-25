const ArqBottom = () => {
  return (
    <>
      <div
        className="container-fluid p-0 pb-0 mb-0"
        style={{
          backgroundColor: "#00434c",
          color: "white",
        }}
      >

        {/* Contact Information */}

        <div className="container-fluid px-5 pt-5">

          <div
            className="text-center py-5"
            style={{
              border: "1px solid #a99b57",
              minHeight: "275px",
            }}
          >

            <p className="mt-5">
              Arq By The Leela membership is by invitation only.
              For more information, connect with us on:
            </p>

            <div className="d-flex justify-content-center align-items-center mt-5 flex-wrap">

              {/* Email */}

              <div className="d-flex align-items-center px-4" role="button">

                <i className="fa-regular fa-envelope me-3 text-dark fw-bold"></i>

                <p className="mb-0">
                  arqbytheleela@theleela.com
                </p>

              </div>

              {/* Divider */}

              <div
                style={{
                  height: "30px",
                  borderLeft: "1px solid ",
                }}
              ></div>

              {/* Phone */}

              <div className="d-flex align-items-center px-4" role="button">

                <i className="fa-solid fa-phone-volume me-3 text-dark fw-bolder"></i>

                <p className="mb-0">
                  +91 7039999307
                </p>

              </div>

            </div>

          </div>

        </div>


        {/* Bottom Banner Image */}

        <div
          className="arq-bottom-banner"
          style={{
            height: "550px",
            marginTop: "-1px",
          }}
        ></div>

      </div>
    </>
  );
};

export default ArqBottom;