
const About = () => {
  return (
    <>
    <div className="container">
      <div className="row">
        <div className="col-md-5">
          <div className="hotels text-center pt-5 mt-5 pb-3  ">
        <h2 className="" style={{ color: "#6c757d", fontSize: "35px" }}>
          About The Leela
        </h2>
      </div>
      <div className="devider text-center ">
        <img src="./divider-img.svg" width={450} alt="" />
      </div>
      <p className="para mt-4" style={{ color: "#6c757d"}}>The keeper of grand legacies. The custodian of rich cultures. The epitome of true Indian luxury, where every space is a celebration of India's rich heritage, expressed through our opulent architecture, intricate art and gracious service.</p>
      <div className="para" style={{ color: "#6c757d"}}>
        Rooted in the philosophy of Atithi Devo Bhava - Guest is God, every experience is thoughtfully curated to honour our guests with warmth, splendour and timeless elegance.
      </div>
      <div className="btn rounded-0 px-5 py-2 mt-5 rm-btn " style={{borderColor:"#d5c28a",}}>
        Read More
      </div>
        </div>
        <div className="col-md-7">
          <img className="mt-5 ms-4" src="./intro-1035x600-1-ddf37201c72ea04c.webp" alt="" />
        </div>
      </div>
    </div>
    </>
  )
}

export default About