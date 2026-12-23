
const Offers = () => {
  return (
    <>
      <div className="hotels text-center pt-5 pb-3  ">
        <h2 className="" style={{ color: "#535f67", fontSize: "35px" }}>
          Curated Offers
        </h2>
      </div>
      <div className="devider text-center ">
        <img src="./divider-img.svg" width={450} alt="" />
      </div>

      {/* Offer Cards */}
      <div className="container-fluid px-5 mt-5">
        <div className="row g-3">

          <div className="col-md-6">
            <div className="offer-card">
              <img src="./850x530-20261116-080237-121653.jpeg" alt="Christmas Special" />
              <h4>The Joy We Share</h4>
            </div>
          </div>

          <div className="col-md-6">
            <div className="offer-card">
              <img src="./corridor-eedc63e6fba708e7.webp" alt="Leela Discovery" />
              <h4>Leela DISCOVERY Member Special</h4>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default Offers;
