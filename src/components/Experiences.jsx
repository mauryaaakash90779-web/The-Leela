
const Experiences = () => {
  return (
    <>
      <div id="experience" className="hotels text-center pt-5 pb-3  ">
        <h2 className="" style={{ color: "#535f67", fontSize: "35px" }}>
          Experiences At The Leela
        </h2>
      </div>
      <div className="devider text-center ">
        <img src="./divider-img.svg" width={450} alt="" />
      </div>

      {/* Offer Cards */}
      <div className="container-fluid px-5 mt-5">
        <div className="row g-3">

          {/* Card 1 */}
          <div className="col-md-6">
            <div className="experience-card">

              <img
                src="./yoga-mood-850x530-127b56f0274c115e.webp"
                alt="Aujasya Experience"
                className="experience-img"
              />

              <div className="experience-logo">
                <img src="./aujasya-1-fe45b4e01361785b.webp" alt="Aujasya" />
              </div>

            </div>
          </div>

          {/* Card 2 */}
          <div className="col-md-6">
            <div className="experience-card">

              <img
                src="./the-leela-palace-trail-d-0180e0ee7a1b5f5b.webp"
                alt="Leela Palace Trail"
                className="experience-img"
              />

              <div className="experience-logo">
                <img src="./palace-trail-0-acdc8331822bbbc1.webp" alt="Leela Palace Trail" />
              </div>

            </div>
          </div>

        </div>
      </div>

    </>
  );
};

export default Experiences;
